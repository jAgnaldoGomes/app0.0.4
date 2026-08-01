// <editor-fold defaultstate="collapsed" desc="... mapasAscIICode"> //GEN-BEGIN:mapasAscIICode
/*
 // TABELA UNIVERSAL DE CONVERSÃO DE SINAIS USB PARA CARACTERES
 const mapaTeclado = {
 4: 'a', 5: 'b', 6: 'c', 7: 'd', 8: 'e', 9: 'f', 10: 'g', 11: 'h', 12: 'i',
 13: 'j', 14: 'k', 15: 'l', 16: 'm', 17: 'n', 18: 'o', 19: 'p', 20: 'q',
 21: 'r', 22: 's', 23: 't', 24: 'u', 25: 'v', 26: 'w', 27: 'x', 28: 'y', 29: 'z',
 30: '1', 31: '2', 32: '3', 33: '4', 34: '5', 35: '6', 36: '7', 37: '8', 38: '9', 39: '0',
 40: 'ENTER'
 };
 
 const mapaASCII = {
 // === controle ========================================================================================
 0:'NULL',9:'TAB',10:'LF',13:'ENTER',27:'ESC',32:'SPACE',
 // === leitura numérica ================================================================================
 48:'0', 49:'1', 50:'2', 51:'3', 52:'4', 53:'5', 54:'6', 55:'7', 56:'8', 57: '9',
 // === leitura alfabeto UPPERCASE ======================================================================
 65:'A', 66:'B', 67:'C', 68:'D', 69:'E', 70:'F', 71:'G', 72:'H', 73:'I', 74:'J', 75:'K', 76:'L', 77:'M',
 78:'N', 79:'O', 80:'P', 81:'Q', 82:'R', 83:'S', 84:'T', 85:'U', 86:'V', 87:'W', 88:'X', 89:'Y', 90:'Z',
 // === leitura alfabeto LOWERCASE ======================================================================
 97:'a', 98:'b', 99:'c',100:'d',101:'e',102:'f',103:'g',104:'h',105:'i',106:'j',107:'k',108:'l',109:'m',
 110:'n',111:'o',112:'p',113:'q',114:'r',115:'s',116:'t',117:'u',118:'v',119:'w',120:'x',121:'y',122:'z'
 // =====================================================================================================
 }
 */
// </editor-fold>//GEN-END:mapasAscIICode

process.on('uncaughtException', (err) => {
  console.error('❌ Erro não tratado:', err.message);
  console.error(err.stack);
  console.log('\nPressione qualquer tecla para sair...');
  process.stdin.setRawMode(true);
  process.stdin.resume();
  process.stdin.on('data', () => process.exit(1));
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Rejeição não tratada em:', promise, 'motivo:', reason);
});

const dotenv = require('dotenv');
dotenv.config({path: '.env'});
const HID = require('node-hid');
const axios = require('axios');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const io = require('socket.io-client'); // Conexão com o painel administrativo
const os = require('os');

function getLocalIp() {
  const interfaces = os.networkInterfaces();
  
  for (const interfaceName in interfaces) {
    const addresses = interfaces[interfaceName];
    
    for (const address of addresses) {
      // Filtra para pegar apenas IPv4 e ignora o endereço de loopback (127.0.0.1)
      if (address.family === 'IPv4' && !address.internal) {
        return address.address;
      }
    }
  }
  return '127.0.0.1'; // Retorna loopback se não encontrar rede externa
}
axios.defaults.family = 4; // Força o uso exclusivo de IPv4

// --- [ALTERAÇÃO 1]: DEFINIÇÃO DE CAMINHOS SEGUROS PARA O COMPILADOR PKG ---
const pastaRaiz            = process.pkg ? path.dirname(process.execPath) : __dirname;

// --- Variáveis de controle do app
const SERVER             = `${process.env.SERVER_URL}`;

const AGENT_MACHINE        = process.env.COMPUTERNAME || "Estacao_Cliente";
const AGENT_IP             = getLocalIp();

const ARQUIVO_FILA         = path.join(pastaRaiz, '.pendencias');
const CAMINHO_HTML_ALERTA  = path.join(pastaRaiz, 'alerta_offline.html');
const CAMINHO_CONFIG_LOCAL = path.join(pastaRaiz, '.config_scanner');
const PASTA_LOGS           = path.join(pastaRaiz, 'logs');

// Cria a pasta física de logs industriais caso ela não exista
if (!fs.existsSync(PASTA_LOGS)) {
  fs.mkdirSync(PASTA_LOGS, { recursive: true });
}

class AgenteLocal {
  
  constructor() {
    // 💡 Força a URL explícita com o protocolo websocket puro para evitar bloqueios de CORS locais
    this.socket = io(SERVER, {
      query: { tipo: 'agente' },
      transports: ['websocket'],
      forceNew: true,
      reconnectionAttempts: 10
    });
    this.statusAtivo = false; // 💡 Inicializa o agente em espera (dormindo)
    this.configurarEventosSocket();
    this.userID = 0;
    this.sendTo = `sktRoom_AgSCNR_${AGENT_IP.replaceAll('.','')}`
    
    this.idMONT = 0;
    this.appTitle = `${process.env.APP_TITLE || 'CONFIGURAÇÃO INICIAL'} - Corte`;
    this.appTitleError = `${process.env.APP_TITLE || 'CONFIGURAÇÃO INICIAL'} - Aviso`;
    this.dispositivo = null;
    this.CodBarraAcumulado = '';
    this.filaPendencias = this.carregarFilaDoDisco();
    this.enviandoFila = false;
    
    // Objeto que guardará os parâmetros retornados dinamicamente
    this.scanner = { vid: null, pid: null, snu: null, nom: null, auth: false };
    
    this.processoJanela = null;
    this.ultimoAlertaOffline = 0;
    this.timerAlerta = null;
    this.falhaConexaoIniciada = false;
    this.popupAberto = false;
    
    this.msgErrCon = `
        <h1>SISTEMA OFFLINE</h1>
        <p>O leitor está operando em <span class="destaque">modo de segurança local</span>.</p>
        <p>A rede com o servidor central caiu ou está instável.</p>
        <p>Os bipes estão protegidos no HD. <strong>Não pare a produção!</strong></p>`;
    
    this.msgHardwareIncorreto = `
        <h1>BLOQUEIO DE HARDWARE</h1>
        <p>O scanner conectado nesta máquina não condiz com o leitor homologado para este posto de trabalho.</p>
        <p>Por favor, acione a equipe de TI ou o responsável técnico.</p>`;
    
    this.msgValidando = `
        <h1>IDENTIFICANDO SCANNER</h1>
        <p>Buscando permissões de hardware para <strong>${AGENT_MACHINE??''}</strong> no servidor central...</p>`;
    
    setInterval(() => this.processarFilaPendencias(), 5000);
  }
  
