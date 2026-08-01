module.exports = function(io, redisClient) { // 💡 Ajustado aqui para receber ambos
  
  let admin     = require('./admin.model.js')(io);
  
  let express   = require('express');
  let router    = express.Router();
  
  let fl        = __filename.toString().split("\\").slice(-3).join("\\");
  const vtCONST = require("../logger/errMessage");
  const logg    = require('../logger/logger.js');
  
  router.use( async (req, res, next)            => {
    const pvNERR=110000, pvSTR='/admin/';
    try       {
      // 1. Se NÃO está na página de login e NÃO tem sessão ativa, joga para o Login
      if(['/login'].indexOf(req.url) === - 1 && (req.session && !req.session.user)){
        console.log(`redirecionando para /admin/login...`)
        return res.redirect('/admin/login');
      }
      // 2. Se o usuário acessou o endereço de sair, apenas deixa o fluxo seguir ("next")
      // A rota router.get('/logout') logo abaixo vai tratar toda a limpeza de forma isolada!
      else if(['/logout'].indexOf(req.url) > - 1){
        return next();
      }
    
      // 3. Usuário autenticado acessando qualquer outra página interna
      else{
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
      let rendERR = (error) => { res.render('admin/login-view', {view:'',error}); };
  
      admin
        .login(req)
        .then(async user => {
          // console.log(`fl:${fl}::${pvSTR}; pvSTR:${pvSTR}, User:${JSON.stringify(user)}, acessou o sistema.`)
  
          /** verifica uma possível sessão anterior... */
          await admin
            .startSession(req)
            .then( async () => {
              // console.log(`\n================\nfl:${fl}::/login; pvSTR:${pvSTR}, sessão inicializada para: ${req.session.user.nom_usu}\n================\n`)
              res.redirect('/admin')
            })
            .catch( err     => {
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
    
      // 🔌 CORTE SEGURO: Se o usuário possuir sockets ativos, derruba todos eles aqui
      if (req.session && req.session.user) {
        const userRoom = `sktRoom_USER_${req.session.user.cod_usu}`;
        const activeSockets = await io.in(userRoom).fetchSockets();
      
        activeSockets.forEach((skt) => {
          skt.disconnect(true); // Dispara o 'disconnect' no app.js, limpando o Redis instantaneamente!
        });
        
      }
    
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
  
  // Endpoint para auditoria de usuários conectados/salas abertas...
  // Rota para visualizar usuários online e suas respectivas salas no Redis
  router.get('/painel-sockets', async (req, res) => {
    try {
      // 1. Busca todas as chaves de usuários online (Usando o padrão definido no app.js)
      const keys = await redisClient.keys('online:user:*');
      
      // Filtra para pegar apenas os dados do usuário, ignorando os sufixos de salas (:rooms)
      const userKeys = keys.filter(k => !k.endsWith(':rooms'));
      
      const listaUsuariosOnline = [];
      
      // 2. Varre cada usuário encontrado para montar o relatório detalhado
      for (const key of userKeys) {
        const userData = await redisClient.hgetall(key);
        
        // Busca a lista única de salas (Set) armazenada para este usuário específico
        const userRooms = await redisClient.smembers(`${key}:rooms`);
        
        listaUsuariosOnline.push({
          id: userData.cod_usu,
          nome: userData.nom_usu,
          ip: userData.ip,
          socketId: userData.socket_id,
          conectadoEm: new Date(userData.connected_at).toLocaleString('pt-BR'),
          salas: userRooms
        });
      }
  
      // 3. Renderiza uma tela HTML simples, limpa e responsiva para o desenvolvedor
      res.send(`
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
          <meta charset="UTF-8">
          <title>Painel Realtime - Usuários Online</title>
          <style>
              body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f6f9; color: #333; margin: 30px; }
              h1 { color: #2c3e50; border-bottom: 2px solid #34495e; padding-bottom: 10px; }
              .contador { background: #3498db; color: white; padding: 5px 12px; border-radius: 20px; font-size: 14px; font-weight: bold; }
              .card { background: white; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); padding: 20px; margin-bottom: 20px; border-left: 5px solid #2ecc71; }
              .meta-info { display: flex; gap: 20px; color: #7f8c8d; font-size: 13px; margin: 5px 0 15px 0; }
              .badge-sala { display: inline-block; background: #e1f5fe; color: #0288d1; padding: 4px 10px; border-radius: 4px; font-size: 12px; font-family: monospace; font-weight: bold; margin: 3px; border: 1px solid #b3e5fc; }
              .cod { font-weight: normal; color: #95a5a6; }
          </style>
      </head>
      <body>
          <h1>🔌 Monitor de Conexões Sockets <span class="contador">${listaUsuariosOnline.length} Online</span></h1>
          
          ${listaUsuariosOnline.length === 0 ? '<p style="color: #95a5a6; font-style: italic;">Nenhum usuário conectado via socket no momento.</p>' : ''}

          ${listaUsuariosOnline.map(user => `
              <div class="card">
                  <h3>👤 ${user.nome} <span class="cod">(Cód: ${user.id})</span></h3>
                  <div class="meta-info">
                      <span><strong>🌐 IP:</strong> ${user.ip}</span>
                      <span><strong>🔑 Socket ID:</strong> ${user.socketId}</span>
                      <span><strong>⏱️ Conexão:</strong> ${user.conectadoEm}</span>
                  </div>
                  <div>
                      <strong>🚪 Salas Vinculadas (${user.salas.length}):</strong><br/>
                      <div style="margin-top: 8px;">
                          ${user.salas.map(sala => `<span class="badge-sala">${sala}</span>`).join('')}
                      </div>
                  </div>
              </div>
          `).join('')}
          
          <script>
              // Atualiza a tela a cada 5 segundos para ver as conexões mudando em tempo real
              setTimeout(() => { window.location.reload(); }, 5000);
          </script>
      </body>
      </html>
    `);
  
    } catch (error) {
      console.error("Erro no painel de sockets:", error);
      res.status(500).send("Erro interno ao ler dados do Redis.");
    }
  });
  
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
  '<head><meta charset="utf-8"><title> '+windowTitle+' </title>' +
  '</head>' +
  '<body style="display: grid;"><br>' +
  '<div style="border-radius: 10px;  background-color: red; display: grid;text-align: center;">' +
  '<br>' + msgError +
  '</div></body>'
  );
}
