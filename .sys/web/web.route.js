module.exports = (io) => {
  
  let router = require('express').Router();
  let oCTL = require('./web.controller.js')(io);
  let fl = __filename.toString().split("\\").slice(- 3).join("\\");
  
  router.get('/', (req, res, next) => {
    console.log(`fl: ${fl}    router.get('/')...`)
    //res.redirect('/admin/login');
    oCTL
      .webhome(req, res, next)
  });
  
  return router;
  
};
