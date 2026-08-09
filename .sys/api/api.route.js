module.exports = (io) => {
  
  const router = require('express').Router();
  const ctll   = require('./api.controller.js')(io);
  const apiMD  = require('./api.model.js')(io);
  const admin  = require('../admin/admin.model.js')(io);
  const fl = 'api.route.js';
  
  const parseIp = (req) => req.headers['x-forwarded-for']?.split(',').shift() || req.socket?.remoteAddress;
  
  router.use((req, res, next) => {
    req.__LAN_ClientIP = parseIp(req);
    // alterar / complementar informações que estejam em req.query
    if(req.url.indexOf('api_pcp')>-1){
      // console.log(`req.url: ${req.url}`)
      // if(!req.query.start) req.query.start = new Date(new Date().getTime()-(365*(3600000*24))-(3600000*3)).toISOString().split('T')[0];
      // if(!req.query.end) req.query.end = new Date().toISOString().split('T')[0];
    }
    else if(req.url.indexOf('api_prevctadeb')>-1){
      if(!req.query.start) req.query.start = new Date(new Date().getTime()-(60*(3600000*24))-(3600000*3)).toISOString().split('T')[0];
      if(!req.query.end) req.query.end = new Date(new Date().getTime()+(60*(3600000*24))-(3600000*3)).toISOString().split('T')[0];
    }
    else {
      req.query.start = new Date().toISOString().split('T')[0];
      req.query.end = new Date(new Date().getTime()+(30*(3600000*24))-(3600000*3)).toISOString().split('T')[0];
    }
    next();
  });
  
  router.get('/', async (req, res, next) => {
    let pvNERR=402000,pvSTR='/';
    const scannerINFO = ({ maquina } = req.body);
    console.log(`fl:${fl} - serverINFO:`, scannerINFO)
    io.to(`sktRoom_USER_${req.body.userID}`).emit(`info_SERVER_OK`, scannerINFO)
    res.json({
      success: true,
      mensagem: "Servidor respondendo na requisição da API.",
    });
  });
  
  router.get('/pdfEtiquetas/:codOTMZ?/:numMONT?', async (req, res) => {
    let pvSTR = `/pdfEtiquetas/:${req.params.codOTMZ??0}?/:${req.params.numMONT??0}?`
    req.body.codOTMZ = req.params.codOTMZ??0;
    req.body.numMONT = req.params.numMONT??0;
    req.params = {};
    console.log(`\n\n${fl}::${pvSTR} call criarPDF`);
    await criarPDF(req, res)
  });
  
  router.post('/geraPDF', async (req, res) => {
    let pvSTR = `/geraPDF/:${req.body.codOTMZ??0}?/:${req.body.numMONT??0}?`
    console.log(`\n\n${fl}::${pvSTR} call criarPDF`);
    await criarPDF(req, res)
  });
  
  async function criarPDF(req, res){
  
    const PDFDocument = require('pdfkit');
    const JsBarcode = require('jsbarcode');
    const { createCanvas } = require('canvas');

    let objErr, pvSTR = '/geraPDF', {codOTMZ, numMONT} = req.params;
    let url = `${process.env.SRVNAME}:${process.env.SRVPORT}/api/itensEtiquetas`;
    
    console.log(`\n\n${fl}::${pvSTR};\ncodOTMZ: ${codOTMZ??0},\nnumMONT: ${numMONT??0}\nurl: ${url}`);
    let dadosEtiquetas = [];
    try          {
      await fetch(url, {
        method : 'POST',
        headers: {'Content-Type': 'application/json'},
        body   : JSON.stringify({codOTMZ:codOTMZ, numMONT: numMONT})
      })
        .then( data => {
          dadosEtiquetas = data;
          return true
        } )
        .catch( err => {
          console.log(`erro na recuperação dos itens para etiquetas:`, err)
          return false;
        });
    }
    catch( err ) {
      console.log(`err:`, err)
    }
    if(!dadosEtiquetas) res.status(500).json('FALHAMOS!!!')
    console.log(`dadosEtiquetas: `, dadosEtiquetas);
    
    // 10cm x 7cm convertido para pontos (1 cm = 28.3465 pontos)
    const width = 10 * 28.3465;
    const height = 7 * 28.3465;
    
    // Inicializa o PDF com o tamanho exato da etiqueta e margens zeradas
    const doc = new PDFDocument({
      size: [width, height],
      margins: { top: 10, bottom: 10, left: 15, right: 15 }
    });
    
    // Configura o cabeçalho de resposta para download do PDF
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=etiquetas.pdf');
    doc.pipe(res);
    
    dadosEtiquetas.forEach((dados, index) => {
      // Cria uma nova página a partir da segunda etiqueta
      if (index > 0) {
        doc.addPage({ size: [width, height], margins: { top: 10, bottom: 10, left: 15, right: 15 } });
      }
      
      // Desenha a borda externa da etiqueta
      doc.rect(5, 5, width - 10, height - 10).strokeColor('#000000').lineWidth(1.5).stroke();
      
      // Gera o buffer do código de barras Code39 usando Canvas
      const canvas = createCanvas();
      let strBC=
        `${dados.num_mont.toString().padStart(3,'0')}.${dados.CodEtiqueta.toString().padStart(6,'0')}${dados.tipo===1?'0':'.'}${dados.nOrdemEtq.toString().padStart(2,'0')}`
      
      JsBarcode(canvas, strBC, {
        format: "CODE39",
        width: 1.2,        // Largura das barras ajustada para precisão térmica
        height: 40,        // Altura da barra
        displayValue: true, // Mostra o texto abaixo das barras
        fontSize: 10,
        font: "Helvetica"
      });
      const barcodeBuffer = canvas.toBuffer();
      
      if (dados.tipo === 1) {
        // Etiqueta da montagem
        // SELECT tmnt.num_mont, 0 AS nOrdemEtq, 0 AS pedItnORD, 0 AS CodEtiqueta, 1 as tipo, tb_matwh.W_mat AS width,
        //        tb_matwh.H_mat AS height, null AS Compl, 0 AS ordPECA, tb_mat.dsc_mat AS dsc_item, null as dsc_mat, tmnt.qtd_mont AS qtd_item,
        //        tmnt.qtd_mont, tMONT
        // --- MODELO 1 (SUPERIOR) ---
        doc.font('Helvetica-Bold').fontSize(18).text(`Montagem ${dados.num_mont} / ${dados.tMONT}`, { align: 'center' });
        doc.moveDown(0.2);
        doc.fontSize(16).text(dados.dsc_item, { align: 'center' });
        doc.moveDown(0.2);
        doc.fontSize(20).text(`${dados.width} x ${dados.height}`, { align: 'center' });
        
      }
      else {
        // Etiqueta da peça
        // --- MODELO 2 (INFERIOR) ---
        doc.font('Helvetica-Bold').fontSize(10);
        doc.text(`Projeto: 000`, 15, 15);
        doc.text(`Material: ${dados.dsc_mat}`, 15, 27);
        
        doc.fontSize(14).text(dados.dsc_item, { align: 'center' });
        doc.moveDown(0.6);
        doc.fontSize(12).text(`${dados.width} x ${dados.height}`, { align: 'center' });
        doc.fontSize(10).text(dados.Compl, { align: 'center' });
      }
      
      // Posiciona o código de barras
      doc.image(barcodeBuffer, (width / 2) - 60, height - 65, { width: 120 });
      
      // Rodapé
      doc.font('Helvetica-Bold').fontSize(8);
      doc.text( new Date().toLocaleString('pt-BR', { year: '2-digit', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'}).replace(',','') , 15, height - 20);
      doc.text(`Mont: ${dados.num_mon} / Ord. Etiq.: ${dados.nOrdemEtq}`, width - 110, height - 20, { width: 95, align: 'right' });
      
    });
    
    doc.end();
  }
  
  router.get('/itensEtiquetas/:codOTMZ', async (req, res, next) => {
    let pvNERR=423100,pvSTR='itensEtiquetas';
    console.log(`pvSTR: ${pvSTR},\n ==> req.body:`, req.body, '\n ==> req.params:', req.params)
    if (!req.body.codOTMZ??null) req.body.codOTMZ = req.params.codOTMZ;
    await ctll.api_barcode.itensEtiquetas(req, res, next)
  });
  
  // <editor-fold defaultstate="collapsed" desc="... FORMIO - Manutenção de Formulários"> //GEN-BEGIN:FORMIO - Manutenção de Formulários
  
  /** api de manutenção dos Schemas JSON */
  router.post('/formioSCHEMA_JSON', async (req, res, next) => {
    await ctll.formIO.set(req, res, next)
  });
  router.get( '/formioObjects', async (req, res, next) => {
    await ctll.formIO.getAll(req, res, next)
  });
  
  router.get( '/formioSCHEMA_JSON', async(req, res, next) => {
   await ctll.formIO.get(req, res, next)
  });
  
  // </editor-fold>//GEN-END:FORMIO - Manutenção de Formulários
  
  // <editor-fold defaultstate="collapsed" desc="... Fornecedor"> //GEN-BEGIN:Fornecedor
  
  // TODO: Criar o MVC para...
  router.get('/api_tipofornec', async (req, res, next) => {
    let pvNERR=423100,pvSTR='api_tipofornec';
    await ctll.TipoFornec_GET(req, res, next)
  });
  
  // TODO: Criar o MVC para...
  router.get('/api_reg_fornecedor', async (req, res, next) => {
    let pvNERR=423200,pvSTR='api_reg_fornecedor';
    await ctll.RegFornec_GET(req, res, next)
  });
  
  // TODO: Criar o MVC para...
  router.get('/api_fornecedorBoletos', async (req, res, next) => {
    await ctll.FornecedorBoleto_GET(req, res, next)
  });
  
  // TODO: Criar o MVC para...
  router.get('/api_ordemCompra', async (req, res, next) => {
    await ctll.OrdemCompra(req, res, next)
  });
  
  // </editor-fold>//GEN-END:Fornecedor

  // <editor-fold defaultstate="collapsed" desc="... Gráficos diversos"> //GEN-BEGIN:Gráficos diversos
  
  router.get('/Gr000_GET', async (req, res, next) => {
    await ctll.Gr000_GET(req, res, next)
  });
  
  /** lista de dados para o gráfico highcharts spline mov fluxo financeiro */
  router.get('/GRHC_GET', async (req, res, next) => {
    await ctll
      .GRHC_GET(req)
      .then( data => {
        if (data) {
          res.json(data[0]);
        }
        else      {
          res.status(200).send({error: true, message:"Erro não tratado!!!"})
        }
      })
      .catch(err  => {
        res.status(400).send({error: true,err});
      })
  });
  
  // </editor-fold>//GEN-END:Gráficos diversos
  
  // <editor-fold defaultstate="collapsed" desc="... Informações da tela HOME"> //GEN-BEGIN:Informações da tela HOME
  
  router.get('/INFO_HOME', async (req, res, next) => {
    await ctll.INFO_HOME(req, res, next)
  });
  
  // </editor-fold>//GEN-END:Informações da tela HOME
  
  // <editor-fold defaultstate="collapsed" desc="... Localização (Cidade/UF)"> //GEN-BEGIN:Localização (Cidade/UF)
  
  router.get('/api_localizacao', async (req, res, next) => {
    let pvNERR=418000,pvSTR='api_localizacao';
    await ctll.Localizacao_GET(req, res, next)
  });
  router.get('/api_localizacaocidade', async (req, res, next) => {
    let pvNERR=419000,pvSTR='api_localizacaocidade';
    await ctll.LocalizacaoCidade_GET(req, res, next)
  });
  
  // </editor-fold>//GEN-END:Localização (Cidade/UF)
  
  // <editor-fold defaultstate="collapsed" desc="... MapaDeCorte"> //GEN-BEGIN:MapaDeCorte
  router.get('/mapaCorte/:actionCod?/:idPROJ?/:idMONT?/:idPROD?', async (req, res, next) => {
    let actionCod = parseInt(req.params?.actionCod ?? 2),
      idPROJ = parseInt(req.params?.idPROJ ?? 0),
      idPROD = parseInt(req.params?.idPROD ?? 0),
      idMONT = parseInt(req.params?.idMONT ?? 0),
      pvSTR = '/mapaCorte', url = '';
      
    try        {
      await admin
        .isSessionActive(req)
        .then((reqVAR) => {
          url =  'mapaCorte/index_mapaCorte.ejs';
          // console.log(`chamando url: ${url} - /${actionCod}/${idPROJ}/${idMONT}/${idPROD} user:`, req.session.user)
          res.render(url, {
            url   : reqVAR.url,
            user  : reqVAR.session.user,
            params: {
              actionCod: actionCod,
              idPROJ   : idPROJ,
              idPROD   : idPROD,
              idMONT   : idMONT,
              clientMQ: reqVAR.ip || process.env.COMPUTERNAME
            },
            view  : {
              links : [
                { caption: "Home", href: '/admin', active: false },
                { caption: `Produção - CORTE`, href: `/mapaCorte/mapaCorte/${actionCod}/${idPROJ}/${idMONT}/${idPROD}`, active: true },
              ],
              incs: [
                {
                  // js : ['/js/globalvars.js',`/js/utils.js`,`/js/controlSideBarMain.js`] ,
                  ejs: `mapaCorte${(actionCod===1)?'_img_body':(actionCod===2)?'_div_body':'_div_body'}.ejs`
                }
              ],
            },
          });
        })
        .catch(err => sendERR(res, 400, 'System error', `<h3>Sessão expirada.</h3>`));
    }
    catch(err) {
      res.status(400).send({error: {msg: "Servidor indisponível."}});
    }
  });
  
  router.get('/packerOtmz/:actionCod?/:idPROJ?/:idMONT?/:iORDER?/:idPROD?', async (req, res, next) => {
    // console.log(`fl: ${fl} ${new Date().getTime()}`)
    await ctll.pcp.otimiza.packerOtmz(req, res);
    // console.log(`fl: ${fl} ${new Date().getTime()}`)
  });
  
  router.get('/pcpResum', async (req, res) => {
    await ctll.pcp.otimiza.packerOtmz(req, res);
  });
  
  // </editor-fold>//GEN-END:MapaDeCorte
  
  // <editor-fold defaultstate="collapsed" desc="... MENU"> //GEN-BEGIN:MENU
  
  router.get('/Menus_GET', async (req, res, next) => {
    await ctll.Menus_GET(req, res, next)
  });
  
  // </editor-fold>//GEN-END:MENU
  
  // <editor-fold defaultstate="collapsed" desc="... OTIMIZAÇÃO"> //GEN-BEGIN:OTIMIZAÇÃO
  
  router.post('/etiquetas', async (req, res, next) => {
    await ctll.etiquetas.create(req, res, next)
  });
  
  router.post('/grpEtq', async (req, res, next) => {
    if ((req.body.CodGrp??0)===-1){
      console.log(`\nfl:${fl} /api/grpEtq POST.READ req.body:`, req.body)
      await ctll.grpEtq.create(req, res, next)
    }
    else                          {
      console.log(`\nfl:${fl} /api/grpEtq POST.CREATE req.body:`, req.body)
      await ctll.grpEtq.read(req, res, next)
    }
  });
  
  router.post('/mat', async (req, res, next) => {
    if (req.body.matDSC??null){
      console.log(`\nfl:${fl} /api/mat POST.READ req.body:`, req.body)
      await ctll.mat.read(req, res, next)
    }
    else{
      console.log(`\nfl:${fl} /api/mat POST.CREATE req.body:`, req.body)
      await ctll.mat.create(req, res, next)
    }
    
  });
  router.post('/matwh', async (req, res, next) => {
    if (!(req.body.matCOD??0)===0){
      await ctll.matwh.create(req, res, next)
    }
    else{
      await ctll.matwh.read(req, res, next)
    }
  });
  router.get('/matwh', async (req, res, next) => {
    await ctll.matwh.read(req, res, next)
  });
  
  router.post('/mont', async (req, res, next) => {
    await ctll.mont.create(req, res, next)
  });
  router.get('/mont', async (req, res, next) => {
    await ctll.mont.read(req, res, next)
  });
  router.post('/mont_itn', async (req, res, next) => {
    await ctll.mont_itn.create(req, res, next)
  });

// Itens da Otimização
  router.post( '/prj_itn', async (req, res, next) => {
    // console.log(`acionada a rota /api/prj_itn.post req.body:`, req.body);
    await ctll.prj_itn.create(req, res, next)
  } );
  router.get( '/prj_itn', async (req, res, next) => {
    console.log(`acionando a rota /api/prj_itn`);
    await ctll.prj_itn.read(req, res, next)
  } );
  
  
  // </editor-fold>//GEN-END:OTIMIZAÇÃO
  
  // <editor-fold defaultstate="collapsed" desc="... PCP"> //GEN-BEGIN:PCP
  
  router.put('/api_pcp', async (req, res, next) => {
    await ctll.pcp.create(req, res, next)
  });
  
  router.get('/api_pcp', async (req, res, next) => {
    await ctll.pcp.read(req, res, next)
  });
  
  router.delete('/api_pcp', async (req, res, next) => {
    await ctll.pcp.delete(req, res, next)
  });
  
  
  router.get('/pcp_rowdetail', async (req, res, next) => {
    await ctll.pcp_rowdetail(req, res, next)
  });
  
  router.get('/pcp_itn', async (req, res, next) => {
    await ctll.pcp_itn(req, res, next)
  });
  
  router.get('/pcp_itensprj', async (req, res, next) => {
    await ctll.pcp_itn(req, res, next)
  });
  
  router.post('/api_barcode', async (req, res, next) => {
    await ctll.api_barcode.updBC(req, res, next)
  });
  
  // </editor-fold>//GEN-END:PCP
  
  // <editor-fold defaultstate="collapsed" desc="... PrevCtaDebito"> //GEN-BEGIN:PrevCtaDebito
  router.post('/api_prevctadeb',   async (req, res, next) => { await ctll.prevCtaDeb.create(req, res, next) });
  router.get('/api_prevctadeb',    async (req, res, next) => { await ctll.prevCtaDeb.read(req, res, next) });
  router.put('/api_prevctadeb',    async (req, res, next) => { await ctll.prevCtaDeb.update(req, res, next) });
  router.delete('/api_prevctadeb', async (req, res, next) => { await ctll.prevCtaDeb.delete(req, res, next) });
  // </editor-fold>//GEN-END:PrevCtaDebito
  
  // <editor-fold defaultstate="collapsed" desc="... Propostas"> //GEN-BEGIN:Propostas
  router.get('/api_ListaProps', async (req, res, next) => {
    await ctll.ListaProps(req, res, next)
  });
  // </editor-fold>//GEN-END:Propostas
  
  // <editor-fold defaultstate="collapsed" desc="... SCANNER"> //GEN-BEGIN:SCANNER
  
  // =========================================================================
  // ROTA DE AUTORIZAÇÃO: Para autorizar scanner na máquina solicitante
  // =========================================================================
  router.get('/scanner_AUTORIZA/:vid/:pid/:snu/:nom/:maquina', async (req, res) => {
    let obj2Config = req.params;
    try{
      apiMD
        .scanner
        .autorizar(obj2Config).then( (data)=>{
        obj2Config.auth = true
        console.error('[AUTORIZAÇÃO SCANNER]:', obj2Config);
        /* repassar a mensagem para que mostre o aviso na tela do usuário */
        io.to(`sktRoom_USER_${req.body.userID}`).emit('info_SCANNER_HOMOLOGADO', obj2Config)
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
  router.get('/scanner_CONFIG/:userMachine', async (req, res) => {
    let pvSTR='scanner_CONFIG/:userMachine',pvNERR=518000,objErr,
      userMachine = req.params.userMachine;
    console.log(`\nfl:${fl} - [DIRETRIZ TI] req.params: `, req.params);
    try          {
      console.log(`\nfl:${fl} - [DIRETRIZ TI] Máquina "${userMachine}" solicitando parâmetros de hardware...`);
      
      const sktAgSCANNER = `sktRoom_AgSCNR_${req.__LAN_ClientIP.replaceAll('.','')}`;
      console.log(`📢 [SERVIDOR] O Scanner [${req.__LAN_ClientIP}] foi desativado`);
      io.to(sktAgSCANNER).emit('info_SCANNER_DESATIVADO');
      
      let scannerHomologado = {};
      await apiMD
        .scanner
        .read(userMachine)
        .then( data => {
          scannerHomologado = Object.assign({}, {success: true, ...data[0], auth: (data.length>0)})
          if (data.length===0){
            /** Aviso de que não foi localizado um scanner definido para a máquina solicitante */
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
  
  router.post('/scanner_HOMOLOGA', async (req, res) => {
    const objHomologar = ({ maquina, vid, pid, snu, nom } = req.body);
    console.log(`fl:${fl} - [api.scanner/scanner_HOMOLOGA] Solicitação de homologação:`, objHomologar);
    /** exibir este aviso na tela do expedição/distribuição de serviços */
    io.emit(`SCANNER_HOMOLOGAR`, objHomologar)
    return res.json({ success: true, mensagem: "Código propagado para o painel visual." });
  });
  
  // =========================================================================
  // 2. ENDPOINT DO AGENTE LOCAL: Recebe o BIP e propaga para o Dashboard
  // =========================================================================
  router.post('/agente_BIP', async (req, res) => {
    console.log(`fl:${fl} - rota /api/agente_BIP:`, req.body)
    /* { "id": 1234567890, "CodEtiqueta": "0001409010", "maquina": "clientMachine", "snu": "SCANNER_SNU", }, */
    let
      clientIP = req.ip??req.socket.remoteAddress,
      bcRead   = ({ id, CodEtiqueta, maquina, snu, userID } = req.body),
      vtrCod;
    bcRead.ip = clientIP.replaceAll('.','');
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
     ... ou desta forma ...
     const partes = CodEtiqueta.match(/[a-zA-Z]\d+/g);
     // Resultado: ['e044232', 'm001', 'o01']
     */
    vtrCod = bcRead.CodEtiqueta.split(/\.|\b(?=[a-zA-Z])/).filter(Boolean);
    bcRead.numMONT = Number(vtrCod[0])
    if (vtrCod[0].split(/[a-zA-Z]/).length !== 1) bcRead.type = -1
    if (vtrCod.length===2)      {
      /* "001.005578001" */
      console.log(`fl:${fl} - [SERVIDOR CENTRAL] Bip de CHAPA, recebido da produção:`, bcRead);
      // abrindo nova chapa para produção
      bcRead.type    = 0
      bcRead.CodEtiqueta = Number(vtrCod[1].substr(0,6))
      bcRead.ordMONT = Number(vtrCod[1].substr(7,3))
      if (vtrCod[1].split(/[a-zA-Z]/).length !== 1) bcRead.type = -1
    }
    else if (vtrCod.length===3) {
      /* 001.031621.01 */
      // leitura de códBarra de peça cortada
      if (vtrCod[1].length===6) {
        /* comprimento do código ok*/
        // console.log(`fl:${fl} - [Recebimento de BIP] Bip de PEÇA, recebido da produção:`, bcRead);
        bcRead.type        = 1
        bcRead.CodEtiqueta = Number(vtrCod[1])
        bcRead.ordMONT     = Number(vtrCod[2])
      }
      else                      {
        /* erro de leitura */
        // console.log(`fl:${fl} - ==>> Erro de Leitura:`, vtrCod)
        io.to(bcRead.sendTo).emit('info_SCANNER_KO_COD', Object.assign({},{success: false, msg: 'Erro de leitura', ...bcRead}));
        return res.json({ success: false, mensagem: "Código com erro de leitura." });
      }
      if (vtrCod[1].split(/[a-zA-Z]/).length !== 1) bcRead.type = -1
      if (vtrCod[2].split(/[a-zA-Z]/).length !== 1) bcRead.type = -1
    }
    
    if (bcRead.type === 0)      {
      /* leitura de código de chapa */
      // Dispara o evento via Socket.io para atualizar a TelaCorte em tempo real
      io.to(bcRead.sendTo).emit('scannedCode', bcRead);
      return res.json({ success: true, ...bcRead, mensagem: "Atualizar exibição do mapa de corte." });
    }
    else if (bcRead.type === 1) {
      /* leitura de código de peça */
      await apiMD
        .producao
        .update(bcRead)
        .then( async data => {
          if(data.affectedRows === 1){
            // console.log(`fl:${fl} - data pós UPDATE barcode:`, data)
            // Dispara o evento via Socket.io para atualizar a TelaCorte em tempo real
            io.to(bcRead.sendTo).emit('scannedCode', {...bcRead, ...data});
            return res.json({ success: true, ...bcRead, mensagem: "Código propagado para o painel visual." });
          }
          else if(data.affectedRows > 1){
            console.log(`fl:${fl} - Barcode em duplicidade na base de dados:`, {...bcRead, ...data})
            // Atualizar o mapaCorte com informação do ERRO_DE_LEITURA
            io.to(bcRead.sendTo).emit('info_SCANNER_KO_DUP', {...bcRead, ...data});
            /** TODO: alerta após o update, isso implica em acerto posterior */
            return res.json({ success: false, ...bcRead, mensagem: `Código [${data.CodEtiqueta}] com lançamento em duplicidade na base de dados.` });
          }
          else                     {
            console.log(`fl:${fl} - Barcode não localizado/não faz parte do processo atual:`, {...bcRead, ...data})
            // Atualizar o mapaCorte com informação do ERRO_DE_LEITURA
            io.to(bcRead.sendTo).emit('info_SCANNER_KO_COD', {...bcRead, ...data});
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
      /* repassar a mensagem para que mostre o aviso na tela do usuário */
      io.to(bcRead.sendTo).emit('info_SCANNER_KO_COD', Object.assign({},{success: false, msg: 'Erro na leitura'}, {...bcRead, ...vtrCod}));
      return res.json({ success: false, mensagem: "Código com erro de leitura." });
    }
    
  });
  
  router.post('/agente__OK/:maquina?', async (req, res) => {
    // console.log(`fl:${fl} - [SERVIDOR CENTRAL] url:'/agente__OK' req.body:`, req.body)
    if (req.body.auth){
      console.log(`fl:${fl} - [SERVIDOR CENTRAL] Aviso de '/agente__OK' recebido da produção:`, req.body);
      /** exibir este aviso na tela do expedição/distribuição de serviços */
      io.emit(`info_SCANNER_OK`, req.body)
      return res.json({success : true, mensagem: "Código propagado para o painel visual."});
    }
    else {
      /** exibir este aviso na tela do expedição/distribuição de serviços */
      io.emit(`SCANNER_HOMOLOGAR`, req.body)
    }
  });
  
  router.post('/agente_ERR', async (req, res) => {
    const scannerINFO = ({ maquina, msg } = req.body);
    console.log(`fl:${fl}, url:${req.url} [${new Date().getTime()}]\n - [SERVIDOR CENTRAL] Aviso de '/agente_ERR' recebido da produção:`, scannerINFO);
    /* repassar a mensagem para que mostre o aviso na tela do usuário */
    let rt = false;
    io.to(`sktRoom_USER_${req.body.userID}`)
      .timeout(500)
      .emit(`info_SCANNER_KO`, scannerINFO, (resposta) => {
        // Isso roda em segundo plano apenas quando o cliente confirma
        console.log("Confirmação recebida do cliente:", rt = resposta);
        if(!rt) io.emit(`info_SCANNER_KO`, scannerINFO)
        else console.log(`rt pode ser utilizado... : `, rt)
      })
    return res.json({ success: true, mensagem: "Código propagado para o painel visual." });
  });
// </editor-fold>//GEN-END:SCANNER
  
  // <editor-fold defaultstate="collapsed" desc="... Transportador"> //GEN-BEGIN:Transportador
  
  router.get('/api_transportador_rowdetail', async (req, res, next) => {
    await (require('../../.mod/transportador/transportador.controller.js')(io)).read(req, res, next)
  });
  
  router.get('/api_transportador_carros', async (req, res, next) => {
    await ctll.json_TransportadorCarros(req, res, next)
  });
  
  // </editor-fold>//GEN-END:Transportador
  
  // <editor-fold defaultstate="collapsed" desc="... uploadFiles"> //GEN-BEGIN:uploadFiles
  router.post('/uploadFiles', async (req, res, next) => {
    await ctll.uploadFiles(req, res)
  });
  // </editor-fold>//GEN-END:uploadFiles
  
  // <editor-fold defaultstate="collapsed" desc="... Usuário"> //GEN-BEGIN:Usuário
  
  /** listagem de usuários online */
  router.get('/LstUsersSESS_GET', async (req, res, next) => {
    await ctll.LstUsersSESS_GET(req, res, next)
  });
  
  /** Notificações ao usuário */
  router.get('/LstUserNotes_GET', async (req, res, next) => {
    await ctll.LstUserNotes_GET(req, res, next)
  });
  
  // </editor-fold>//GEN-END:Usuário
  
  // <editor-fold defaultstate="collapsed" desc="... socketMessage"> //GEN-BEGIN:socketMessage
  
  router.post('/socketMsgToUSER', (req, res) => {
    let payload= ({remetente, destinatario, message} = req.body); //{ remetente:userNom, destinatario:to, message:mensagem }
    io.to(payload.destinatario)
      .emit('socketMsgToUSER', payload);
    res.send(`Mensagem enviada para ${payload.destinatario}.`);
  });
  
  // </editor-fold>//GEN-END:socketMessage
  
  return router;
}

function sendERR(res, status, windowTitle, msgError){
  res.status(status||400);
  res.send(
    '<!DOCTYPE html>'+
    '<html lang="en">' +
    '<head><meta charset="utf-8"><title>'+windowTitle+'</title>' +
    '</head>' +
    '<body style="display: grid;"><br>' +
    '<div style="border-radius: 10px;  background-color: red; display: grid;text-align: center;">' +
    '<br>' + msgError +
    '</div></body>'
  );
}
