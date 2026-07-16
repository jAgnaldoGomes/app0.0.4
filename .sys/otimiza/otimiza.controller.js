module.exports = (io) => {
  'use strict';
  const oMD = require('./otimiza.model.js')(io);
  const vtCONST = require('../logger/errMessage.js');
  
  const logg = require('../logger/logger.js');
  const fl = __filename.toString().split("\\").slice(-3).join("\\"),
    pvNERR = 1070000, ioName = 'Pcp';
  
  return {
    prj     :{
      create : async function(req, res){
        let objErr, nERR=pvNERR + 10000, pvSTR='create',
          oMsg = {usr: req.session.user.nom_usu},
          obj  = ({
            dsc_prj,per_aprov,DT_INI_CALC,
            HR_INI_CALC,TEMPO_CALC,STATUS,PCS_SEL,
            PCS_POS,PEDIDOS,BOR_PC_L,BOR_PC_H,
            PermitirRepNP,ArqPRJ_CC
          } = req.body)
        ;
        try       {
          // logg.info(`${fl}::${pvSTR}; obj: ${JSON.stringify(obj)}`);
          oMD.prj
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
          isMsAccess = (req.query?.isMsAccess ?? (req.body?.isMsAccess ?? (req.params.isMsAccess ?? false))),
          id         = (req.query?.id         ?? (req.body?.id         ?? (req.json?.id          ?? null))),
          allCols    = (req.query?.ALL_COLS   ?? (req.body?.ALL_COLS   ?? null));
        try{
          // console.log(`${fl}::${pvSTR}:id: ${id}; body: ${JSON.stringify(req.body)}`);
          oMD.prj
            .read(id, allCols, isMsAccess)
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
          oMsg = {usr: req.session.user.nom_usu},
          obj  = ({
            dsc_prj,per_aprov,DT_INI_CALC,
            HR_INI_CALC,TEMPO_CALC,STATUS,PCS_SEL,
            PCS_POS,PEDIDOS,BOR_PC_L,BOR_PC_H,
            PermitirRepNP,ArqPRJ_CC
          } = req.body)
        ;
        try       {
          // console.log(`${fl}::${pvSTR}:id: ${id}; obj: ${JSON.stringify(obj)}; body: ${JSON.stringify(req.body)}`);
          oMD.prj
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
          obj  = ({
            dsc_prj,per_aprov,DT_INI_CALC,
            HR_INI_CALC,TEMPO_CALC,STATUS,PCS_SEL,
            PCS_POS,PEDIDOS,BOR_PC_L,BOR_PC_H,
            PermitirRepNP,ArqPRJ_CC
          } = req.body)
        ;
        try       {
          // console.log(`${fl}::${pvSTR}:id: ${id}; obj: ${JSON.stringify(obj)}; body: ${JSON.stringify(req.body)}`)
          oMD.prj
            .delete( id, fDel )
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
    },
    prj_itn :{
      /**
       * TODO: Falta acertos finais
       * @param req
       * @param res
       * @returns {Promise<void>}
       */
      create : async function(req, res){
        let objErr, nERR=pvNERR + 10000, pvSTR='create',
          oMsg = {usr: req.session.user.nom_usu},
          obj  = ({
            dsc_prj,per_aprov,DT_INI_CALC,
            HR_INI_CALC,TEMPO_CALC,STATUS,PCS_SEL,
            PCS_POS,PEDIDOS,BOR_PC_L,BOR_PC_H,
            PermitirRepNP,ArqPRJ_CC
          } = req.body)
        ;
        try       {
          // logg.info(`${fl}::${pvSTR}; obj: ${JSON.stringify(obj)}`);
          oMD.prj_itn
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
      /**
       * Acertando para funcionamento
       * @param req
       * @param res
       * @returns {Promise<void>}
       */
      read   : async function(req, res){
        let objErr, nERR=pvNERR+2000, pvSTR='read',
          isMsAccess = (req.query?.isMsAccess ?? (req.body?.isMsAccess ?? (req.params.isMsAccess ?? false))),
          id         = (req.query?.id         ?? (req.body?.id         ?? (req.json?.id          ?? null))),
          pID        = (req.query?.pID        ?? (req.body?.pID        ?? (req.json?.pID         ?? null))),
          allCols    = (req.query?.ALL_COLS   ?? (req.body?.ALL_COLS   ?? null));
        try{
          console.log(`${fl}::${pvSTR}; id: ${id}; pID: ${pID}; body: ${JSON.stringify(req.body)}`);
          oMD.prj_itn
            .read(id, pID, allCols, isMsAccess)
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
      /**
       * TODO: Falta acertos finais
       * @param req
       * @param res
       * @returns {Promise<void>}
       */
      update : async function(req, res){
        let objErr, nERR=pvNERR+3000, pvSTR='update',
          id   = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null))),
          fUpd = (req.query?.forceUPD??false),
          oMsg = {usr: req.session.user.nom_usu},
          obj  = ({
            dsc_prj,per_aprov,DT_INI_CALC,
            HR_INI_CALC,TEMPO_CALC,STATUS,PCS_SEL,
            PCS_POS,PEDIDOS,BOR_PC_L,BOR_PC_H,
            PermitirRepNP,ArqPRJ_CC
          } = req.body)
        ;
        try       {
          // console.log(`${fl}::${pvSTR}:id: ${id}; obj: ${JSON.stringify(obj)}; body: ${JSON.stringify(req.body)}`);
          oMD.prj_itn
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
      /**
       * TODO: Falta aceretos finais
       * @param req
       * @param res
       * @returns {Promise<void>}
       */
      delete : async function(req, res){
        let objErr, nERR = pvNERR+4000, pvSTR='delete',
          id   = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null))),
          fDel = (req.query?.forceDEL??false),
          oMsg = {usr: req.session.user.nom_usu},
          obj  = ({
            dsc_prj,per_aprov,DT_INI_CALC,
            HR_INI_CALC,TEMPO_CALC,STATUS,PCS_SEL,
            PCS_POS,PEDIDOS,BOR_PC_L,BOR_PC_H,
            PermitirRepNP,ArqPRJ_CC
          } = req.body)
        ;
        try       {
          // console.log(`${fl}::${pvSTR}:id: ${id}; obj: ${JSON.stringify(obj)}; body: ${JSON.stringify(req.body)}`)
          oMD.prj_itn
            .delete( id, fDel )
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
  
}
