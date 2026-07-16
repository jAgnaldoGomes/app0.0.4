module.exports = (io) => {
  
  let admin     = require('./admin.model.js')(io);
  
  let express   = require('express');
  let router    = express.Router();
  
  let fl        = __filename.toString().split("\\").slice(-3).join("\\");
  const vtCONST = require("../logger/errMessage");
  const logg    = require('../logger/logger.js');
  
  router.use( async (req, res, next)            => {
    const pvNERR=110000, pvSTR='/admin/';
    try       {
      if(['/login'].indexOf(req.url) === - 1 && (req.session && !req.session.user)){
        console.log(`redirecionando para /admin/login...`)
        res.redirect('/admin/login');
      }
      else if(['/logout'].indexOf(req.url) > - 1 && (req.session && req.session.user)){
        await admin.logout(req.session.user)
        /** encerrando a sessão do usuário */
        io.emit('info_Disconnect', req.session.user);
        delete req.session.user;
        res.redirect('/admin/login');
      }
      else{
        // logg.info(`=====${pvSTR}=====\n{fl:"${fl}",fnc:"middleware",req:{query:{start:${req.query.start??'noInfo'}, end:${req.query.end??'noInfo'}}, msg:"api respondendo ao endereço ${req.url}"}`);
        next();
      }
    }
    catch(err){
        res.status(400);
        console.log('err:', err)
        res.send({error: {msg: `Servidor indisponível. Contacte o Administrador do sistema.\n\n<p>fl:${fl}, err:${pvNERR}</p>`}});
      }
  });
  
  router.get('/', async (req, res, next)        => {
    const pvNERR=111000;
    try       {
      await admin
        .isSessionActive(req)
        .then(
          data => {
            try       {
              res.render('admin/index', {
                url : req.url,
                user: req.session.user,
                data,
                view:{
                  links : [
                    {caption:"Home", href:'/admin', active: true},
                  ],
                  incs:[
                    {
                      ejs          : 'card_Info000',
                      js           : ['../../js/_cardinfo.js'],
/*tableTitle   : 'Projetos PCP v2',subTitle     : '',objGraph    : {type: 'pie',grTitle: 'Gráfico Aproveitamento',filterColumn: 4 },*/
                    },
                  ]
                },
              });
            }
            catch(err){
              res.status(400);
              console.log('err:', err)
              sendERR(res, 400, 'System error',
                `<p><h3>Oops! Servidor inativo.</h3></p>
              <p><h2>Error: ${err.status||100010}</h2>
              <h2>router.get('/home')</h2>
              <h1>${err.msg.replaceAll('\n','<br>')}</h1></p>`
              );
              //res.send({error: {msg: `Servidor indisponível. Contacte o Administrador do sistema.\n\n<p>fl:${fl}, nerr:102001</p>`}});
            }
          }
        )
        .catch(err => {
          sendERR(res, 400, 'System error',
            `<p><h3>Oops! Servidor inativo.</h3></p>
          <p><h2>Error: ${err.status||100020}</h2>
          <h2>router.get('/home')</h2>
          <h1>${err.msg.replaceAll('\n','<br>')}</h1></p>`
          );
        });
    }
    catch(err){
      res.status(400);
      console.log('err:', err)
      res.send({error: {msg: `Servidor indisponível. Contacte o Administrador do sistema.\n\n<p>fl:${fl}, err:${pvNERR}</p>`}});
    }
  });
  
  router.get('/formio', async (req, res, next)  => {
    const pvSTR='/formio', pvNERR=112000;
    try       {
      await admin
        .isSessionActive(req)
        .then(
          () => {
            console.log(`fl: ${fl}::${pvSTR} chamando admin/formio_ejs`)
            try{
              res.render('formio/formio_ejs.ejs', {
                url : req.url,
                user: req.session.user,
                view        : {
                  links : [
                    {caption:"Home", href:'/admin', active: false},
                    {caption:"Construtor de formulários", href:'/formio', active: true},
                  ],
                },
              });
            }
            catch(err){
              res.status(400);
              console.log('err:', err)
              sendERR(res, 400, 'System error',
                `<p><h3>Oops! Servidor inativo.</h3></p>
              <p><h2>Error: ${err.status||100010}</h2>
              <h2>router.get('/home')</h2>
              <h1>${err.msg.replaceAll('\n','<br>')}</h1></p>`
              );
            }
          }
        )
        .catch(err => {
          sendERR(res, 400, 'System error',
            `<p><h3>Oops! Servidor inativo.</h3></p>
          <p><h2>Error: ${err.status||100020}</h2>
          <h2>router.get('/home')</h2>
          <h1>${err.msg.replaceAll('\n','<br>')}</h1></p>`
          );
        });
    }
    catch(err){
      res.status(400);
      console.log('err:', err)
      res.send({error: {msg: `Servidor indisponível. Contacte o Administrador do sistema.\n\n<p>fl:${fl}, err:${pvNERR}</p>`}});
    }
  });
  
  // <editor-fold defaultstate="collapsed" desc="... Login/Logout"> //GEN-BEGIN:Login/Logout
  router.get('/login', async (req, res, next)   => {
    const pvNERR=113000;
    try       {
      if (req.session && req.session.user) await admin.logout(req.session.user);
      res.render('admin/login-view', {error: null});
    }
    catch(err){
      res.status(400);
      console.log('err:', err)
      res.send({error: {msg: `Servidor indisponível. Contacte o Administrador do sistema.\n\n<p>fl:${fl}, err:${pvNERR}</p>`}});
    }
  });
  
  router.post('/login', (req, res, next)        => {
    let pvSTR='router.post(/login)', pvNERR=114000;
    // console.log(`fl:${fl}::${pvSTR}; pvSTR:${pvSTR}`)
    try       {
      // const parseIp = (req) => req.headers['x-forwarded-for']?.split(',').shift() || req.socket?.remoteAddress
      let rendERR = (error) => { res.render('admin/login-view', {view:'',error}); };
  
      admin
        .login(req)
        .then(async user => {
          // console.log(`fl:${fl}::${pvSTR}; pvSTR:${pvSTR}, user:${JSON.stringify(user)}`)
          // req.session.user.ip = parseIp(req);
          await admin
            .startSession(req)
            .then( ()  => {
              // console.log(`fl:${fl}::/login; pvSTR:${pvSTR}, sessão inicializada para: ${req.session.user.nom_usu}`)
              res.redirect('/admin')
            })
            .catch(err => {
              console.log(`fl: ${fl}::${pvSTR}, err:`, err)
              logg.error(`=====${pvSTR}=====\n{time:${new Date().getTime()},fl:${fl} ${pvNERR}, nerr:${err.code},serr:${err.msg}`);
              rendERR(err);
            });
        })
        .catch(err => { rendERR(err); });
    }
    catch(err){
      res.status(400);
      console.log('err:', err)
      res.send({error: {msg: `Servidor indisponível. Contacte o Administrador do sistema.\n\n<p>fl:${fl}, err:${pvNERR}</p>`}});
    }
  });
  
  router.get('/Sair', (req, res, next)          => {
    res.redirect('/admin/logout');
  });
  
  router.get('/logout', async (req, res, next)  => {
    const pvNERR=114000;
    let nERR = pvNERR+4000, objErr, pvSTR='/logout';
    try       {
      await admin
        .logout(req.session.user)
        .catch( err => {
          let objErr = vtCONST.getErrMsg(fl, pvSTR, nERR + 91, err)
          console.log(`logout.ERROR:`, objErr)
        })
      /** utilizar para registrar a sessão do usuário */
      io.emit('info_Disconnect', req.session.user);
      delete req.session.user;
      res.redirect('/admin/login');
    }
    catch(err){
      res.status(400);
      console.log('err:', err)
      res.send({error: {msg: `Servidor indisponível. Contacte o Administrador do sistema.\n\n<p>fl:${fl}, err:${pvNERR}</p>`}});
    }
  });
  // </editor-fold>//GEN-END:Login/Logout
  
  // <editor-fold defaultstate="collapsed" desc="... otimiza"> //GEN-BEGIN:otimiza
  router.get('/otimiza', async (req, res, next) => {
    const pvNERR=117500;
    try       {
      res.render('admin/index', {
        url         : req.url,
        user        : req.session.user,
        view        : {
          links : [
            {caption:"Home", href:'/admin', active: false},
            {caption:"Projetos Otimização", href:'/admin/otimiza', active: true}
          ],
          incs:[
            {
              ejs          : 'card_TableData',
              tableTitle   : 'Projetos de Otimização',
              //subTitle     : 'subTitle',
              js          : ['/js/globalvars.js','/js/_tdOtimiza.js'],
            },
          ]
        },
      })
    }
    catch(err){
      res.status(400);
      console.log('err:', err)
      res.send({error: {msg: `Servidor indisponível. Contacte o Administrador do sistema.\n\n<p>fl:${fl}, err:${pvNERR}</p>`}});
    }
  });
  // </editor-fold>//GEN-END:otimiza
  
  // <editor-fold defaultstate="collapsed" desc="... pcp"> //GEN-BEGIN:pcp
  router.get('/pcp', async (req, res, next) => {
    const pvNERR=117500;
    try       {
      res.render('admin/index', {
        url         : req.url,
        user        : req.session.user,
        view        : {
          links : [
            {caption:"Produção", href:'/admin', active: false},
            {caption:"PCP", href:'/admin/pcp', active: true}
          ],
          incs:[
            {
              ejs          : 'card_TableData',
              tableTitle   : 'Projetos PCP v2',
              subTitle     : '',
              js          : ['/js/globalvars.js','/js/_tdPcp.js'],
              /*objGraph    : {
               type: 'pie',
               grTitle: 'Gráfico Aproveitamento',
               filterColumn: 4 // % Aproveit.
               },*/
            },
          ]
        },
      })
    }
    catch(err){
      res.status(400);
      console.log('err:', err)
      res.send({error: {msg: `Servidor indisponível. Contacte o Administrador do sistema.\n\n<p>fl:${fl}, err:${pvNERR}</p>`}});
    }
  });
  // </editor-fold>//GEN-END:pcp
  
  // <editor-fold defaultstate="collapsed" desc="... Transportador"> //GEN-BEGIN:Transportador
  router.get('/transportador', (req, res, next) => {
    const pvNERR=119000;
    try       {
      res.render('admin/index', {
        url         : req.url,
        user        : req.session.user,
        view        : {
          links : [
            {caption:"Cadastros", href:'/admin', active: false},
            {caption:"Transportador", href:'/admin/transportador', active: true}
          ],
          incs  : [
            {
              ejs         : "card_TableData",
              js          : ['/js/globalvars.js','/js/_tdTransportador.js'],
              tableTitle  : "Transportador",
            },
          ],
        },
      })
    }
    catch(err){
      res.status(400);
      console.log('err:', err)
      res.send({error: {msg: `Servidor indisponível. Contacte o Administrador do sistema.\n\n<p>fl:${fl}, err:${pvNERR}</p>`}});
    }
  });
  // </editor-fold>//GEN-END:Transportador
  
  // <editor-fold defaultstate="collapsed" desc="... Usuário"> //GEN-BEGIN:Usuário
  router.get('/usuario', (req, res, next)       => {
    const pvNERR=119000;
    try       {
      res.render('admin/index', {
        url         : req.url,
        user        : req.session.user,
        view        : {
          links : [
            {caption:"Cadastros", href:'/admin', active: false},
            {caption:"Configurações", href:'/admin', active: false},
            {caption:"Usuários", href:'/admin/usuario', active: true}
          ],
          incs  : [
            {
              ejs         : "card_TableData",
              js          : ['/js/globalvars.js','/js/_tdUsuario.js'],
              tableTitle  : "Usuários",
            },
          ],
        },
      })
    }
    catch(err){
      res.status(400);
      console.log('err:', err)
      res.send({error: {msg: `Servidor indisponível. Contacte o Administrador do sistema.\n\n<p>fl:${fl}, err:${pvNERR}</p>`}});
    }
  });
  // </editor-fold>//GEN-END:Usuário
  
  // Endpoint para limpar o cache da aplicação
  router.get('/clearCache', (req, res) => {
    const NodeCache = require('node-cache');
    const myCache = new NodeCache();
    
    console.log('Limpar Cache do servidor||!');
    myCache.flushAll(); // Limpa todo o cache
    console.log('Cache do servidor limpo com sucesso!');
    res.send('Cache do servidor limpo com sucesso!');
  });
  
  return router;
  
};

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
