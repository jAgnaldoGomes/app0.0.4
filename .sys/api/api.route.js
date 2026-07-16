module.exports = (io) => {
  
  const fl     = __filename.toString().split("\\").slice(-3).join("\\");
  const ctll   = require('./api.controller.js')(io);
  const router = require('express').Router();
  const admin  = require('../admin/admin.model.js')(io);
  
  router.use((req, res, next) => {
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
    res.json({
      message: {
        //fl:fl,
        msg:"API respondendo!",
        rotas:[
          {rota:'/', description:'raiz; informações sobre a rota.'},
          {rota:'/LstUsersSESS_GET', description:'listagem de usuários on-line para a criação da lista no menu principal.'},
          {rota:'/INFO_HOME', description:'listagem de informações para exibição na tela inicial.'},
          {rota:'/formioObjects', description:'listagem de formulários do FORMIO.'},
          {rota:'/formioSCHEMA_JSON', description:'manipulação de formulários do FORMIO.'},
        ]
      }
    });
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
  
  // TODO: Criar o MVC para...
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
  
  // <editor-fold defaultstate="collapsed" desc="... MENU"> //GEN-BEGIN:MENU
  
  router.get('/Menus_GET', async (req, res, next) => {
    await ctll.Menus_GET(req, res, next)
  });
  
  // </editor-fold>//GEN-END:MENU
  
  // <editor-fold defaultstate="collapsed" desc="... Informações da tela HOME"> //GEN-BEGIN:Informações da tela HOME
  
  router.get('/INFO_HOME', async (req, res, next) => {
    await ctll.INFO_HOME(req, res, next)
  });
  
  // </editor-fold>//GEN-END:Informações da tela HOME
  
  // <editor-fold defaultstate="collapsed" desc="... PCP"> //GEN-BEGIN:PCP
  
  router.put('/api_pcp', async (req, res, next) => {
    await ctll.pcp.create(req, res, next)
  });
  router.get('/api_pcp', async (req, res, next) => {
    await ctll.pcp.read(req, res, next)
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
  
  // <editor-fold defaultstate="collapsed" desc="... MapaDeCorte"> //GEN-BEGIN:MapaDeCorte
  /**
   * /mapaCorte/:actionCod?/:idPROJ?/:idMONT?/:idPROD
   */
  router.get('/mapaCorte/:actionCod?/:idPROJ?/:idMONT?/:idPROD?', async (req, res, next) => {
    let actionCod = parseInt(req.params?.actionCod ?? 2),
      idPROJ = parseInt(req.params?.idPROJ ?? 0),
      idPROD = parseInt(req.params?.idPROD ?? 0),
      idMONT = parseInt(req.params?.idMONT ?? 0),
      pvSTR = '/mapaCorte', url = '';
    
    try        {
      await admin
        .isSessionActive(req)
        .then(() => {
          url =  'mapaCorte/index_mapaCorte.ejs';
          console.log(`chamando url: ${url} - /${actionCod}/${idPROJ}/${idMONT}/${idPROD} user:`, req.session.user)
          res.render(url, {
            url   : req.url,
            user  : req.session.user,
            params: {
              actionCod: actionCod,
              idPROJ   : idPROJ,
              idPROD   : idPROD,
              idMONT   : idMONT,
              clientMQ: req.ip || process.env.COMPUTERNAME
            },
            view  : {
              links : [
                { caption: "Home", href: '/admin', active: false },
                { caption: `Produção - CORTE`, href: `/mapaCorte/mapaCorte/${actionCod}/${idPROJ}/${idMONT}/${idPROD}`, active: true },
              ],
              incs: [
                {
                  // js : ['/js/globalvars.js',`/js/utils.js`,`/js/main.js`] ,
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
  
  // TODO: Criar o MVC para...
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
  
  // <editor-fold defaultstate="collapsed" desc="... Transportador"> //GEN-BEGIN:Transportador
  
  router.get('/api_transportador_rowdetail', async (req, res, next) => {
    await (require('../../.mod/transportador/transportador.controller.js')(io)).read(req, res, next)
  });
  
  router.get('/api_transportador_carros', async (req, res, next) => {
    ctll.json_TransportadorCarros(req, res, next)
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