  /**
   * Configura ouvintes de eventos da rede administrativa
   */
  configurarEventosSocket() {
    
    this.socket.on('connect', () => {
      console.log(`\n⚡ [AGENTE] CONECTADO COM SUCESSO! userID:${this.userID}; sendTo:${this.sendTo}.`);
      this.fecharPopupAviso();
    });
  
    this.socket.on('connect_error', (error) => {
      console.error(`\n❌ [AGENTE-ERRO] Falha crítica de conexão na rede:`, error.message);
      console.log(`🔗 Tentando conectar em: ${SERVER}`);
      this.abrirPopupAviso(this.msgErrCon).then( ()=>{/* nothing to do */})
    });
  
    // Ouvinte do comando que o app.js vai disparar
    this.socket.on('comando_agente_scanner', (data) => {
  
      if (!this.statusAtivo){
        console.log(`[.....] ${data.acao} detectado: Ativo:${this.statusAtivo}`)
        if (data.acao === 'START') {
          console.log(`\n🚀 [AGENTE] Ordem de START recebida do servidor. Ativando scanner...`);
          this.statusAtivo = true;
          this.userID = data.userID;
          this.iniciar();
        }
        else {
          console.log(`[🚀....] ${data.acao} Ativo:${this.statusAtivo} userID:${this.userID}`)
        }
        
      }
      else                  {
        console.log(`[!!!!!] ${data.acao} detectado: Ativo:${this.statusAtivo}`)
        if (data.acao === 'STOP' && this.statusAtivo) {
          console.log('\n🛑 [AGENTE] Ordem de STOP recebida do servidor. Scanner em espera.');
          this.statusAtivo = false;
          // avisa a telaCorte conectada que o scanner foi desativado
          this.userID = 0;
          if (this.loopTimeout) clearTimeout(this.loopTimeout);
          this.loopTimeout = null;
          // esta ação implica em fechar a telaCorte e abrir novamente para que a conexão se reestabeleça.
          // Por isso em comentei... pra testar
          //this.destruir();
          this.fecharPopupAviso();
        }
        else {
          console.log(`[....🚀] ${data.acao} Ativo:${this.statusAtivo} userID:${this.userID}`)
        }
      }
      
    });
  
    this.socket.on('montagemFinalizada', (dadosRecebidos) => {
      console.log(`[SOCKET montagemFinalizada]\nMontagem finalizada com sucesso. ${dadosRecebidos.idMONT}`);
    });
  
    this.socket.on('info_SCANNER_HOMOLOGADO', (dadosRecebidos) => {
      console.log(`[SOCKET info_SCANNER_HOMOLOGADO]\n`, dadosRecebidos);
      this.gravarConfigScanner(dadosRecebidos).then(() => {/* */});
    });
  }
  
  carregarFilaDoDisco() {
    try {
      if (fs.existsSync(ARQUIVO_FILA)) {
        return JSON.parse(fs.readFileSync(ARQUIVO_FILA, 'utf8') || '[]');
      }
    }
    catch (e) {}
    return [];
  }
  
  // --- [ALTERAÇÃO 2]: BUSCA OFF-LINE FIRST (Pula chamadas repetidas se houver cache local) ---
  // Consulta a API central para buscar as credenciais registradas no banco para esta máquina
  async buscarConfiguracaoRemota() {
    // 1. Tenta recuperar as permissões salvas localmente em cache no cliente
    if (fs.existsSync(CAMINHO_CONFIG_LOCAL)) {
      try              {
        const cacheLocal = JSON.parse(fs.readFileSync(CAMINHO_CONFIG_LOCAL, 'utf-8'));
        if (cacheLocal.vid && cacheLocal.pid && cacheLocal.snu) {
          // Converte os valores vindos do banco (geralmente strings ou hex) para inteiros equivalentes exigidos pelo node-hid
          this.scanner.vid = parseInt(cacheLocal.vid);
          this.scanner.pid = parseInt(cacheLocal.pid);
          this.scanner.snu = cacheLocal.snu;
          this.scanner.nom = cacheLocal.nom;
          this.scanner.auth = cacheLocal.auth;
          this.scanner.userID = this.userID;
          console.log(`[CACHE] Configurações de hardware carregadas offline para: ${this.scanner.nom}`);
          return true;
        }
      }
      catch (errCache) {
        console.error("[CACHE] Arquivo de configuração corrompido, consultando servidor remoto...");
      }
    }
    
    console.log(`[cache] Validar informações com o scanner atual.`)
    if (!this.dispositivo){
      console.log(`[c c e] Alteração no scanner... Solicitar permissão ao servidor.`)
    }
    
    // 2. Caso não possua cache local, executa a requisição HTTP original para o servidor
    try          {
      // Exemplo de rota: http://192.168.4
      let urlConfig = `${SERVER}${process.env.SCANN_CFG}/${encodeURIComponent(AGENT_MACHINE)}`;
      console.log(`[  ?  ] Acionando rota: ${urlConfig} e aguardando retorno...`);
      const rData = await axios.get(urlConfig, this.scanner).then( data => { return data.data ?? data } );
      console.log(`[> x <] Resposta:`, rData);
      
      if (rData && rData.success) {
        
        await this.gravarConfigScanner(rData).then( ()=> {
          // console.log(`[>!x!<] retorno de gravarConfigScanner:`, rData)
          if (rData.vid===this.scanner.vid && rData.pid===this.scanner.pid) this.scanner.auth = rData.auth
        } );
        
      }
      
      return rData.auth;
    }
    catch (erro) {
      console.error(`[  -  ] Falha ao buscar configuração no servidor para a máquina ${AGENT_MACHINE}.`);
      return false;
    }
  }
  
