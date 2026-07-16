module.exports = (io) => {
  
  const logg = require('../logger/logger.js');
  const vtCONST = require("../logger/errMessage");
  let fl = __filename.toString().split("\\").slice(-3).join("\\");
  
  return {
    
    webhome(req){
      let pvNERR=110000, pvSTR='webhome', objErr;
      return new Promise((s, f) => {
        try       {
          let oUser={}
          if (!req || !req.session || !req.session.user ){
            oUser= {
              cod_usu: -1,
              nom_usu: 'Usuário não autenticado',
              email_usu: 'guest@mail.com',
              msg_usu: 'Você não tem permissão para alterar nenhuma informação no sistema.',
              avatar: './admin/dist/img/avanone.png',
              dt: new Date().toLocaleString().replace(',',''),
              sessID: -1
            };
          }
          s(oUser);
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+90, err)
          logg.error( `pvSTR_${pvSTR}.${pvNERR+99}`, vtCONST.getErrMsg(fl, pvSTR, pvNERR+91, objErr, req) )
          f(objErr)
        }
      });
    },
  
  };
  
}
