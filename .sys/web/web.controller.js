module.exports = (io) => {
  const oMD = require('./web.model.js')(io);
  const logg = require('../logger/logger.js');
  const vtCONST = require("../logger/errMessage");
  let
    objErr = null, nERR= 13300000,
    fl = __filename.toString().split("\\").slice(- 3).join("\\");
  
  return {
    
    webhome(req, res, next){
      oMD
        .webhome(req)
        .then( oUser =>{
          res.render('web/index.ejs', Object.assign({}, {
            title       : 'Alterar Título! web.controller.js::webhome(/)',
            oUser,
          }));
        })
        .catch(err => {
          let objErr = vtCONST.getErrMsg(fl, 'Start app.', 99999000, err)
          console.log(`fl: ${fl}, err:`,objErr)
        });
    }
  }
  
}