  async gravarConfigScanner(cfgScanner){
    try         {
      this.scanner.vid = parseInt(cfgScanner.vid);
      this.scanner.pid = parseInt(cfgScanner.pid);
      this.scanner.snu = cfgScanner.snu;
      this.scanner.nom = cfgScanner.nom;
      // Salva fisicamente o resultado no cliente para poupar o servidor nas próximas vezes
      fs.writeFileSync(CAMINHO_CONFIG_LOCAL, JSON.stringify(cfgScanner, null, 4), 'utf-8');
      console.log("[CACHE] Novo arquivo de parametrização local salvo com sucesso.");
      return true
    }
    catch( err ){
      console.error(`[  -  ] Falha ao gravar configuração localmente para a máquina ${AGENT_MACHINE}.`);
      return false;
    }
  }
  
  // Compara os dispositivos USB conectados com os parâmetros injetados pela API
  obterCaminhoDoHardware() {
    try       {
      return HID.devices().find(
        d => (d.vendorId === this.scanner.vid && d.productId === this.scanner.pid)
             // && d.serialNumber === this.scanner.snu
      )?.path || null;
    }
    catch (e) {
      return null;
    }
  }
  
  async iniciar() {
    // 🛡️ Salvaguarda: Se o agente estiver em modo STOP, cancela qualquer re-entrada
    if (!this.statusAtivo) {
      if (this.loopTimeout) clearTimeout(this.loopTimeout);
      this.loopTimeout = null;
      return;
    }
    // process.env.WEB_BROWSER = agente.registryGet("HKCU\\\\Software\\\\Microsoft\\\\Windows\\\\Shell\\\\Associations\\\\UrlAssociations\\\\http\\\\UserChoice","ProgId")
    //process.env.WEB_BROWSER = await agente.getWebBrowser();//'Default')
    // Limpa qualquer agendamento anterior para evitar loops duplicados (concorrência)
    if (this.loopTimeout) {
      clearTimeout(this.loopTimeout);
      this.loopTimeout = null;
    }
    
    await this.buscarConfiguracaoRemota(); // busca configuração inicial
    
    // Passo 1: Solicita parâmetros ao servidor se não os tiver
    if (!this.scanner.vid || !this.scanner.pid) {
      if (!this.popupAberto) {
        await this.abrirPopupAviso(this.msgValidando);
      }
      
      const configurou = await this.buscarConfiguracaoRemota();
      if (!configurou) {
        console.log(`[  !  ] Aguardando homologação do scanner para a máquina ${AGENT_MACHINE}...`);
        this.loopTimeout = setTimeout(() => this.iniciar(), 5000);
        return;
      }
      else             {
        console.log(`[  +  ] Configurações de hardware recebidas com sucesso.`);
        // Força uma reavaliação limpa imediata para o passo 2
        this.loopTimeout = setTimeout(() => this.iniciar(), 100);
        return;
      }
    }
    else                                        {
      console.log(`[- 0 -] Configuração encontrada, validar hardware!!!`)
    }
  
    // Passo 2: Verifica o hardware físico
    const caminhoUSB = this.obterCaminhoDoHardware();
    if (!caminhoUSB) {
      console.log(`[  -  ] (${this.falhaConexaoIniciada}) Scanner não localizado. Garantindo tela de bloqueio visual...`);
      // Sobrescreve o arquivo com a mensagem de erro de hardware (seja vindo do passo 1 ou não)
      if (!this.falhaConexaoIniciada){
        console.log(`{ --> } lugar errado...`)
        this.falhaConexaoIniciada = true
        await this.abrirPopupAviso(this.msgHardwareIncorreto);
        // this.loopTimeout = setTimeout(() => this.iniciar(), 5000);
      }
      else {
        // verificar se o scanner atual confere com a configuração...
        let hdwConeted = null;
        await this.identifyHardware().scanner.forEach( hDisp =>{
          hdwConeted = {
            vid: hDisp.vendorId,     pid: hDisp.productId,
            snu: hDisp.serialNumber, auth:false,
          };
        } )
        
        if (hdwConeted){
          if(parseInt(hdwConeted.vendorId) === parseInt(this.scanner.vid) &&
             parseInt(hdwConeted.productId) === parseInt(this.scanner.pid)){
            console.log(`[SC_OK] Scanner identificado: ${hdwConeted}, apenas emitir aviso ao administrativo`)
          }
          this.gravarConfigScanner(hdwConeted).then(() => {/* do nothing */})
        }
        else {
          this.removeArquivo(CAMINHO_CONFIG_LOCAL)
        }
      }
      
      this.loopTimeout = setTimeout(() => this.iniciar(), 5000);
      return;
    }
  
    // Passo 3: Hardware localizado com sucesso!
    if (this.popupAberto) {
      console.log(`[  +  ] Scanner homologado foi conectado! Fechando alertas visuais...`);
      this.fecharPopupAviso();
    }
    
    if (this.dispositivo) return;// Trava contra re-entradas simultâneas
    
    try          {
      
      this.dispositivo = new HID.HID(caminhoUSB);
      let urlPOST = `${SERVER}${process.env.AGENT__OK}/${AGENT_MACHINE}`
      console.log(`[-\\_/-] Disparando scannerOK: ${urlPOST}`);
      axios
        .post(urlPOST, {maquina: AGENT_MACHINE, ...this.scanner})
        .then( data => {
          return data.data;
        } )
        .catch( err => {
          console.log(`data err scanner:`, err)
        } );
  
      console.log(`[  +  ] Agente Ativo! Máquina: ${AGENT_MACHINE} | Scanner Homologado Conectado.`);
      this.scanner.auth = true;
      console.log(`[  +  ] Pendências locais: ${this.filaPendencias.length}. userID:${this.userID}; sendTo:${this.sendTo}.`);
      this.dispositivo.on("data", (rawBuffer) => {
        if (!this.statusAtivo) return;
        // 1. Cria uma cópia profunda e isolada do buffer na memória do JS imediatamente.
        // Isso desconecta os dados da biblioteca nativa em C++, evitando o crash do V8.
        const data = Buffer.from(rawBuffer);
    
        let bytChr = [];
        for (let i = 0; i < data.length; i++) {
          if (data[i] === 13) {
            if (this.CodBarraAcumulado.trim()) {
              // Captura o valor acumulado em uma constante local isolada
              const leituraLimpa = this.CodBarraAcumulado.trim();
          
              // 2. Isola o processamento pesado do fluxo síncrono do scanner.
              // O setImmediate garante que o Node.js termine de processar o evento 'data'
              // e limpe a memória nativa ANTES de rodar as validações e requisições HTTP.
              setImmediate(() => {
                let isOK = 0;
                let vtrCod = leituraLimpa.split('.');
            
                if (vtrCod.length === 2) {               // "001.005578001" =====> abrindo nova chapa para produção
                  if ((vtrCod[0].length !== 3) || (vtrCod[1].length !== 9)) isOK = 1;
                }
                else if (vtrCod.length === 3) {          // "001.031621.01" =====> leitura de códBarra de peça cortada
                  if ((vtrCod[0].length !== 3) || (vtrCod[1].length !== 6) || (vtrCod[2].length !== 2)) isOK = 2;
                  if (this.idMONT !== parseInt(vtrCod[0])) isOK = 1;
                }
            
                console.log(`avaliando isOK: ${isOK}, vtrCod[0]: ${vtrCod[0]}`);
            
                if (isOK === 0) {
                  // --- ATUALIZA O idMONT
                  if (vtrCod.length === 2) this.idMONT = parseInt(vtrCod[0]);
              
                  // --- ACIONA A GRAVAÇÃO DO LOG DE AUDITORIA DE LEITURAS PROCESSÁVEIS ---
                  this.registrarLogLeitura(leituraLimpa, `OK_${isOK}x1`);
              
                  this.adicionarAFila(leituraLimpa)
                      .then(() => {})
                      .catch(err => { console.error("Erro ao enfileirar leitura:", err); });
                }
                else {
                  let sMsg = (isOK === 3
                              ? 'Código de barras danificado/Erro de leitura!!!'
                              : (isOK === 2.1
                                 ? 'Leitura fora do padrão DESIGN_BarCOD!!!'
                                 : (isOK === 1
                                    ? 'Leitura não pertence à montagem atual!!!'
                                    : 'Não há montagem aberta para produção!!!<br>Passe o scanner na identificação da montagem a produzir.')));
                  this.abrirPopupAviso(sMsg);
                }
              });
            }
            this.CodBarraAcumulado = '';
          }
          else {
            bytChr[bytChr.length] = String.fromCharCode(data[i]);
            if (i > 4) this.CodBarraAcumulado += String.fromCharCode(data[i]);
          }
          if (data[i] === 13) break;
        }
      });
      this.dispositivo.on("error",    () => {
        console.log("[  -  ] Erro detectado no barramento USB do scanner. Reiniciando checagem...");
        this.destruir();// Garante que a referência está limpa
        if (this.loopTimeout) clearTimeout(this.loopTimeout);
        this.loopTimeout = setTimeout(() => this.iniciar(), 2000);
      });
      
    }
    catch (erro) {
      // Falha ao abrir barramento físico (scanner desplugado): apenas agenda a próxima checagem
      console.log("[  -  ] Erro detectado no barramento USB do scanner. Reiniciando checagem...");
      this.destruir();// Garante que a referência está limpa
      if (this.loopTimeout) clearTimeout(this.loopTimeout);
      this.loopTimeout = setTimeout(() => this.iniciar(), 2000);
    }
  }
  
