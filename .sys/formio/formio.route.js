module.exports = (io) => {
  
  let admin = require('../admin/admin.model.js')(io);
  
  let express = require('express');
  let router = express.Router();
  
  let fl = __filename.toString().split("\\").slice(-3).join("\\");
  const logg = require('../logger/logger.js');
  
  router.use( async (req, res, next)            => {
    const pvNERR=110000,pvSTR='/admin/';
    try       {
      if(['/login'].indexOf(req.url) === - 1 && (req.session && !req.session.user)){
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
    const pvSTR='/formio', pvNERR=9999000;
    try       {
      await admin
        .isSessionActive(req)
        .then(
          (flx) => {
            if (!flx) {
              console.log(`fl: ${fl}::${pvSTR} redirecionando para admin/login_ejs`)
              res.redirect('/admin/login'); return;
            }
            console.log(`fl: ${fl}::${pvSTR} chamando admin/formio_ejs`)
            try       {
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
  
  router.get('/agenda', async (req, res, next)        => {
    const pvSTR='/agenda', pvNERR=9999000;
    try       {
      await admin
        .isSessionActive(req)
        .then(
          (flx) => {
            if (!flx) {
              console.log(`fl: ${fl}::${pvSTR} redirecionando para admin/login_ejs`)
              res.redirect('/admin/login'); return;
            }
            console.log(`fl: ${fl}::${pvSTR} chamando agenda/indexAgenda.ejs`)
            try       {
              res.render('agenda/indexAgenda.ejs', {
                url : req.url,
                user: req.session.user,
                view        : {
                  links : [
                    {caption:"Home", href:'/admin', active: false},
                    {caption:"QQCoisa", href:'/formio/XxX', active: true},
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
