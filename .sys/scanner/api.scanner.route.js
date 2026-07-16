module.exports = (io) => {
  let
    nERR = 21000000,
    fl = __filename.toString().split("\\").slice(- 3).join("\\");
  
  const router  = require('express').Router();
  const api_MD  = require('./api.scanner.model.js')(io);
  const vtCONST = require("../logger/errMessage");
  const logg    = require('../logger/logger.js');
  
  const parseIp = (req) => req.headers['x-forwarded-for']?.split(',').shift() || req.socket?.remoteAddress;
  
  router.use( async (req, res, next)            => {
    req.__LAN_ClientIP = parseIp(req);
    next();
  });
  
  // =========================================================================
  // 1. ROTA DE VERIFICAÇÃO DA API: Retorna true indicando o funcionamento da api
  // =========================================================================
  router.get('/', async (req, res) => {
    const scannerINFO = ({ maquina } = req.body);
    console.log(`fl:${fl} - serverINFO:`, scannerINFO)
    io.emit(`info_SERVER_OK`, scannerINFO)
    return res.json({ success: true, mensagem: "Servidor respondendo na requisição da API." });
  });
  
  // =========================================================================
  // ENDPOINT Para autorizar scanner na máquina solicitante
  // =========================================================================
  router.get('/scannerAUTORIZAR/:vid/:pid/:snu/:nom/:maquina', async (req, res) => {
    let obj2Config = req.params;
    try{
      api_MD
        .scanner
        .autorizar(obj2Config).then( (data)=>{
          obj2Config.auth = true
          console.error('[AUTORIZAÇÃO SCANNER]:', obj2Config);
          io.emit('info_SCANNER_HOMOLOGADO', obj2Config)
          return res.status(200).json({success: true, mensagem: 'Autorizado com sucesso', data: obj2Config})
      } )
    }
    catch (erro) {
      console.error('[ERRO ROTA AUTORIZAÇÃO SCANNER]:', erro.message);
      return res.status(500).json({ sucesso: false, motivo: erro.message });
    }
  });
  
  // =========================================================================
  // 1. ROTA DE CONFIGURAÇÃO: Fornece os dados do hardware homologado pela TI
  // =========================================================================
  router.get('/configuracao/:userMachine', async (req, res) => {
    let pvSTR='configuracao/:userMachine',pvNERR=nERR+18000,objErr,
      userMachine = req.params.userMachine;
    console.log(`\nfl:${fl} - [DIRETRIZ TI] req.body: `, req.body);
    console.log(`\nfl:${fl} - [DIRETRIZ TI] req.params: `, req.params);
    try {
      console.log(`\nfl:${fl} - [DIRETRIZ TI] Máquina "${userMachine}" solicitando parâmetros de hardware...`);
      
      let scannerHomologado = {};
      await api_MD
        .scanner
        .read(userMachine)
        .then( data => {
          scannerHomologado = Object.assign({}, {success: true, ...data[0], auth: (data.length>0)})
          if (data.length===0){
            console.log(`\nfl:${fl} - [DIRETRIZ TI] Máquina "${userMachine}" sem permissão de scanner...`);
            io.emit(`info_SCANNER_NONE`, {maquina: userMachine})
          }
          return true
        })
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+899}`, objErr )
          return objErr;
        })
      console.log(`fl:${fl} - [Cfg ${userMachine}]:`, scannerHomologado)
      if (!scannerHomologado) {
        return res.json({ success: false, mensagem: "Máquina ou scanner não homologados no sistema." });
      }
      
      return res.json(scannerHomologado);
      
    }
    catch (erro) {
      console.error('[ERRO ROTA CONFIGURAÇÃO]:', erro.message);
      return res.status(500).json({ sucesso: false, motivo: erro.message });
    }
  });
  
  // =========================================================================
  // 2. ENDPOINT DO AGENTE LOCAL: Recebe o BIP e propaga para o Dashboard
  // =========================================================================
  router.post('/agente_BIP', async (req, res) => {
    /* { "id": 1234567890, "CodEtiqueta": "0001409010", "maquina": "clientMachine", "snu": "SCANNER_SNU", }, */
    let bcRead = ({ id, CodEtiqueta, maquina, snu } = req.body), vtrCod;
    /*
    Validar o código recebido e evitar acionar o banco de dados se houver erro
     const CodEtiqueta = "001.044232.01";
     const partes = CodEtiqueta.split(/\.|\b(?=[a-zA-Z])/).filter(Boolean);
     // ======================================================================
     const CodEtiqueta = "m001e044232o01";
     // Divide mantendo as letras ou separando por elas
     const partes = CodEtiqueta.split(/(?=[a-zA-Z])/);
     ... ou
     const partes = CodEtiqueta.split(/(?=[A-Za-z])|(?<=[A-Za-z])/ para dividir em qualquer letra.
     ... ou deste forma ...
     const partes = CodEtiqueta.match(/[a-zA-Z]\d+/g);
     // Resultado: ['e044232', 'm001', 'o01']
     */
    vtrCod = bcRead.CodEtiqueta.split(/\.|\b(?=[a-zA-Z])/).filter(Boolean);
    bcRead.numMont = Number(vtrCod[0])
    if (vtrCod[0].split(/[a-zA-Z]/).length !== 1) bcRead.type = -1
    if (vtrCod.length===2)      {
      /* "001.005578001" */
      console.log(`fl:${fl} - [SERVIDOR CENTRAL] Bip de CHAPA, recebido da produção:`, bcRead);
      // abrindo nova chapa para produção
      bcRead.type    = 0
      bcRead.CodEtiqueta = Number(vtrCod[1].substr(0,6))
      bcRead.ordMont = Number(vtrCod[1].substr(7,3))
      if (vtrCod[1].split(/[a-zA-Z]/).length !== 1) bcRead.type = -1
    }
    else if (vtrCod.length===3) {
      /* 001.031621.01 */
      // leitura de códBarra de peça cortada
      if (vtrCod[1].length===6) {
        /* comprimento do código ok*/
        console.log(`fl:${fl} - [Recebimento de BIP] Bip de PEÇA, recebido da produção:`, bcRead);
        bcRead.type        = 1
        bcRead.CodEtiqueta = Number(vtrCod[1])
        bcRead.ordMont     = Number(vtrCod[2])
      }
      else                      {
        /* erro de leitura */
        console.log(`fl:${fl} - ==>> Erro de Leitura:`, vtrCod)
        io.emit('info_SCANNER_KO_COD', Object.assign({},{success: false, msg: 'Erro de leitura', ...bcRead}));
        return res.json({ success: false, mensagem: "Código com erro de leitura." });
      }
      if (vtrCod[1].split(/[a-zA-Z]/).length !== 1) bcRead.type = -1
      if (vtrCod[2].split(/[a-zA-Z]/).length !== 1) bcRead.type = -1
    }
    /*else                        {
      /!* erro de leitura *!/
      console.log(`fl:${fl} - ===>>> Erro de Leitura:`, vtrCod)
      io.emit('info_SCANNER_KO_COD', Object.assign({},{success: false, msg: 'Erro na leitura'}, bcRead));
      return res.json({ success: false, mensagem: "Código com erro de leitura." });
    }*/
  
    if (bcRead.type === 0) {
      /* leitura de código de chapa */
      // Dispara o evento via Socket.io para atualizar a TelaCorte em tempo real
      io.emit('scannedCode', bcRead)
      return res.json({ success: true, ...bcRead, mensagem: "Atualizar exibição do mapa de corte." });
    }
    else if (bcRead.type === 1)      {
      /* leitura de código de peça */
      await api_MD
        .producao
        .update(bcRead)
        .then( async data => {
          if(data.affectedRows === 1){
            console.log(`fl:${fl} - data pós UPDATE barcode:`, data)
            // Dispara o evento via Socket.io para atualizar a TelaCorte em tempo real
            io.emit('scannedCode', {...bcRead, ...data});
            // todo: Antes de devolver ao agente deve-se verifica se a produção foi encerrada
            return res.json({ success: true, ...bcRead, mensagem: "Código propagado para o painel visual." });
          }
          else if(data.affectedRows > 1){
            console.log(`fl:${fl} - Barcode em duplicidade na base de dados:`, {...bcRead, ...data})
            // Atualizar o mapaCorte com informação do ERRO_DE_LEITURA
            io.emit('info_SCANNER_KO_DUP', {...bcRead, ...data}); /** TODO: alerta após o update, isso implica em acerto posterior */
            return res.json({ success: false, ...bcRead, mensagem: `Código [${data.CodEtiqueta}] com lançamento em duplicidade na base de dados.` });
          }
          else                     {
            console.log(`fl:${fl} - Barcode não localizado/não faz parte do processo atual:`, {...bcRead, ...data})
            // Atualizar o mapaCorte com informação do ERRO_DE_LEITURA
            io.emit('info_SCANNER_KO_COD', {...bcRead, ...data});
            return res.json({ success: false, ...bcRead, mensagem: `Código [${data.CodEtiqueta}] não localizado ou não faz parte do processo ativo.` });
          }
        } )
        .catch( err       => {
              console.log(`fl:${fl} - erro na execução na atualização da etiqueta.`, err)
            } )
    }
    else                        {
      /* erro de leitura */
      console.log(`fl:${fl} - ===>>> Erro de Leitura:`, vtrCod)
      io.emit('info_SCANNER_KO_COD', Object.assign({},{success: false, msg: 'Erro na leitura'}, {...bcRead, ...vtrCod}));
      return res.json({ success: false, mensagem: "Código com erro de leitura." });
    }
    
  });
  
  router.post('/agente__OK/:maquina?', async (req, res) => {
    const targetINFO = ({ maquina, vid, pid, snu, nom } = req.body);
    console.log(`fl:${fl} - targetINFO:`, targetINFO)
    if (targetINFO.auth){
      console.log(`fl:${fl} - [SERVIDOR CENTRAL] Aviso de '/agente__OK' recebido da produção:`, targetINFO);
      io.emit(`info_SCANNER_OK`, targetINFO)
      return res.json({success : true, mensagem: "Código propagado para o painel visual."});
    }
    else {
      io.emit(`SCANNER_HOMOLOGAR`, targetINFO)
    }
  });
  
  router.post('/homologar', async (req, res) => {
    const objHomologar = ({ maquina, vid, pid, snu, nom } = req.body);
    console.log(`fl:${fl} - objHomologar:`, objHomologar)
    console.log(`fl:${fl} - [api.scanner/homologar] Solicitação de homologação:`, objHomologar);
    io.emit(`SCANNER_HOMOLOGAR`, objHomologar)
    return res.json({ success: true, mensagem: "Código propagado para o painel visual." });
  });
  
  router.post('/agente_ERR', async (req, res) => {
    const scannerINFO = ({ maquina, msg } = req.body);
    console.log(`fl:${fl}, url:${req.url} [${new Date().getTime()}]\n - [SERVIDOR CENTRAL] Aviso de '/agente_ERR' recebido da produção:`, scannerINFO);
    /* repassar a mensagem para que mostre o aviso na tela do usuário */
    io.emit(`info_SCANNER_KO`, scannerINFO)
    return res.json({ success: true, mensagem: "Código propagado para o painel visual." });
  });
  
  return router;
};