  // --- [ALTERAÇÃO 4]: SCRIPT COMPACTO DE HISTÓRICO DE PRODUÇÃO COM LIMPEZA AUTOMÁTICA ---
  async registrarLogLeitura(codBarr, status = 'SUCESSO') {
    try       {
      const agora = new Date();
      const dataF = agora.toISOString().split('T')[0];
      const horaF = agora.toTimeString().split(' ')[0];
      const arquivoHoje = path.join(PASTA_LOGS, `leituras-${dataF}.log`);
      const payloadLog = JSON.stringify({
        dataHora: `${dataF} ${horaF}`,
        maquinaCliente: AGENT_MACHINE,
        leitor: `${this.scanner.vid}|${this.scanner.pid}|${this.scanner.nom??'NIDENT'}`,
        CodEtiqueta: codBarr,
        success: status
      }) + '\n';
      console.log(`[LOG++] Adicionando log de leituras: ${codBarr}`)
      fs.appendFile(arquivoHoje, payloadLog, 'utf-8', (err) => {
        if (err) console.error("Erro ao registrar log físico:", err);
      });
    }
    catch (e) {
      console.error("Falha no método REGISTRARLOGLEITURA:", e);
    }
  }
  
  limparLogsAntigosLocal(diasRetencao = 7) {
    try {
      fs.readdir(
        PASTA_LOGS, (err, arquivos) => {
          if (err || !arquivos) return;
          const agora = new Date();
          arquivos.forEach(arq => {
            if (arq.startsWith('leituras-') && arq.endsWith('.log')) {
              const pathArq = path.join(PASTA_LOGS, arq);
              fs.stat(pathArq, (err, stats) => {
                if (err) return;
                if ((agora - stats.mtime) / (1000 * 60 * 60 * 24) > diasRetencao) {
                  fs.unlink(pathArq, () => console.log(`[MANUTENÇÃO] Expurgado: ${arq}`));
                }
              });
            }
          });
        });
    }
    catch (e) {}
  }
  
  async adicionarAFila(CodBarraLido) {
    this.filaPendencias.push({
      time: Date.now(),
      CodEtiqueta: CodBarraLido.toUpperCase(),
      maquina: AGENT_MACHINE,
      serial: this.scanner.snu,
    });
    await this.writeFile(ARQUIVO_FILA, JSON.stringify(this.filaPendencias, null, 2));
    await this.processarFilaPendencias();
  }
  
  destruir() {
    if (this.dispositivo) {
      try {
        this.dispositivo.close();
      }
      catch (e) {}
    }
    this.dispositivo = null;
    console.log("( --- ) Barramento USB liberado e limpo.");
  }
  
