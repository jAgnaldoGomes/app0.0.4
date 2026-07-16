module.exports = (io) => {
  'use strict';
  const oMD = require('./user.model.js')(io);
  const vtCONST = require("../../.sys/logger/errMessage.js");
  
  const fnUTIL = require('../../.sys/util/util.js');
  const path = require('path');
  
  const logg = require('../../.sys/logger/logger.js');
  const fl = __filename.toString().split("\\").slice(-3).join("\\"),
    pvNERR = 1120000, ioName = 'Usuario';
  
  return {
    create: async function(req, res){
      let objErr, nERR=pvNERR + 10000, pvSTR='create',
        oMsg = {usr: req.session.user.nom_usu},
        obj = {
          nom_usu     : req.body.nom_usu,
          sen_usu     : req.body.sen_usu,
          msg_usu     : req.body.msg_usu,
          idt_usrativo: !!req.body.idt_usrativo,
          email_usu   : req.body.email_usu,
          avatar      : req.body.avatar ?? 'dist/img/avanone.png',
        };
      try       {
        // logg.info(`${fl}::${pvSTR}; obj: ${JSON.stringify(obj)}`)
        oMD
          .create(obj)
          .then(data => {
            obj            = Object.assign({},{cod_usu: data.insertId}, obj)
            oMsg.obj       = obj;
            data.cod_usu   = req.session.user.cod_usu;
            if(data.affectedRows===1){
              data.obj       = obj
              io.emit(`info_${ioName}_ADD_OK`, oMsg)
              res.status(200).send(data);
            }
            else                     {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
              io.emit(`info_${ioName}_ADD_KO`, objErr)
              logg.warn( `pvSTR_${pvSTR}.${pvNERR+19}`, objErr )
              res.status(200).send(objErr);
            }
          })
          .catch(err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+20, err, req)
            io.emit(`info_${ioName}_ADD_KO`, objErr )
            logg.error( `pvSTR_${pvSTR}.${nERR+29}`, objErr )
            res.status(200).send(objErr);
          });
      }
      catch(err){
        objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+90, err, req)
        io.emit(`info_${ioName}_ADD_KO`, objErr )
        logg.error( `pvSTR_${pvSTR}.${nERR+99}`, objErr )
        res.status(200).send(objErr);
      }
    },

    read: async function(req, res){
      let nERR=pvNERR+2000, objErr, pvSTR='read',
        id      = (req.query?.id       ?? (req.body?.id       ?? (req.json?.id ?? null))),
        allCols = (req.query?.ALL_COLS ?? (req.body?.ALL_COLS ?? null));
      try       {
        oMD
          .read(id, allCols)
          .then(data => {
            if (data) {
              /**
               * RESPEITAR ESTA FORMATAÇÃO ...
               * success é verificado em ajaxPromise para liberar o resultado adequadamente
               */
              data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
              res.json( data );
            }
            else      {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
              logg.warn( `pvSTR_${pvSTR}.${nERR+19}`, objErr )
              res.status(200).send(objErr);
            }
          })
          .catch(err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+20, err, req)
            logg.error( `pvSTR_${pvSTR}.${nERR+29}`, objErr )
            res.status(200).send(objErr);
          });
      }
      catch(err){
        objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+90, err, req)
        logg.error( `pvSTR_${pvSTR}.${nERR+99}`, objErr )
        res.status(200).send(objErr);
      }
    },

    update : async function(req, res){
      let nERR=pvNERR+4000, objErr, pvSTR='update',
        id   = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null))),
        fUpd = (req.query?.forceUPD??false),
        oMsg = {usr: req.session.user.nom_usu},
        obj  = {
          //cod_usu     : req.body.cod_usu,
          nom_usu     : req.body.nom_usu,
          sen_usu     : req.body.sen_usu,
          msg_usu     : req.body.msg_usu,
          idt_usrativo: req.body.idt_usrativo,
          email_usu   : req.body.email_usu,
          avatar      : req.body.avatar ?? 'dist/img/avanone.png',
        };
      try       {
        if (req.body.nice_file_field??null){
          let pathFile = `${ path.join(__dirname, '../../public/admin/').replaceAll('\\','/')+ req.body.avatar.replace('./','')}`
          console.log(`Verificando [${ pathFile }]...`)
          if (! (await fnUTIL.fncFile(pathFile)) ){
            console.log('ENVIAR PARA O SERVIDOR!!!')
            await fnUTIL
              .uploadFile(req, '../../public/admin/' )
              .then( async obj =>{
                console.log('obj: ', obj)
              })
          }
          else{
            console.log('O: arquivo já está no SERVIDOR!!!')
          }
    
        } else console.log('NO nice_file_field')
        
        oMD
          .update(obj, id, fUpd)
          .then(data => {
            obj            = Object.assign({},{cod_usu: id}, obj)
            oMsg.obj       = obj;
            data.cod_usu   = req.session.user.cod_usu;
            if(data.affectedRows === 1||(fUpd)){
              data.obj       = obj
              console.log(`disparando Socket.IO info_${ioName}_UPD_OK`)
              io.emit(`info_${ioName}_UPD_OK`, oMsg)
              res.status(200).send(data)
            }
            else                       {
              // console.log(`fl: ${fl}.${pvSTR} data 10.0:`, data)
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
              io.emit(`info_${ioName}_UPD_KO`, objErr)
              logg.warn( `pvSTR_${pvSTR}.${nERR+19}`, objErr )
              res.status(200).send(objErr);
            }
          })
          .catch(err => {
            // console.log(`fl: ${fl}.${pvSTR} data 20.0:`, err)
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+20, err, req)
            io.emit(`info_${ioName}_UPD_KO`, objErr )
            logg.error( `pvSTR_${pvSTR}.${nERR+29}`, objErr )
            res.status(200).send(objErr);
          });
      }
      catch(err){
        // console.log(`fl: ${fl}.${pvSTR} data 90.0:`, err)
        objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+90, err, req)
        io.emit(`info_${ioName}_UPD_KO`, objErr )
        logg.error( `pvSTR_${pvSTR}.${nERR+99}`, objErr )
        res.status(200).send(objErr);
      }
    },
  
    updatePWD(req, res){
      let nERR = pvNERR+4500, objErr, pvSTR='delete',
        id   = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null))),
        fUpd = (req.query?.forceUPD??false),
        oMsg = {usr: req.session.user.nom_usu},
        obj  = {sen_usu: req.body.sen_usu ?? '', oldPASS: req.body.oldPASS ?? ''};
      try{
        oMD
          .updatePWD(obj, id, fUpd)
          .then(data => {
            obj            = Object.assign({},{cod_usu: id}, obj)
            oMsg.obj       = obj;
            data.cod_usu   = req.session.user.cod_usu;
            if(data.affectedRows === 1){
              data.obj       = obj
              io.emit(`info_${ioName}_UPD_OK`, data)
            }
            else                     {
              io.emit(`info_${ioName}_UPD_KO`, data)
            }
            res.status(200).send(data);
          })
          .catch(err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, err, req)
            io.emit(`info_${ioName}_UPD_KO`, objErr )
            logg.error( `pvSTR_${pvSTR}.${nERR+97}`, objErr )
            res.status(200).send(objErr);
          });
      }
      catch(err){
        objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+90, err)
        io.emit(`info_${ioName}_UPD_KO`, objErr )
        logg.error( `pvSTR_${pvSTR}.${nERR+99}`, objErr )
        res.status(200).send(objErr);
      }
    },
    
    // Exclui um registro pelo id
    delete : async function(req, res){
      let nERR = pvNERR+5000, objErr, pvSTR='delete',
        id   = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null))),
        fDel = (req.query?.forceDEL??false),
        oMsg = {usr: req.session.user.nom_usu},
        obj  = {
          nom_usu     : req.body.nom_usu ?? '',
          sen_usu     : req.body.sen_usu ?? '',
          msg_usu     : req.body.msg_usu ?? '',
          idt_usrativo: !!req.body.idt_usrativo,
          email_usu   : req.body.email_usu ?? '',
          avatar      : req.body.avatar ?? '/dist/img/avanone.png',
        };
      try       {
        oMD
          .delete( id, fDel )
          .then(data => {
            obj            = Object.assign({},{cod_usu: id}, obj)
            oMsg.obj       = obj;
            data.cod_usu   = req.session.user.cod_usu;
            if(data.affectedRows === 1){
              data.obj       = obj
              io.emit(`info_${ioName}_DEL_OK`, oMsg)
              res.status(200).send(data);
            }
            else{
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
              io.emit(`info_${ioName}_DEL_KO`, objErr)
              logg.warn( `pvSTR_${pvSTR}.${nERR+19}`, objErr )
              res.status(200).send(objErr);
            }
          })
          .catch(err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+20, err, req)
            io.emit(`info_${ioName}_DEL_KO`, objErr)
            logg.error( `pvSTR_${pvSTR}.${nERR+29}`, objErr )
            res.status(200).send(objErr);
          });
      }
      catch(err){
        objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+90, err, req)
        io.emit(`info_${ioName}_DEL_KO`, objErr)
        logg.error( `pvSTR_${pvSTR}.${nERR+99}`, objErr )
        res.status(200).send(objErr);
      }
    },
  }
  
}
