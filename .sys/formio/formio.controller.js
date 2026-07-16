module.exports = (io) => {
  'use strict';
  const api_MD = require('./formio.model.js')(io);
  const vtCONST = require("../logger/errMessage");
  const logg = require('../logger/logger.js');
  
  const flUP = require('../../.sys/util/util.js');
  const path = require('path');
  let nERR = 13300000, fl = __filename.toString().split("\\").slice(- 3).join("\\");
  
  return {
  
    // <editor-fold defaultstate="collapsed" desc="... FormIO"> //GEN-BEGIN:FormIO
    FormioObjs(req, res, next){
      let pvSTR='FormioObjs',pvNERR=nERR+15000,objErr,
        id = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null)));
      api_MD
        .FormioObjs(id)
        .then(data => {
          if ((!!(data.affectedRows??0))||(!!(data.insertId??0))) {
            let iVal = parseInt(''+data.affectedRows); data.affectedRows = iVal; iVal = parseInt(''+data.insertId); data.insertId = iVal;
          }
          if (data) {
            // console.log(`fl: ${fl}::${pvSTR}:`,data)
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+899}`, objErr )
            res.status(200).send(objErr);
          }
        })
        .catch(err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+999}`, objErr )
          res.status(200).send(objErr);
        })
    },
    FormioSCHEMA_GET(req, res, next){
      let pvSTR='FormioSCHEMA_GET',pvNERR=nERR+16000,objErr,
        id = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null)));
      api_MD
        .FormioSCHEMA_GET(req)
        .then( data => {
          if ((!!(data.affectedRows??0))||(!!(data.insertId??0))) {
            let iVal = parseInt(''+data.affectedRows); data.affectedRows = iVal; iVal = parseInt(''+data.insertId); data.insertId = iVal;
          }
          if (data) {
            /**
             * RESPEITAR ESTA FORMATAÇÃO ...
             * success é verificado em ajasPromise para liberar o resultado adequadamente
             */
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            data = {
              success:true,
              "id": (!data[0]?'':data[0].id),
              "name": (!data[0]?'':data[0].name),
              "title": (!data[0]?'':data[0].purpose),
              "sSCHEMA": JSON.parse((!data[0] ? `{"display":"form","components":[]}` : data[0].sSCHEMA))
            }
            // console.log(`fl: ${fl}::${pvSTR}:`, data)
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+899}`, objErr )
            res.status(200).send(objErr);
          }
        })
        .catch(err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+999}`, objErr )
          res.status(200).send(objErr);
        })
    },
    FormioSCHEMA_SET(req, res, next){
      let pvSTR='FormioSCHEMA_SET',pvNERR=nERR+17000,objErr;
      api_MD
        .FormioSCHEMA_SET(req)
        .then( data => {
          if (data) {
            if ((!!(data.affectedRows??0))||(!!(data.insertId??0))) {
              let iVal = parseInt(''+data.affectedRows); data.affectedRows = iVal; iVal = parseInt(''+data.insertId); data.insertId = iVal;
            }
            // console.log(`fl: ${fl}::${pvSTR}:`,data)
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            io.emit((
              (data.insertId)
              ?`info_FormIO_ADD_${(data.affectedRows!==0)?'OK':'KO'}`
              :`info_FormIO_UPD_${(data.affectedRows!==0)?'OK':'KO'}`
            ), data)
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+899}`, objErr )
            res.status(200).send(objErr);
          }
        })
        .catch(err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+999}`, objErr )
          res.status(200).send(objErr);
        })
    },
    // </editor-fold>//GEN-END:FormIO
  
  }
  
}