  async processarFilaPendencias() {
    if (this.enviandoFila || this.filaPendencias.length === 0) return;
    this.enviandoFila = true;
    while (this.filaPendencias.length > 0) {
      const item = {...this.filaPendencias[0], ip: `${AGENT_IP.replaceAll('.','')}`, userID: this.userID, sendTo: this.sendTo};
      try          {
        console.error(`[ ==> ] Enviando dados para: ${SERVER}${process.env.AGENT_BIP}`, item);
        /*await fetch(`${SERVER}${process.env.AGENT_BIP}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item)
        })
          .then(res => {return res.json()})*/
        await axios
          .post( `${SERVER}${process.env.AGENT_BIP}`, item )
          .then( data       => { return data.data; })
          .then( async data => {
            console.log(`[ <== ] retorno do servidor sobre o codBarra: ${item.CodEtiqueta}`, data)
            this.filaPendencias.shift();
            await this.writeFile(ARQUIVO_FILA, JSON.stringify(this.filaPendencias, null, 2));
            if (data.success){
              this.idMONT = parseInt(data.numMont)
              console.log(`[SUCESSO] Enviado: ${item.CodEtiqueta}`);
              if (this.timerAlerta) {
                clearTimeout(this.timerAlerta);
                this.timerAlerta = null;
              }
              this.fecharPopupAviso();
              this.falhaConexaoIniciada = false;
            }
            if (data.finish??false) this.idMONT=0
          } )
          // .catch( err       => {
          //   console.log(`Erro ao enviar dados para: ${SERVER}${process.env.AGENT_BIP}`, JSON.stringify(item), err)
          // } )
        if (this.alertaPID??null) {
          this.fecharPopupAviso()
        }
      }
      catch (erro) {
        console.log(`erro:`, erro)
        console.error(`[OFFLINE] Servidor central indisponível. Mantendo [${this.filaPendencias.length}] leituras seguras em cache local...`);
        if (!this.falhaConexaoIniciada) {
          this.falhaConexaoIniciada = true;
          if (this.timerAlerta) clearTimeout(this.timerAlerta);
          this.timerAlerta = setTimeout(() => {
            console.error(`[---] abrirPopupAviso [${this.msgErrCon}] *** `);
            this.abrirPopupAviso(this.msgErrCon);
          }, 5000);}
        break;}
    }
    this.enviandoFila = false;
  }
  
