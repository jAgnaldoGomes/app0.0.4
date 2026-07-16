module.exports = (io) => {
  'use strict';
  const oMD = require('./pcp.model.js')(io);
  const vtCONST = require('../../.sys/logger/errMessage.js');
  
  const logg = require('../../.sys/logger/logger.js');
  const fl = __filename.toString().split("\\").slice(-3).join("\\"),
    pvNERR = 1070000, ioName = 'Pcp';
  
  return {
    create : async function(req, res){
      let objErr, nERR=pvNERR + 10000, pvSTR='create',
        oMsg = {usr: req.session.user.nom_usu},
        obj = {
          dsc_prj      : req.body.dsc_prj,
          per_aprov    : req.body.per_aprov,
          DT_INI_CALC  : req.body.DT_INI_CALC,
          HR_INI_CALC  : req.body.HR_INI_CALC,
          TEMPO_CALC   : req.body.TEMPO_CALC,
          STATUS       : req.body.STATUS,
          PCS_SEL      : req.body.PCS_SEL,
          PCS_POS      : req.body.PCS_POS,
          PEDIDOS      : req.body.PEDIDOS,
          BOR_PC_L     : req.body.BOR_PC_L,
          BOR_PC_H     : req.body.BOR_PC_H,
          PermitirRepNP: req.body.PermitirRepNP,
          ArqPRJ_CC    : req.body.ArqPRJ_CC,
        };
      try       {
        // logg.info(`${fl}::${pvSTR}; obj: ${JSON.stringify(obj)}`);
        oMD
          .create(req, obj)
          .then(data => {
            obj            = Object.assign({},{cod_ped: data.insertId}, obj)
            oMsg.obj       = obj;
            data.cod_usu   = req.session.user.cod_usu;
            if(data.affectedRows===1){
              data.obj       = obj
              io.emit(`info_${ioName}_ADD_OK`, oMsg)
              res.status(200).send(data);
            }
            else                     {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+100, { errMessage:'Erro ao processar a solicitação!'}, req)
              io.emit(`info_${ioName}_ADD_KO`, objErr)
              logg.warn( `${fl}.${pvSTR}.${pvNERR+190}`, objErr )
              res.status(200).send(objErr);
            }
          })
          .catch(err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+200, err, req)
            io.emit(`info_${ioName}_ADD_KO`, objErr )
            logg.error( `${fl}.${pvSTR}.${nERR+290}`, objErr ) /** Este erro já foi logado na função de execução no BD */
            res.status(200).send(objErr);
          });
      }
      catch(err){
        objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+900, err, req)
        io.emit(`info_${ioName}_ADD_KO`, objErr )
        logg.error( `${fl}.${pvSTR}.${nERR+990}`, objErr )
        res.status(200).send(objErr);
      }
    },
  
    read   : async function(req, res){
      let objErr, nERR=pvNERR+2000, pvSTR='read',
        id      = (req.query?.id       ?? (req.body?.id       ?? (req.json?.id ?? null))),
        allCols = (req.query?.ALL_COLS ?? (req.body?.ALL_COLS ?? null));
      try{
        // console.log(`${fl}::${pvSTR}:id: ${id}; body: ${JSON.stringify(req.body)}`);
        oMD
          .read(id, allCols)
          .then(data => {
            if (data) {
              data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
              res.json( data );
            }
            else      {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+100, { errMessage:'Erro ao processar a solicitação!'}, req)
              logg.warn( `${fl}.${pvSTR}.${nERR+190}`, objErr )
              res.status(200).send(objErr);
            }
          })
          .catch(err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+200, err, req)
            logg.error( `${fl}.${pvSTR}.${nERR+290}`, objErr )
            res.status(200).send(objErr);
          });
      }
      catch(err){
        objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+900, err, req)
        logg.error( `${fl}.${pvSTR}.${nERR+990}`, objErr )
        res.status(200).send(objErr);
      }
    },
    
    update : async function(req, res){
      let objErr, nERR=pvNERR+3000, pvSTR='update',
        id   = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null))),
        fUpd = (req.query?.forceUPD??false),
        fDel = (req.query?.forceDEL??false),
        oMsg = {usr: req.session.user.nom_usu},
        obj  = {
          dsc_prj      : req.body.dsc_prj,
          per_aprov    : req.body.per_aprov,
          DT_INI_CALC  : req.body.DT_INI_CALC,
          HR_INI_CALC  : req.body.HR_INI_CALC,
          TEMPO_CALC   : req.body.TEMPO_CALC,
          STATUS       : req.body.STATUS,
          PCS_SEL      : req.body.PCS_SEL,
          PCS_POS      : req.body.PCS_POS,
          PEDIDOS      : req.body.PEDIDOS,
          BOR_PC_L     : req.body.BOR_PC_L,
          BOR_PC_H     : req.body.BOR_PC_H,
          PermitirRepNP: req.body.PermitirRepNP,
          ArqPRJ_CC    : req.body.ArqPRJ_CC,
        };
      try       {
        // console.log(`${fl}::${pvSTR}:id: ${id}; obj: ${JSON.stringify(obj)}; body: ${JSON.stringify(req.body)}`);
        oMD
          .update(obj, id, fUpd)
          .then(data => {
            obj            = Object.assign({},{cod_ped: id}, obj)
            oMsg.obj       = obj;
            data.cod_usu   = req.session.user.cod_usu;
            if(data.affectedRows === 1||(fUpd)){
              data.obj       = obj
              io.emit(`info_${ioName}_UPD_OK`, oMsg)
              res.status(200).send(data)
            }
            else                       {
              // console.log(`fl: ${fl}.${pvSTR} data 10.0:`, data)
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+100, { errMessage:'Erro ao processar a solicitação!'}, req)
              io.emit(`info_${ioName}_UPD_KO`, objErr)
              logg.warn( `${fl}.${pvSTR}.${nERR+190}`, objErr )
              res.status(200).send(objErr);
            }
          })
          .catch(async err => {
            // console.log(`fl: ${fl}.${pvSTR} data 20.0:`, err)
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+200, err, req)
            io.emit(`info_${ioName}_UPD_KO`, objErr )
            logg.error( `${fl}.${pvSTR}.${nERR+290}`, objErr ) /** Este erro já foi logado na função de execução no BD */
            res.status(200).send(objErr);
          });
      }
      catch(err){
        objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+900, err, req)
        io.emit(`info_${ioName}_UPD_KO`, objErr )
        logg.error( `${fl}.${pvSTR}.${nERR+990}`, objErr )
        res.status(200).send(objErr);
      }
    },

    delete : async function(req, res){
      let objErr, nERR = pvNERR+4000, pvSTR='delete',
        id   = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null))),
        fDel = (req.query?.forceDEL??false),
        oMsg = {usr: req.session.user.nom_usu},
        obj  = {
          dsc_prj      : req.body.dsc_prj,
          per_aprov    : req.body.per_aprov,
          DT_INI_CALC  : req.body.DT_INI_CALC,
          HR_INI_CALC  : req.body.HR_INI_CALC,
          TEMPO_CALC   : req.body.TEMPO_CALC,
          STATUS       : req.body.STATUS,
          PCS_SEL      : req.body.PCS_SEL,
          PCS_POS      : req.body.PCS_POS,
          PEDIDOS      : req.body.PEDIDOS,
          BOR_PC_L     : req.body.BOR_PC_L,
          BOR_PC_H     : req.body.BOR_PC_H,
          PermitirRepNP: req.body.PermitirRepNP,
          ArqPRJ_CC    : req.body.ArqPRJ_CC
        };
      try       {
        // console.log(`${fl}::${pvSTR}:id: ${id}; obj: ${JSON.stringify(obj)}; body: ${JSON.stringify(req.body)}`)
        oMD
          .delete( obj, id, fDel )
          .then(data => {
            obj            = Object.assign({},{cod_ped: id}, obj)
            oMsg.obj       = obj;
            data.cod_usu   = req.session.user.cod_usu;
            if(data.affectedRows === 1){
              data.obj       = obj
              io.emit(`info_${ioName}_DEL_OK`, oMsg)
              res.status(200).send(data);
            }
            else                       {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+100, { sqlMessage:"Não foi possível executar!<br><br>Verifique informações dependentes do registro selecionado."}, req)
              io.emit(`info_${ioName}_DEL_KO`, objErr)
              logg.warn( `${fl}.${pvSTR}.${nERR+190}`, objErr )
              res.status(200)//.send(objErr);
            }
          })
          .catch(err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+20, err, req)
            io.emit(`info_${ioName}_DEL_KO`, objErr)
            logg.error( `${fl}.${pvSTR}.${nERR+290}`, objErr )
            res.status(200).send(objErr);
          });
      }
      catch(err){
        objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+900, err, req)
        io.emit(`info_${ioName}_DEL_KO`, objErr )
        logg.error( `${fl}.${pvSTR}.${nERR+990}`, objErr )
        res.status(200).send(objErr);
      }
    },
  }
  
}
