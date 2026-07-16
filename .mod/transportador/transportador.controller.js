module.exports = (io) => {
  
  'use strict';
  const oMD = require('./transportador.model.js')(io);
  const vtCONST = require('../../.sys/logger/errMessage.js');
  
  const logg = require('../../.sys/logger/logger.js');
  const fl = __filename.toString().split("\\").slice(-3).join("\\"),
    pvNERR = 1110000, ioName = 'Transportador';
  
  return {
    create : async function(req, res)     {
      let objErr, nERR=pvNERR + 10000, pvSTR='create',
        oMsg = {usr: req.session.user.nom_usu},
        obj  = {
          idt_tipo_pessoa      : req.body.idt_tipo_pessoa,
          nom_transportador    : req.body.nom_transportador,
          end_transportador    : req.body.end_transportador,
          cgc_cpf_transportador: req.body.cgc_cpf_transportador,
          ie_ci_transportador  : req.body.ie_ci_transportador,
          tel_1_transportador  : req.body.tel_1_transportador,
          cod_cidade           : req.body.cod_cidade,
      };
      try       {
        // logg.info(`${fl}::${pvSTR}; obj: ${JSON.stringify(obj)}`)
        oMD
          .create(obj)
          .then(data => {
            obj.cod_transportador=data.insertId;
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
              logg.warn( `${fl}${pvSTR}.${pvNERR+19}`, objErr )
              res.status(200).send(objErr);
            }
          })
          .catch(err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+20, err, req)
            io.emit(`info_${ioName}_ADD_KO`, objErr )
            logg.error( `${fl}${pvSTR}.${nERR+29}`, objErr )
            res.status(200).send(objErr);
          });
      }
      catch(err){
        objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+90, err, req)
        io.emit(`info_${ioName}_ADD_KO`, objErr )
        logg.error( `${fl}${pvSTR}.${nERR+99}`, objErr )
        res.status(200).send(objErr);
      }
    },
  
    read: async function(req, res)        {
      let nERR=pvNERR+2000, objErr, pvSTR='read',
        id      = (req.query?.id       ?? (req.body?.id       ?? (req.json?.id ?? null))),
        allCols = (req.query?.ALL_COLS ?? (req.body?.ALL_COLS ?? null));
      try       {
        oMD
          .read(id, allCols)
          .then(data => {
            // console.log(`fl: ${fl}.${pvSTR}, data:`, data)
            if (data) {
              data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
              // console.log(`fl: ${fl}.${pvSTR}, data:`, data)
              res.json( data );
            }
            else      {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
              logg.warn( `${fl}${pvSTR}.${nERR+19}`, objErr )
              res.status(200).send(objErr);
            }
          })
          .catch(err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+20, err, req)
            logg.error( `${fl}${pvSTR}.${nERR+29}`, objErr )
            res.status(200).send(objErr);
          });
      }
      catch(err){
        objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+90, err, req)
        logg.error( `${fl}${pvSTR}.${nERR+99}`, objErr )
        res.status(200).send(objErr);
      }
    },
  
    update : async function(req, res)     {
      let nERR=pvNERR+4000, objErr, pvSTR='update',
        id   = (req.query?.id       ?? (req.body?.id ?? (req.json?.id ?? null))),
        fUpd = (req.query?.forceUPD ?? false),
        fDel = (req.query?.forceDEL ?? false),
        oMsg = {usr: req.session.user.nom_usu},
        obj  = {
          idt_tipo_pessoa      : req.body.idt_tipo_pessoa,
          nom_transportador    : req.body.nom_transportador,
          end_transportador    : req.body.end_transportador,
          cgc_cpf_transportador: req.body.cgc_cpf_transportador,
          ie_ci_transportador  : req.body.ie_ci_transportador,
          tel_1_transportador  : req.body.tel_1_transportador,
          cod_cidade           : req.body.cod_cidade,
        };
      try       {
        // logg.info(`${fl}::${pvSTR}:id: ${id}; obj: ${JSON.stringify(obj)}`)
        oMD
          .update(obj, id, fUpd, fDel)
          .then(data => {
            obj.cod_transportador = id;
            oMsg.obj       = obj;
            data.cod_usu   = req.session.user.cod_usu;
            if(data.affectedRows === 1||(fUpd)){
              data.obj       = obj
              io.emit(`info_${ioName}_UPD_OK`, oMsg)
              res.status(200).send(data)
            }
            else                       {
              // console.log(`fl: ${fl}.${pvSTR} data 10.0:`, data)
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
              io.emit(`info_${ioName}_UPD_KO`, objErr)
              logg.warn( `${fl}${pvSTR}.${nERR+19}`, objErr )
              res.status(200).send(objErr);
            }
          })
          .catch(err => {
            // console.log(`fl: ${fl}.${pvSTR} data 20.0:`, err)
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+20, err, req)
            io.emit(`info_${ioName}_UPD_KO`, objErr )
            logg.error( `${fl}${pvSTR}.${nERR+29}`, objErr )
            res.status(200).send(objErr);
          });
      }
      catch(err){
        // console.log(`fl: ${fl}.${pvSTR} data 90.0:`, err)
        objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+90, err, req)
        io.emit(`info_${ioName}_UPD_KO`, objErr )
        logg.error( `${fl}${pvSTR}.${nERR+99}`, objErr )
        res.status(200).send(objErr);
      }
    },

    delete : async function(req, res)     {
      let nERR = pvNERR+5000, objErr, pvSTR='delete',
        id   = (req.query?.id       ?? (req.body?.id ?? (req.json?.id ?? null))),
        fUpd = (req.query?.forceUPD ?? false),
        fDel = (req.query?.forceDEL ?? false),
        oMsg = {usr: req.session.user.nom_usu},
        obj  = {
          cod_transportador    : null,
          nom_transportador    : req.body.nom_transportador,
          end_transportador    : req.body.end_transportador,
          idt_tipo_pessoa      : req.body.idt_tipo_pessoa,
          cgc_cpf_transportador: req.body.cgc_cpf_transportador,
          ie_ci_transportador  : req.body.ie_ci_transportador,
          tel_1_transportador  : req.body.tel_1_transportador,
          cod_cidade           : req.body.cod_cidade,
        };
      try       {
        console.log(`${fl}::${pvSTR}:id: ${id}; obj: ${JSON.stringify(obj)}; body: ${JSON.stringify(req.body)}`)
        oMD
          .delete( id, fUpd, fDel )
          .then(data => {
            // if((!!(data.affectedRows??null))||(!!(data.insertId??null))){
            //   let iVal = parseInt('' + data.affectedRows);data.affectedRows = iVal;iVal = parseInt('' + data.insertId);data.insertId = iVal;
            // }
            obj.cod_transportador= id;// = Object.assign({},{cod_transportador: id}, obj)
            oMsg.obj       = obj;
            data.cod_usu   = req.session.user.cod_usu;
            if(data.affectedRows === 1){
              data.obj       = obj
              io.emit(`info_${ioName}_DEL_OK`, oMsg)
              res.status(200).send(data);
            }
            else                       {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
              io.emit(`info_${ioName}_DEL_KO`, objErr)
              logg.warn( `${fl}${pvSTR}.${nERR+19}`, objErr )
              res.status(200).send(objErr);
            }
          })
          .catch(err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+20, err, req)
            io.emit(`info_${ioName}_DEL_KO`, objErr )
            logg.error( `${fl}${pvSTR}.${nERR+29}`, objErr )
            res.status(200).send(objErr);
          });
      }
      catch(err){
        objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+90, err, req)
        io.emit(`info_${ioName}_DEL_KO`, objErr )
        logg.error( `${fl}${pvSTR}.${nERR+99}`, objErr )
        res.status(200).send(objErr);
      }
    },
  }
  
}