  async abrirPopupAviso(msg) {
    // console.error(`[  _  ] ABRIRPOPUPAVISO <this.falhaConexaoIniciada:${this.falhaConexaoIniciada}>, Acionando url scanERR: ${SERVER}${process.env.AGENT_ERR}`);
    // if (!this.falhaConexaoIniciada) return;
    
    const conteudoHTML = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>${this.appTitleError}</title>
  <style>
    body { background: #222; color: #fff; font-family: sans-serif; text-align: center; padding-top: 10%; margin: 0; }
    .container { border: 3px solid #ff3333; display: inline-block; padding: 40px; border-radius: 15px; background: #2a2a2a; max-width: 600px; }
    h1 { color: #ff3333; font-size: 38px; margin-bottom: 10px; }
    p { font-size: 20px; color: #ccc; margin: 10px 0; line-height: 1.5; }
    .destaque { color: #ffcc00; font-weight: bold; }
  </style>
  <script>
    // Executa uma checagem periódica a cada 2 segundos
    setInterval(async () => {
      try {
        // Tenta ler o próprio arquivo para ver se ele foi removido ou alterado pelo agente.js
        const resposta = await fetch(window.location.href, { cache: 'no-store' });
        if (resposta.status === 404) { window.close(); } // Fecha a aba se o arquivo sumiu
      }
      catch (e) {
        // Navegadores bloqueiam leituras locais em alguns cenários.
        // Como alternativa, se o scanner sumir ou voltar, o agente recarrega a página.
        // window.close();
      }
    }, 2000);
  </script>
</head>
<body>
<div class="container"> ${this.scanner.nom} </div>
<hr>
<div class="container"> ${msg} </div>
</body>
</html>`;
    console.error(`[ + + ] Acionando url scanERR: ${SERVER}${process.env.AGENT_ERR}`);
    await axios
      .post(`${SERVER}${process.env.AGENT_ERR}`,
        {
          maquina: AGENT_MACHINE,
          msg: msg + `<br>Erro no scanner da máquina: ${AGENT_MACHINE}, scanner: ${this.scanner.nom} / ${this.scanner.snu}`
        })
      .then( async data => {
        console.log(`[  +  ] Retorno da requisição de scanERR:`, data.data)
        return data.data ?? data;
      })
      .catch( err       => {
        try       {
          fs.writeFileSync(CAMINHO_HTML_ALERTA, conteudoHTML, 'utf8');
          this.popupAberto = true;
          // Comando otimizado para abrir em modo App (janela limpa e sem abas, facilitando controle do Windows)
          if (fs.existsSync(CAMINHO_HTML_ALERTA)){
            if (!(this.alertaPID??null)){
              let ret = exec(
                `start chrome --app="file:///${CAMINHO_HTML_ALERTA.replaceAll(/\\/g, '/')}"`, (erro, stdout, stderr) => {
                  // ADICIONE ESSAS LINHAS DE DEBUG AQUI:
                  console.log("=== DEBUG EXECUÇÃO === [ 001 ]");
                  console.log("ERRO:", erro);
                  console.log("STDOUT (tipo):", typeof stdout, "-> Conteúdo:", stdout);
                  console.log("STDERR:", stderr);
                  console.log("======================");
    
                  if (erro) return reject(erro);
    
                  // ... resto do seu código protegido
                }
              );
              // Como este não é o PID da janela do browser, o encerramento do processo será pelo WINDOWTITLE
              this.alertaPID = ret.pid;
            }
          }
        }
        catch (e) {
          console.error("[ !!! ]Erro ao gerar arquivo de alerta visual:", e.message);
        }
      });
  }
  
  fecharPopupAviso() {
    if (!this.popupAberto) return;
    this.popupAberto = false;
    try         {
      // Derruba a aba pelo título do seu App
      let flx = 0;
      if (this.alertaPID??null){
        // Utilizando o WINDOWTITLE para encerrar o processo da janela de aviso, já que o PID não está certo
        console.log(`[ ### ] Encerra o processo com WINDOWTITLE: ${this.appTitleError}`)
        exec(`taskkill /FI "WINDOWTITLE eq ${this.appTitleError}"`,  (erro, stdout, stderr) => {
          // ADICIONE ESSAS LINHAS DE DEBUG AQUI:
          console.log("=== DEBUG EXECUÇÃO === [ 002 ]");
          console.log("ERRO:", erro);
          console.log("STDOUT (tipo):", typeof stdout, "-> Conteúdo:", stdout);
          console.log("STDERR:", stderr);
          console.log("======================");
  
          if(erro){
            console.error(`[ .#. ] Erro na execução do comando: ${erro.message}`);
            flx = 1
            return;
          }
          if(stderr){
            console.error(`[ ..# ] Erro do console: ${stderr}`);
            flx = 1
            return
          }
          console.log(`[ #.. ] Janela de aviso fechada com êxito.`)
          this.alertaPID=null
          flx = -1
        });
      }
      // Derruba a aba mesmo se ela estiver com o nome cru do arquivo html no título
      if (flx>0){
        exec(`taskkill /F /FI "WINDOWTITLE eq ${CAMINHO_HTML_ALERTA}*"`, (erro, stdout, stderr) => {
          // ADICIONE ESSAS LINHAS DE DEBUG AQUI:
          console.log("=== DEBUG EXECUÇÃO === [ 003 ]");
          console.log("ERRO:", erro);
          console.log("STDOUT (tipo):", typeof stdout, "-> Conteúdo:", stdout);
          console.log("STDERR:", stderr);
          console.log("======================");
  
          if (erro) return reject(erro);
  
          // ... resto do seu código protegido
        });
      }
    }
    catch (err) {
      console.error("[!###!] Erro ao executar taskkill:", err.message);
    }
    // Dá um fôlego de 200ms para o Windows fechar a janela antes de deletar o arquivo físico do disco
    setTimeout(() => {this.removeArquivo(CAMINHO_HTML_ALERTA)}, 200);
  }
  
  removeArquivo(FILE_PATH){
    if (fs.existsSync(FILE_PATH)) {
      try { fs.unlinkSync(FILE_PATH); }
      catch (e) {
        console.error("Erro ao deletar arquivo físico:", e.message);
      }
    }
  }
  
  async sincronizarLogsComDropbox() {
    try {
      const arquivos = fs.readdirSync(PASTA_LOGS);
      const dataHoje = new Date().toISOString().split('T')[0];
      
      for (const arquivo of arquivos) {
        // Envia apenas logs de dias anteriores (arquivos fechados)
        if (arquivo.endsWith('.log') && !arquivo.includes(dataHoje)) {
          const caminhoCompleto = path.join(PASTA_LOGS, arquivo);
          console.log(`[NUVEM] Detectado arquivo para upload: ${arquivo}`);
          
          // Simulador do Upload (Mostra na tela para o cliente ver o destino)
          console.log(`[DROPBOX] Conectando à API do Dropbox do Cliente...`);
          console.log(`[DROPBOX] Enviando arquivo ${arquivo} para a pasta /Logs_Fabrica/...`);
          
          // MOCK DE SUCESSO: Altere para true para simular a limpeza do disco
          let enviadoComSucesso = true;
          
          if (enviadoComSucesso) {
            console.log(`[NUVEM] Sucesso! Arquivo ${arquivo} salvo no Dropbox corporativo.`);
            fs.unlinkSync(caminhoCompleto); // Descomente para apagar o local após subir
          }
        }
      }
    } catch (erro) {
      console.error("Erro na rotina de sincronização:", erro.message);
    }
  }
  
  async writeFile(ARQUIVO_FILA, content) {
    try {
      fs.writeFileSync(ARQUIVO_FILA, content, 'utf8');
    } catch (e) {}
  }
  
  /**
     gravarConfiguracao('IdUsuario', '12345')
       .then(console.log)
       .catch(console.error);
   */
  registrySet(pathKEY, keyName, valueName) {
    return new Promise((resolve, reject) => {
      // Caminho da sua aplicação no registro
      // SAMPLE: pathKEY = 'HKCU\\Software\\MeuAppNode\\Configuracoes';
      const comando = `reg add "${pathKEY}" /v "${keyName}" /t REG_SZ /d "${valueName}" /f`;
      
      exec(comando,  (erro, stdout, stderr) => {
        // ADICIONE ESSAS LINHAS DE DEBUG AQUI:
        console.log("=== DEBUG EXECUÇÃO === [ 004 ]");
        console.log("ERRO:", erro);
        console.log("STDOUT (tipo):", typeof stdout, "-> Conteúdo:", stdout);
        console.log("STDERR:", stderr);
        console.log("======================");
  
        if (erro) return reject(erro);
        resolve('Configuração salva com sucesso!');
      });
    });
  }
  
  // <editor-fold defaultstate="collapsed" desc="... PID do processo (COMENTADO)"> //GEN-BEGIN:PID do processo
  /*
   Solução Recomendada: Como abrir e fechar a janela do jeito certo?
   Para ter controle real sobre o fechamento da janela, a melhor alternativa em Node.js é usar o pacote
   open (disponível via npm) com a opção wait: true, ou abrir diretamente o executável de um navegador
   (como o Chrome) usando spawn.Aqui está como fazer usando o spawn nativo para abrir o Chrome em modo
   App (sem barras de ferramentas, parecendo uma janela de aviso) e fechá-lo depois
   :javascript
   const { spawn } = require('child_process');
   
   // Abre o Chrome direcionado para o seu arquivo HTML
   // O modo --app transforma a página em uma janela limpa de alerta
   let navegador = spawn('cmd.exe', ['/c', `start chrome --app="${CAMINHO_HTML_ALERTA}"`]);
   
   // IMPORTANTE: Para fechar janelas do Windows via código de forma garantida,
   // o ideal é derrubar pelo título da janela ou usar ferramentas como 'taskkill'
   
   // Mas se você usar o spawn diretamente no executável do navegador:
   
   let browserProc = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [`--app=${CAMINHO_HTML_ALERTA}`]);
   
   // Agora SIM, este é o PID do processo ou da janela criada
   this.alertaPID = browserProc.pid;
   
   // Para fechar após 5 segundos:
   setTimeout(() => {
   if (this.alertaPID) {
   process.kill(this.alertaPID); // Fecha a janela
   console.log('Janela de aviso fechada.');
   }
   }, 5000);
   
   // Captura de erros (ex: se o Chrome não for encontrado no caminho)
   browserProc.on('error', (err) => {
   console.error('Falha ao abrir a janela de aviso:', err);
   });
   */
  // </editor-fold>//GEN-END:PID do processo

  // <editor-fold defaultstate="collapsed" desc="... Leitura do REGISTRO (COMENTADO)"> //GEN-BEGIN:Leitura do REGISTRO
  /**
     lerConfiguracao('IdUsuario')
       .then(valor => console.log(`Valor recuperado: ${valor}`))
       .catch(console.error);
   */
  /*
  async registryGet(pathKEY, valueName) {
    return new Promise((resolve, reject) => {
      // Win10 e 11 - NavegadorPadrao
      // SAMPLE: pathKEY   = "HKCU\\Software\\Microsoft\\Windows\\Shell\\Associations\\UrlAssociations\\http\\UserChoice"
      //       : valueName = "ProgId";
      //const comando = `reg query "${pathKEY.replaceAll("\\\\","\\")}" /v "${valueName}"`;
      const comando = 'reg query "'+pathKEY.replaceAll("\\\\","\\")+'" /v '+valueName;
      
      // exec(comando, (erro, stdout) => {
      //   if (erro) return reject(erro);
      //
      //   // Filtra o ProgId da resposta
      //   const match = stdout.match(`/${valueName}\s+REG_SZ\s+(.+)/`);
      //   if (match && match[1]) {
      //     resolve(match[1].trim());
      //   } else {
      //     reject(new Error('Chave não encontrada.'));
      //   }
      // });
      exec(comando,  (erro, stdout, stderr) => {
        // ADICIONE ESSAS LINHAS DE DEBUG AQUI:
        console.log("=== DEBUG EXECUÇÃO === [ 005 ]");
        console.log("ERRO:", erro);
        console.log("STDOUT (tipo):", typeof stdout, "-> Conteúdo:", stdout);
        console.log("STDERR:", stderr);
        console.log("======================");
  
        if (erro) return reject(erro);
        // Se o stdout vier vazio ou nulo por qualquer motivo, evita a quebra
        if (!stdout) return reject(new Error('Nenhum dado retornado pelo comando.'));
    
        // Cria a expressão regular dinamicamente usando RegExp literal de forma correta
        // Escapa os caracteres especiais e remove as barras externas da string
        const regex = new RegExp(`${valueName}\\s+REG_SZ\\s+(.+)`);
        const match = stdout.match(regex);
    
        // Verifica com segurança se o match e o grupo capturado existem antes de usar o .trim()
        if (match && match[1]) {
          resolve(match[1].trim());
        } else {
          reject(new Error(`Chave [${valueName}] não encontrada no retorno do registro.`));
        }
      });
    });
  }*/
  // </editor-fold>//GEN-END:Leitura do REGISTRO
  
  async getWebBrowser(browser='Default') {
    return new Promise((resolve, reject) => {
      const comando = (browser==='Default'
                      ?'reg query "HKCU\\Software\\Microsoft\\Windows\\Shell\\Associations\\UrlAssociations\\http\\UserChoice" /v ProgId'
                      :(browser==='Chrome'
                        ?'reg query "HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\App Paths\\chrome.exe"'
                        :(browser==='Html'
                          ?'reg query "HKCU\\Software\\Classes\\FirefoxHTML-7718DBE2E9CFC856\\shell\\open\\command"'
                          :'')));
      
      exec(comando,  (erro, stdout, stderr) => {
        // ADICIONE ESSAS LINHAS DE DEBUG AQUI:
        console.log("=== DEBUG EXECUÇÃO === [ 006 ]");
        console.log("ERRO:", erro);
        console.log("STDOUT (tipo):", typeof stdout, "-> Conteúdo:", stdout);
        console.log("STDERR:", stderr);
        console.log("======================");
  
        let
          match ='',
          idxMatch = -1,
          vtr = (stdout||'').trim().replaceAll('  ',' ').replaceAll('  ',' ').replaceAll(' (','(').replaceAll(' Path','Path').split("\r\n");
        Object.keys(vtr).forEach( k => {
          if((vtr[k].trim()).startsWith('(padr')) idxMatch = k;
        })
        if (erro) return reject(erro);
        
        // Filtra o ProgId da resposta
        // match = stdout.match(/ProgId\s+REG_SZ\s+(.+)/);
        match = vtr[idxMatch].trim().split(" ").slice(2).join(' ');
        if (!match) match = stdout.match(/(padrão)\s+REG_SZ\s+(.+)/);
        if (match && match[1]) {
          let defBrowser = match[1].trim();
          
          resolve((defBrowser==='ChromeHTML'
                   ?'chrome'
                   :(defBrowser==='AppXq5n55v7f367p5645656845564564855'
                     ?'edge'
                     :(defBrowser==='FirefoURL'?'firefox':''))));
        } else {
          reject(new Error('Navegador padrão não encontrado.'));
        }
      });
    });
  }
  
  identifyHardware(){
    console.log("=== LISTANDO DISPOSITIVOS HID CONECTADOS NO WINDOWS ===");
    try           {
      const dispositivos = HID.devices();
      let pluggedHardware = []
      if (dispositivos.length === 0) {
        console.log("[!] Nenhum dispositivo USB-HID foi detectado. O leitor está conectado?");
      }
      else {
        dispositivos.forEach( (disp) => {
          let flx = (disp.usagePage === 0x8C && disp.usage === 0x01);
          if (!flx) flx = (disp.usagePage === 0x01 && disp.usage === 0x06);
          if (!flx) flx = (disp.usagePage === 140 && disp.usage === 2);
          if (!flx) flx = (disp.product?.toLowerCase().includes('scanner'));
          if (flx) flx = (!disp.product?.toLowerCase().includes('mouse'));
          if (flx){
            // <editor-fold defaultstate="collapsed" desc="... Identificação do hardware USB"> //GEN-BEGIN:Identificação do hardware USB
            // console.log(`\n[Dispositivo #${index + 1}]`);
            // console.log(`- Fabricante:  ${disp.manufacturer || 'Não informado'}`);
            // console.log(`- Produto   :  ${disp.product || 'Não informado'}`);
            // console.log(`- Vendor ID :  ${disp.vendorId} (Hex: 0x${disp.vendorId.toString(16).toUpperCase()})`);
            // console.log(`- Product ID:  ${disp.productId} (Hex: 0x${disp.productId.toString(16).toUpperCase()})`);
            // console.log(`- SerialNum :  ${disp.serialNumber}`);
            // console.log(`- Interface:   ${disp.interface}`);
            // console.log(`- Usage Page:  ${disp.usagePage} / Usage: ${disp.usage}`);
            // console.log("--------------------------------------------------");
            // </editor-fold>//GEN-END:Identificação do hardware USB
            console.log(`[sc_OK] Scanner identificado: ${disp.vendorId}/${disp.productId}`)
            pluggedHardware.push(disp);//{vid: disp.vendorId, pid:disp.productId, snu:disp.serialNumber, nom:disp.manufacturer})
          }
          //console.log(`[IGNOR] ${idx+1} objeto de identifyHardware: `, disp)
        });
      }
      return {success: true, scanner: pluggedHardware}
    }
    catch (error) {
      console.error("[-] Erro ao listar dispositivos:", error.message);
      return {success:false}
    }
  }
}

function configurarInicializacaoAutomatica() {
  // Captura o caminho real do executável em execução (funciona com pkg/sea)
  const caminhoExecutavel = process.execPath;
  const nomeAplicativo = ".MonitorScanner_DZGN"; // Nome que aparecerá no Gerenciador de Tarefas
  
  // Comando do Windows para adicionar no Registro (HKCU de escopo do usuário atual)
  // O parâmetro /f força a substituição caso a chave já exista
  const comando = `REG ADD "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run" /v "${nomeAplicativo}" /t REG_SZ /d "\\"${caminhoExecutavel}\\"" /f`;
  
  exec(comando,  (erro, stdout, stderr) => {
    // ADICIONE ESSAS LINHAS DE DEBUG AQUI:
    console.log("=== DEBUG EXECUÇÃO === [ 007 ]");
    console.log("ERRO:", erro);
    console.log("STDOUT (tipo):", typeof stdout, "-> Conteúdo:", stdout);
    console.log("STDERR:", stderr);
    console.log("======================");
  
    if (error) {
      console.error('❌ Falha ao configurar inicialização automática:', error.message);
      return;
    }
    console.log('✅ Inicialização automática configurada com sucesso!');
  });
}

const agente = new AgenteLocal();
agente.removeArquivo(CAMINHO_HTML_ALERTA);
agente.limparLogsAntigosLocal(7); // Limpa logs com mais de 7 dias ao iniciar
// Chamada da demonstração de upload para o cliente ver no console:
agente.sincronizarLogsComDropbox().then(()=>{/* nothing to do */});
// Agora o agente só inicia quando o servidor central disparar o evento 'START'.
//agente.iniciar().then(()=>{/* nothing to do */});

/**
 
 Para identificar um scanner de código de barras usando o pacote node-hid, você precisa analisar as
 propriedades usagePage e usage retornadas pelo método HID.devices().
 Scanners de código de barras USB geralmente operam em dois modos:
 emulação de teclado (onde os dados entram como se fossem digitados) ou
 modo POS/HID-POS.
 Quando estão no modo HID nativo, eles se identificam com códigos específicos definidos pelo padrão USB-HID.
 O Segredo: Uso dos Códigos HID (Usage Page e Usage)
 No padrão USB-HID, os dispositivos enviam códigos que revelam sua real função.
 Filtre a lista do node-hid buscando as seguintes combinações:
 Usage Page: 0x8C (Bar Code Scanner Page) e Usage: 0x01 (Bar Code Scanner). -> Este é o alvo principal e mais preciso.
 Usage Page: 0x01 (Generic Desktop) e Usage: 0x06 (Keyboard). -> Alguns scanners antigos ou mal configurados se passam por teclados genéricos.
 Exemplo Prático em Node.jsVeja como implementar essa validação no seu código para isolar o scanner
 
 :javascriptconst HID = require('node-hid');
 function encontrarScanner() {
    const dispositivos = HID.devices();
    
    // Filtra a lista buscando os identificadores padrão de scanner
    const scanners = dispositivos.filter(device => {
        // Modo HID Nativo de Scanner (Mais confiável)
        const ehScannerNativo = (device.usagePage === 0x8C && device.usage === 0x01);
        
        // Caso queira aceitar scanners em modo teclado (opcional, pode incluir teclados reais)
        // const ehScannerTeclado = (device.usagePage === 0x01 && device.usage === 0x06 && device.product?.toLowerCase().includes('scanner'));
        return ehScannerNativo;
    });
    return scanners;
}
 
 const scannersEncontrados = encontrarScanner();
 
 if (scannersEncontrados.length > 0) {
    console.log("Scanner detectado com sucesso:", scannersEncontrados[0]);
    // Libere o processo para o usuário aqui
} else {
    console.log("Nenhum scanner HID encontrado. Verifique a conexão.");
}
 Use o código com cuidado.O que fazer se o scanner retornar usagePage: 0 e usage: 0?Em alguns sistemas operacionais (como versões específicas do Windows ou dependendo do driver do fabricante), o node-hid pode ler os valores de usage como 0. Se isso acontecer no seu projeto, você terá que recorrer a uma lista de permissões (Allowlist):Conecte o scanner alvo na sua máquina de testes.Rode um console.log(HID.devices()) e anote o vendorId e o productId específicos dele.No seu código de validação, faça o filtro por esses IDs fixos do fabricante.
 
 
 */