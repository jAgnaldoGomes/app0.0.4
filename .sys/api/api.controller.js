module.exports = (io) => {
  'use strict';
  const api_MD = require('./api.model.js')(io);
  const vtCONST = require("../logger/errMessage");
  const logg = require('../logger/logger.js');
  
  const path = require('path');
  let nERR = 13300000, fl = __filename.toString().split("\\").slice(- 3).join("\\");
  
  const tp_otmzType        = {"PACKER_MULTIBIN": 1, "PACKER_MAXRECT": 2, "CORTE_CERTO": 3}
  const tp_typeOtmz        = {1: "PACKER_MULTIBIN", 2: "PACKER_MAXRECT", 3: "CORTE_CERTO"}
  const { MaxRectsPacker } = require("maxrects-packer");
  
  return {
  
    // <editor-fold defaultstate="collapsed" desc="... uploadFiles"> //GEN-BEGIN:uploadFiles
    async uploadFiles(req, res, next){
      let pvSTR='uploadFiles', pvNERR = nERR + 8000, objErr=null;
    
      await require('../../.sys/util/util.js')
        .uploadFile(req, res)
    
    },
    // </editor-fold>//GEN-END:uploadFiles
  
    // <editor-fold defaultstate="collapsed" desc="... BarCode"> //GEN-BEGIN:BarCode
    api_barcode: {
      
      async updBC(req, res, next){
        let pvSTR='api_barcode.updBC',pvNERR=nERR+18000,objErr,
          bCod = (req.query?.bcCode ?? (req.body?.bcCode ?? (req.json?.bcCode ?? null))),
          oMsg = {usr: req.session.user.nom_usu},
          obj  = { CodEtiqueta: bCod };
        try       {
          api_MD
            .api_barcode
            .updBC(bCod)
            .then( data => {
              obj            = Object.assign({},{CodEtiqueta: bCod}, obj)
              oMsg.obj       = obj;
              data.cod_usu   = req.session.user.cod_usu;
              if(data.affectedRows === 1){
                data.obj     = obj
                io.emit(`info_BCode_READ_OK`, oMsg)
                res.status(200).send(data)
              }
              else                       {
                objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'info_BCode_CodeNOTFOUND', bCod: bCod}, req)
                console.log(`io.emit(info_BCode_CodeNOTFOUND)`)
                io.emit(`info_BCode_CodeNOTFOUND`, objErr)
                //logg.warn( `pvSTR_${pvSTR}.${nERR+19}`, objErr )
                res.status(200).send(objErr);
              }
            })
            .catch( err => {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+20, err, req)
              console.log(`io.emit(info_BCode_READ_KO)`)
              io.emit(`info_BCode_READ_KO`, objErr )
              //logg.error( `pvSTR_${pvSTR}.${nERR+29}`, objErr )
              res.status(200).send(objErr);
            });
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+90, err, req)
          console.log(`io.emit(info_BCode_READ_KO try.catch)`)
          io.emit(`info_BCode_READ_KO`, objErr )
          //logg.error( `pvSTR_${pvSTR}.${nERR+99}`, objErr )
          res.status(200).send(objErr);
        }
      },
      
    },
    // </editor-fold>//GEN-END:BarCode
  
    // <editor-fold defaultstate="collapsed" desc="... Banco"> //GEN-BEGIN:Banco
    async BcoAgCta_GET(req, res, next){
      let pvSTR='BcoAgCta_GET',pvNERR=nERR+18000,objErr,
        id = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null)));
      await api_MD
        .BcoAgCta_GET(id)
        .then( data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.send(Object.assign({},{error: true},objErr));
          }
        })
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(Object.assign({},{error: true},objErr));
        })
    },
    // </editor-fold>//GEN-END:Banco
  
    // <editor-fold defaultstate="collapsed" desc="... FormaPGto"> //GEN-BEGIN:FormaPGto
    formaPGto: {
      nERR : nERR + 10000,
      async rowDetail(req, res, next){
        let pvSTR='FormaPGto_RowDetail',pvNERR=nERR+26100,objErr,
          id = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null)));
        await api_MD
          .formaPGto
          .rowDetail(id)
          .then( data => {
            if (data) {
              data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
              res.json(data);
            }
            else      {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
              logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
              res.send(Object.assign({},{error: true},objErr));
            }
          })
          .catch( err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
            logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
            res.status(200).send(Object.assign({},{error: true},objErr));
          })
      },
    },
  
    async FormaPGtoItn_DEL(req, res, next){
      let pvSTR='FormaPGtoItn_DEL',pvNERR=nERR+26400,objErr,
        obj = {
          cod_itn_tip_pagamento              : req.body.id,
          ord_itn_tip_pagamento              : req.body.ord_itn_tip_pagamento,
          dsc_itn_tip_pagamento              : req.body.dsc_itn_tip_pagamento,
          per_itn_tip_pagamento              : req.body.per_itn_tip_pagamento,
          num_dias_lancamento                : req.body.num_dias_lancamento,
          idt_pag_antecipado                 : req.body.idt_pag_antecipado,
          cod_tip_pagamento_itn_tip_pagamento: req.body.cod_tip_pagamento_itn_tip_pagamento
        };
      await api_MD
        .FormaPGtoItn_DEL(req.body.id)
        .then( data => {
          if(data){
            data.cod_usu = req.session.user.cod_usu;
            data.obj     = obj;
            io.emit(`info_FormaPGtoItn_DEL_${(data.affectedRows!==0)?'OK':'KO'}`, data)
            res.status(200).send(data);
          }
          else{
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.send(Object.assign({},{error: true},objErr));
          }
        })
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(Object.assign({},{error: true},objErr));
        });
    },
    async FormaPGtoItn_GET(req, res, next){
      let pvSTR='FormaPGtoItn_GET',pvNERR=nERR+26200,objErr,
        id  = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null))),
        pID = (req.query?.pID??null) ?? (req.body?.pID??null);
      await api_MD
        .FormaPGtoItn_GET(id, pID)
        .then( data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.send(Object.assign({},{error: true},objErr));
          }
        })
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(Object.assign({},{error: true},objErr));
        })
    },
    async FormaPGtoItn_SET(req, res, next){
      let pvSTR='FormaPGtoItn_SET',pvNERR=nERR+26300,objErr,
        obj = [
          req.body.ord_itn_tip_pagamento, req.body.dsc_itn_tip_pagamento, req.body.per_itn_tip_pagamento,
          req.body.num_dias_lancamento, req.body.idt_pag_antecipado, req.body.id??null
        ];
      // logg.info(`${fl}.${pvSTR}::req.body:`, req.body);
      await api_MD
        .FormaPGtoItn_SET(obj)
        .then( data => {
          if (data) {
            // logg.info(`${fl}.${pvSTR}::data:`, data)
            data.cod_usu = req.session.user.cod_usu;
            data.obj     = Object.assign({}, {cod_itn_tip_pagamento: (req.body.id>0?req.body.id:data.insertId)}, req.body);
            io.emit((
              (data.insertId)
              ?`info_FormaPGtoItn_ADD_${(data.affectedRows!==0)?'OK':'KO'}`
              :`info_FormaPGtoItn_UPD_${(data.affectedRows!==0)?'OK':'KO'}`
            ), data)
            res.json( data );
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.send(Object.assign({},{error: true},objErr));
          }
        })
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(Object.assign({},{error: true},objErr));
        })
    
    },
    // </editor-fold>//GEN-END:FormaPGto
  
    // <editor-fold defaultstate="collapsed" desc="... FormIO"> //GEN-BEGIN:FormIO
    formIO:{
      async get(req, res, next){
        let pvSTR='formIO.get',pvNERR=nERR+15000,objErr,
          id = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null)));
        await api_MD
          .formIO
          .get(req)
          .then( data => {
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
          .catch( err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR, err, req)
            logg.error( `${fl}.${pvSTR}.${pvNERR+999}`, objErr )
            res.status(200).send(objErr);
          })
      },
      async getAll(req, res, next){
        let pvSTR='formIO.getAll',pvNERR=nERR+16000,objErr,
          id = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null)));
        await api_MD
          .formIO
          .getAll(id)
          .then( data => {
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
          .catch( err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR, err, req)
            logg.error( `${fl}.${pvSTR}.${pvNERR+999}`, objErr )
            res.status(200).send(objErr);
          })
      },
      async set(req, res, next){
        let pvSTR='formIO.set',pvNERR=nERR+17000,objErr;
        await api_MD
          .formIO
          .set(req)
          .then( data => {
            if (data) {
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
          .catch( err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR, err, req)
            logg.error( `${fl}.${pvSTR}.${pvNERR+999}`, objErr )
            res.status(200).send(objErr);
          })
      },
      
    },
    async FormioObjs(req, res, next){
      let pvSTR='FormioObjs',pvNERR=nERR+15000,objErr,
        id = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null)));
      await api_MD
        .FormioObjs(id)
        .then( data => {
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
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+999}`, objErr )
          res.status(200).send(objErr);
        })
    },
    async FormioSCHEMA_GET(req, res, next){
      let pvSTR='FormioSCHEMA_GET',pvNERR=nERR+16000,objErr,
        id = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null)));
      await api_MD
        .FormioSCHEMA_GET(req)
        .then( data => {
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
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+999}`, objErr )
          res.status(200).send(objErr);
        })
    },
    async FormioSCHEMA_SET(req, res, next){
      let pvSTR='FormioSCHEMA_SET',pvNERR=nERR+17000,objErr;
      await api_MD
        .FormioSCHEMA_SET(req)
        .then( data => {
          if (data) {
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
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+999}`, objErr )
          res.status(200).send(objErr);
        })
    },
    // </editor-fold>//GEN-END:FormIO
  
    // <editor-fold defaultstate="collapsed" desc="... Fornecedor"> //GEN-BEGIN:Fornecedor
    async FornecedorBoleto_GET(req, res, next){
      let pvSTR='BoletoFornecedor_GET',pvNERR=nERR+18000,objErr,
        id  = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null))),
        pID = (req.query?.pID ?? (req.body?.pID ?? (req.json?.pID ?? null)));
      // console.log(`fl: ${fl}.${pvSTR} ===> idREG: ${id}, pidREG: ${pID}`)
      await api_MD
        .FornecedorBoleto_GET(id, pID)
        .then( data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.status(200).send(objErr);
          }
        })
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(objErr);
        })
    },
  
    async RegFornec_GET(req, res, next){
      let pvSTR='RegFornec_GET',pvNERR=nERR+27000,objErr,
        id = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null)));
      await api_MD
        .RegFornec_GET(id)
        .then( data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.status(200).send(objErr);
          }
        })
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(objErr);
        })
    },
  
    async TipoFornec_GET(req, res, next){
      let pvSTR='TipoFornec_GET',pvNERR=nERR+27000,objErr,
        id = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null)));
      await api_MD
        .TipoFornec_GET(id)
        .then( data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.status(200).send(objErr);
          }
        })
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(objErr);
        })
    },
    // </editor-fold>//GEN-END:Fornecedor
  
    // <editor-fold defaultstate="collapsed" desc="... OrdemCompra"> //GEN-BEGIN:OrdemCompra
    async OrdemCompra(req, res, next){
      let pvSTR='OrdemCompra',pvNERR=nERR+24000,objErr,
        codOC  = (req.query?.codOC??(req.body?.codOC??null)),
        codFOR = (req.query?.codFOR??(req.body?.codFOR??null));
      await api_MD
        .OrdemCompra(codOC, codFOR)
        .then( data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.status(200).send(objErr);
          }
        })
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(objErr);
        })
    },
    // </editor-fold>//GEN-END:OrdemCompra
    
    // <editor-fold defaultstate="collapsed" desc="... GraphData"> //GEN-BEGIN:GraphData
    async Gr000_GET(req, res, next){
      let pvSTR='Gr000_GET',pvNERR=nERR+18000,objErr,
        dtI = req.query.start, dtF = req.query.end, mxVr = 5000;
      await api_MD
        .Gr000_GET(dtI, dtF, mxVr)
        .then( data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.status(200).send(objErr);
          }
        })
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(objErr);
        })
    },
  
    async GRHC_GET(req, res, next){
      let pvSTR='GRHC_GET',pvNERR=nERR+18000,objErr,
        dtI = req.query.start, dtF = req.query.end, mxVr = req.query.maxVal||0;
      await api_MD
        .GRHC_GET(dtI, dtF, mxVr)
        .then( data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.status(200).send(objErr);
          }
        })
        .catch(err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(objErr);
        })
    },
    // </editor-fold>//GEN-END:GraphData
  
    // <editor-fold defaultstate="collapsed" desc="... infoHome"> //GEN-BEGIN:infoHome
    async INFO_HOME(req, res, next) {
      let pvSTR='INFO_HOME',pvNERR=nERR+19000,objErr,
        id = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null)));
      await api_MD
        .INFO_HOME()
        .then( data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.status(200).send(objErr);
          }
        })
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(objErr);
        })
    },
    // </editor-fold>//GEN-END:infoHome
    
    // <editor-fold defaultstate="collapsed" desc="... Localização"> //GEN-BEGIN:Localização
    async Localizacao_GET(req, res, next){
      let pvSTR='Localizacao_GET',pvNERR=nERR+21000,objErr,
        id = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null)));
      await api_MD
        .Localizacao_GET(id)
        .then( data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.status(200).send(objErr);
          }
        })
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(objErr);
        })
    },
    async LocalizacaoCidade_GET(req, res, next){
      let pvSTR='LocalizacaoCidade_GET',pvNERR=nERR+20000,objErr,
        id = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null)));
      await api_MD
        .LocalizacaoCidade_GET(id)
        .then( data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.status(200).send(objErr);
          }
        })
        .catch(err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(objErr);
        })
    },
    // </editor-fold>//GEN-END:Localização
  
    // <editor-fold defaultstate="collapsed" desc="... Menus"> //GEN-BEGIN:Menus
    async Menus_GET(req, res, next){
      let pvSTR='Menus_GET',pvNERR=nERR+24000,objErr;
      await api_MD
        .Menus_GET(req.session.user.cod_usu)
        .then( data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.status(200).send(objErr);
          }
        } )
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(objErr);
        } )
    },
    // </editor-fold>//GEN-END:Menus
  
    // <editor-fold defaultstate="collapsed" desc="... PCP"> //GEN-BEGIN:PCP
    
    pcp :{
      async create(req, res, net){
        let pvSTR='api_pcp',pvNERR=nERR+22000,objErr;
        
      },
      async read(req, res, next){
        let pvSTR='api_pcp',pvNERR=nERR+23000,objErr,
          dtI     = req.query.start, dtF = req.query.end,
          id      = (req.query?.id       ?? (req.body?.id       ?? (req.json?.id ?? null))),
          sDsPCP  = (req.query?.sDsPCP   ?? null),
          allCols = (req.query?.ALL_COLS ?? (req.body?.ALL_COLS ?? null));
        await api_MD
          .pcp
          .read(id, dtI, dtF, sDsPCP, allCols)
          .then( data => {
            if (data) {
              for(let prj in data){
                if (!data.hasOwnProperty(prj)) continue;
                let val;
                val = parseFloat('' + data[prj].m2chp);    data[prj].m2chp = val;
                val = parseFloat('' + data[prj].m2Itens);  data[prj].m2Itens = val;
                val = parseFloat('' + data[prj].perApr);   data[prj].perApr = val;
                val = parseInt('' + data[prj].QtPcs);      data[prj].QtPcs = val;
                val = parseInt('' + data[prj].codempresa); data[prj].codempresa = val;
              }
              data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
              res.json(data);
            }
            else      {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
              logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
              res.status(200).send(objErr);
            }
          })
          .catch( err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
            logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
            res.status(200).send(objErr);
          })
      },
      async getResum(req, res, next){
        let pvSTR='api_pcp',pvNERR=nERR+24000,objErr,
          id      = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null)));
        await api_MD
          .pcp
          .getResum(id)
          .then( data => {
            if (data) {
              for(let prj in data){
                if (!data.hasOwnProperty(prj)) continue;
                let val;
                val = parseFloat('' + data[prj].m2chp);    data[prj].m2chp = val;
                val = parseFloat('' + data[prj].m2Itens);  data[prj].m2Itens = val;
                val = parseFloat('' + data[prj].perApr);   data[prj].perApr = val;
                val = parseInt('' + data[prj].QtPcs);      data[prj].QtPcs = val;
                val = parseInt('' + data[prj].codempresa); data[prj].codempresa = val;
              }
              data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
              res.json(data);
            }
            else      {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
              logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
              res.status(200).send(objErr);
            }
          })
          .catch( err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
            logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
            res.status(200).send(objErr);
          })
      },
      otimiza : {
        sawWidth: 0,
        async packerOtmz(req, res, next){
          try       {
  
            let options = {
              noOptions  : 1
            };
  
            // <editor-fold defaultstate="collapsed" desc="... LocalVariables"> //GEN-BEGIN:LocalVariables
            this.sawWidth = parseInt(req.body?.sawWidth ?? (req.query?.sawWidth ?? (req.params?.sawWidth ?? 0)));
            let
              actionCod = parseInt(req.body?.actionCod ?? (req.query?.actionCod ?? (req.params?.actionCod ?? 2))),
              idPROJ    = parseInt(req.body?.idPROJ    ?? (req.query?.idPROJ    ?? (req.params?.idPROJ    ?? 0))),
              idMONT    = parseInt(req.body?.idMONT    ?? (req.query?.idMONT    ?? (req.params?.idMONT    ?? 0))),
              iORDER    = parseInt(req.body?.iORDER    ?? (req.query?.iORDER    ?? (req.params?.iORDER    ?? 0))),
              idPROD    = parseInt(req.body?.idPROD    ?? (req.query?.idPROD    ?? (req.params?.idPROD    ?? 0))),
              step      = 0,                                  // passo de execução
              iCHP      = 0,                                 // índice da chapa atual
              m2Chapas  = 0,                                // metragem das chapas
              m2Cortes  = 0,                               // metragem dos ítens
              flx       = true,                           // flag de execução
              resMaps   = [],                            // vetor de montagens
              effVal    = 0.85,                         // effVal é o equivalente a Aproveitamento mínimo
              input = [], chp = [], chpTOT = 0, itnTOT = 0, mat = [], iFlx = 0;
            // </editor-fold>//GEN-END:LocalVariables
            
            if ( parseInt(actionCod) === 3 ){
              await api_MD//(require('./../otimiza/otmz.model.js')(io))
                .pcp.otimiza
                .getCutPlanDefinitions(idPROJ, idMONT, iORDER, idPROD)
                .then(async data => { // vetor de ítens para montagens JÁ CALCULADOS NO CORTECERTO
                  if(data.length){
                    /** {
                      "success": true,
                      "info": {"sawWidth": 0, "idPROJ": 0, "codPROD": 0, "aprov": 80.31, "chpTOT": 5, "itnTOT": 472, "m2Chapas": 465085500, "m2Cortes": 373511891},
                      "mapas": [
                        {"index": 1, "sawWidth": 0, "_dirty": 3, "maxWidth": 3600, "maxHeight": 2400, "padding": 0,
                          "rects": [
                            {"iORD": 86, "width": 3000, "height": 1187, "name": "PATRIMAR FLEM", "codIOTM": 1225, "itnOrd": 1, "data": {"dsc": "CALC-551_P08", "mat": "CR.I.T.10", "codPRD": "4471", "qtd": 1}, "x": 0, "y": 0, "rot": false},
                            {"iORD": 64, "width": 1915, "height": 578, "name": "EDILSON -", "codIOTM": 1203, "itnOrd": 1, "data": {"dsc": "CALC-565", "mat": "CR.I.T.8 MM", "codPRD": "4415", "qtd": 1}, "x": 3000, "y": 0, "rot": false}
                          ],"width": 3578, "height": 2352, "border": 0, "m2Chapa": 8640000, "m2Items": 8162870, "p_aprov": 0.9448, "Step": 100001, "Chapa": "3600 x 2400", "Qtd": 1},
                      ]}*/
                    let
                      idPED=0, idMNT=0, iORDER=0, qLNs = data.length, m2Chp=0, m2Itns=0
                    for( let ln=0; ln<qLNs; ln++ ){
                      // console.log(`fl: ${fl}::..getCutPlanDefinitions data[${ln}]:`, data[ln])
                      m2Chp=0; m2Itns=0
                      if(data[ln].cod_ped!==idPED){
                        idPROJ = data[ln].cod_ped
                        idPROD = data[ln].codPRD
                      }
                      // console.log(`fl: ${fl}; data[ln].idx:${data[ln].idx}, idMNT:${idMNT}`)
                      if(data[ln].idx !== idMNT) {
                        idMNT = data[ln].idx
                        chpTOT += data[ln].qtdMONT
                        if(mat.indexOf(data[ln].mat) === - 1) mat.push(data[ln].mat)
                        let mapa={
                          index:(idMNT-1), sIdx: `${(idMNT)} [${data[ln].iORDER}/${data[ln].qtdMONT}]`,
                          sawWidth:this.sawWidth,_dirty:0,
                          maxWidth:data[ln].maxWidth,maxHeight:data[ln].maxHeight,padding:0,
                          rects:[],
                          width: data[ln].maxWidth, height: data[ln].maxHeight, border: 0,
                          p_aprov: data[ln].p_aprov/100, Step: 1,
                          Chapa: `${data[ln].maxWidth} x ${data[ln].maxHeight}`, Qtd: data[ln].qtdMONT
                        };
                        m2Chp = (data[ln].maxWidth * data[ln].maxHeight)
                        while (idMNT === data[ln]?.idx??-1) {
                          itnTOT += data[ln].qtdMONT
                          m2Itns += (data[ln].width * data[ln].height)
                          mapa.rects.push({
                              iORD: data[ln].iORD, width: data[ln].width, height: data[ln].height,
                              name: data[ln].name,
                              codIOTM: data[ln].codIOTM, itnOrd: data[ln].itnOrd,
                              data: {dsc: data[ln].dsc, mat: data[ln].mat, codPRD: idPROD, qtd: data[ln].qtd},
                              x: data[ln].x, y: data[ln].y, rot: (data[ln].rot!==0),
                              status: data[ln].status, CodEtiqueta: data[ln].CodEtiqueta
                            }
                          )
                          if ( ln < (qLNs-1) ){
                            if(data[ln + 1].idx !== idMNT) break;
                          }
                          ln++;
                        }
                        mapa.m2Chapa = m2Chp
                        mapa.m2Items = m2Itns
                        mapa._dirty  = mapa.rects.length
                        m2Chapas += m2Chp
                        m2Cortes += m2Itns
                        resMaps.push(mapa)
                        // console.log(`fl: ${fl}::..getCutPlanDefinitions mapa:`, mapa.sIdx)
                      }
                    }
                    // console.log(`fl: ${fl}::..getCutPlanDefinitions resMaps:`, resMaps)
                  }
                  else           {
                    res.status(200).json({
                      success: false,
                      message: `Nenhum registro atende ao critério informado: actionCod: ${tp_typeOtmz[actionCod]}, projeto: ${idPROJ}, produto: ${idPROD}`,
                      info   : {
                        metodo: tp_typeOtmz[actionCod],
                        idPROJ: parseInt(idPROJ),
                        idPROD: parseInt(idPROD),
                      },
                    })
                  }
                  
                })
                .catch(err       => {
                  console.log(`err:`, err)
                  res.status(200).json({
                    success: false,
                    message: `.catch. Nenhum registro atende ao critério informado: actionCod[${actionCod}]: ${tp_typeOtmz[actionCod]}, projeto: ${idPROJ}, produto: ${idPROD}`,
                    info   : err,
                  })
                })
            }
            else                         {
              console.log(`[ Entrando em Otimização de plano de corte ]:`)
              // Set packing options
              options = {
                smart        : true,
                pot          : false,
                square       : false,
                allowRotation: true,
                tag          : false,
                border       : 0,
                logic        : 1 // Este foi o melhor aproveitamento obtido
              };
              
              // <editor-fold defaultstate="collapsed" desc="... Recupera dados"> //GEN-BEGIN:Recupera dados
              await api_MD//(require('./../otimiza/otmz.model.js')(io))
                .pcp.otimiza
                .getItensToOptimization(idPROJ, idPROD, idMONT)
                .then(async data => { // vetor de ítens a posicionar buscar na base de dados...
                  if(data.length){
                    // console.log(`Dados dos itens do projeto ${idPROJ}, selecionados para otimização:`, data)
                    data.forEach(row => {
                      let itdat = {dsc: row.dsc, mat: row.mat, codPRD: row.codPRD, qtd: row.qtd}
                      let itn = Object.assign(
                        {},
                        {
                          iORD: row.iORD,
                          width: row.width, height: row.height,
                          name: row.name, codIOTM: row.codIOTM,
                          itnOrd: row.itnOrd, data: itdat}
                      )
                      itnTOT += parseInt(itn.data.qtd)
                      input.push(itn);
                      if(mat.indexOf(itn.data.mat) === - 1) mat.push(itn.data.mat)
                    })
                  }
                  else           {
                    res.status(200).json({
                      success: false,
                      message: `Nenhum registro atende ao critério informado: projeto ${idPROJ} produto ${idPROD}`,
                      info   : {
                        metodo: `MAX_RECT_PACKER`,
                        idPROJ: parseInt(idPROJ),
                        idPROD: parseInt(idPROD),
                      },
                    })
                  }
                })
                .catch(err       => {
                  console.log(`err:`, err)
                  res.status(200).json({
                    success: false,
                    message: `Nenhum registro atende ao critério informado: projeto ${idPROJ} produto ${idPROD}`,
                    info   : err,
                  })
                })
              // </editor-fold>//GEN-END:Recupera dados
  
              chp = [[3600, 2400], [3400, 2400], [3210, 2200], [2750, 1830], [2200, 2100]]; // buscar na base de dados...
              chpTOT = chp.length
  
              // <editor-fold defaultstate="collapsed" desc="... Processo de OTIMIZAÇÃO"> //GEN-BEGIN:Processo de OTIMIZAÇÃO
              while(flx){
    
                iFlx ++;
                while(iCHP > - 1){
                  step ++;
      
                  // <editor-fold defaultstate="collapsed" desc="... padronização dos itens para limpeza dos flags de uso anteriores no repasse para nova medida de chapa"> //GEN-BEGIN:padronização dos itens para limpeza dos flags de uso anteriores no repasse para nova medida de chapa
                  const inputLimpo = input.map(item => ({
                    codIOTM: item.codIOTM,
                    iORD   : item.iORD,
                    itnOrd : item.itnOrd,
                    width  : item.width,
                    height : item.height,
                    name   : item.name,
                    data   : item.data
                  }));
                  // </editor-fold>//GEN-END:padronização dos itens para limpeza dos flags de uso anteriores no repasse para nova medida de chapa
      
                  // <editor-fold defaultstate="collapsed" desc="... Execução da otimização"> //GEN-BEGIN:Execução da otimização
                  await this
                    .getPacker(chp[iCHP], options, inputLimpo)
                    // </editor-fold>//GEN-END:Execução da otimização
      
                  // <editor-fold defaultstate="collapsed" desc="... padronização de informações"> //GEN-BEGIN:padronização de informações
                  .then(async tMaps => {
                    let obj = [], i = 0;
                    /* complementando dados e eliminando montagens inválidas */
                    tMaps.forEach(mont => {
                      if( mont.dirty ){
                        mont.m2Chapa = mont.maxWidth * mont.maxHeight;
                        mont.m2Items = mont.rects.reduce((val, obj) => val + obj.width * obj.height, 0);
                        mont.p_aprov = Math.round(mont.m2Items / mont.m2Chapa * 10000) / 10000;
                        if(mont.p_aprov >= effVal){                             // verificando aproveitamento mínimo...
                          /** eliminando variáveis que não teem utilização no pós-processo*/
                          /*delete mont.sawWidth;*/ /*delete mont.freeRects;*/
                          delete mont.verticalExpand;
                          delete mont.options;
                          delete mont.stage;
                          delete mont.dirty;
                          delete mont.padding;
                          obj.push(mont);
                        }
                      }
                    })
                    return await this.bubbleSort(obj, 'p_aprov').then(async obj => { return obj.reverse() })
                  })
                  // </editor-fold>//GEN-END:padronização de informações
      
                  // <editor-fold defaultstate="collapsed" desc="... eliminação de montagens com baixo aproveitamento"> //GEN-BEGIN:eliminação de montagens com baixo aproveitamento
                  .then(async tMaps => {
                    let obj = [];
                    for(const k in tMaps){
                      if( !tMaps.hasOwnProperty(k)) continue;
                      let mont = tMaps[k]
                      mont.Step = ((iFlx * 100000) + (iCHP * 100) + step);
                      mont.Chapa = `${chp[iCHP][0]} x ${chp[iCHP][1]}`;
                      m2Chapas = m2Chapas + mont.m2Chapa;
                      m2Cortes = m2Cortes + mont.m2Items;
                      mont.Qtd = 9999;
                      mont.rects.forEach(rect => {
                        // busca a menor quantidade em cada um dos itens, a montagem terá este valor como sendo sua repetição
                        if(mont.Qtd > parseInt(rect.data.qtd)) mont.Qtd = parseInt(rect.data.qtd);
                        if(rect.oversized ?? null) delete rect.oversized
                      })
                      obj.push(mont)
                    }
                    return obj
                  })
                  // </editor-fold>//GEN-END:eliminação de montagens com baixo aproveitamento
      
                  // <editor-fold defaultstate="collapsed" desc="... Validação da montagem / Tratamento dos itens utilizados"> //GEN-BEGIN:Validação da montagem / Tratamento dos itens utilizados
                  .then(async tMaps => {
                    let flxMntAdd = false;
                    if(tMaps.length){
                      for(let mnt of tMaps){
                        mnt = Object.assign({}, {
                          index: resMaps.length,
                          sawWidth: this.sawWidth
                        }, mnt)
            
                        // mnt = await this.validateLayout(mnt)
            
                        resMaps.push(mnt)
            
                        mnt.rects.forEach((pc) => {
                          let k0 = - 1, tmpItem = {data: null};
                          for(const k in input){
                            if( !input.hasOwnProperty(k)) continue;
                            k0 ++;
                            if(input[k].codIOTM === pc.codIOTM){
                              if(parseInt(input[k].data.qtd) > mnt.Qtd){
                                tmpItem = JSON.parse(JSON.stringify(input[k]));
                                tmpItem.data.qtd = (parseInt(input[k].data.qtd) - mnt.Qtd)
                                input[k].data.qtd = mnt.Qtd
                                input.push(tmpItem)
                              }
                              if(parseInt(input[k].data.qtd) === mnt.Qtd) input.splice(k0, 1);
                              break
                            }
                          }
                        })
                        flxMntAdd = true;
            
                        /* se houver quantidade na chapa, diminui */
                        if(chp[iCHP][2] ?? 0){ chp[iCHP][2] -- }
                      }
                    }
                    return true
                  })
                // </editor-fold>//GEN-END:Validação da montagem / Tratamento dos itens utilizados
    
                  if((iCHP >= (chp.length - 1)) || (input.length === 0)){
                    break;
                  }
                  else                                                  {
                    iCHP ++;
                  }
      
                }
    
                // <editor-fold defaultstate="collapsed" desc="... continuidade do processo"> //GEN-BEGIN:continuidade do processo
                if(flx) flx = (input.length > 0)/* itens a posicionar foram zerados??? */
                step = 0;
                iCHP = 0;
                if(flx){
                  effVal = (effVal - 0.05).toFixed(2);
                  flx = effVal > 0;
                }
                // </editor-fold>//GEN-END:continuidade do processo
    
              }
              // </editor-fold>//GEN-END:Processo de OTIMIZAÇÃO
              
            }
  
            /*if ( idMONT && idMONT > 0 ) {
              // console.log(`fl: ${fl}.packerOtmz ==> filtrar idMONT:`, idMONT)
              resMaps = resMaps.filter( (mont, idx) => { return idx === idMONT; } );
            }*/
            
            let result = {
              success: true,
              message: tp_typeOtmz[actionCod],
              info   : {
                metodo  : tp_typeOtmz[actionCod],
                sawWidth: this.sawWidth,
                idPROJ  : parseInt(idPROJ),
                codPROD : parseInt(idPROD),
                aprov   : ((m2Chapas && m2Cortes) ? (Math.round(m2Cortes / m2Chapas * 10000) / 100) : 0),
                chpTOT  : chpTOT,
                itnTOT  : itnTOT,
                m2Chapas: m2Chapas,
                m2Cortes: m2Cortes,
                mat     : mat,
                chp     : chp,
                params  : options
              },
              mapas  : resMaps
            };
            
            res.status(200).json(result)
      
          }
          catch(err){
            console.log(`fl:${fl}::packerOtmz try.catch(err):`, err)
            return err;
          }
        },
  
        // <editor-fold defaultstate="collapsed" desc="... getPacker"> //GEN-BEGIN:getPacker
        async getPacker( chapa, options, input ){
          let packer, bins = [];
          packer = new MaxRectsPacker(chapa[0], chapa[1], this.sawWidth, options); // width, height, padding, options
    
          packer.addArray(input); // Start packing with input array
          
          bins = [...packer.bins];
    
          return bins
        }, // </editor-fold>//GEN-END:getPacker
  
        // <editor-fold defaultstate="collapsed" desc="... Sort Items"> //GEN-BEGIN:Sort Items
        async bubbleSort(arr, sortVar){
          let n = arr.length;
          for(let i = 0; i < n - 1; i ++){
            for(let j = 0; j < n - i - 1; j ++){
              if(arr[j][sortVar] > arr[j + 1][sortVar]){
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
              }
            }
          }
          return arr;
        }, // </editor-fold>//GEN-END:Sort Items
  
        // <editor-fold defaultstate="collapsed" desc="... tratamento do Layout (DISPENSADO)..."> //GEN-BEGIN:tratamento do Layout
        /*async validateLayout(mnt) {
         let itnA, itnB, rotOK = false,
         flx=false,
         aW  = 0, aH  = 0, aX0 = 0, aY0 = 0, aX1 = 0, aY1 = 0,
         bW  = 0, bH  = 0, bX0 = 0, bY0 = 0, bX1 = 0, bY1 = 0;
   
         for (let i = 0; i < mnt.rects.length; i++) {
         itnA = mnt.rects[i]; rotOK = false; flx=false;
         if (itnA.iORD===86)
         itnA.iORD = itnA.iORD + 0;
         [aW,aH,aX0,aY0,aX1,aY1] = getCoords(itnA,true);
   
         if (i < (mnt.rects.length-1)){
         for (let j = i + 1; j < mnt.rects.length; j++) {
         itnB = mnt.rects[j]; flx = false;
   
         [bW,bH,bX0,bY0,bX1,bY1] = getCoords(itnB,true);
         if ( ((bY0 <= aY1) || (bX0 <= aX1)) && ((aX1 === bX0) || (aY1 === bY0)) )
         continue
         if ( ( aX1 < bX0 ) ){
         if (!( ( aY1 < bY0 ) ))
         flx = (( aY1 < bY0 ) || ( aY0 > bY1 ))
         }
         else if ( ( aX1 > bX0 ) ){
         if (!( ( aY0 > bY1 ) ))
         flx = (( aY1 < bY0 ) || ( aY0 > bY1 ))
         }
   
         if ( flx !== itnA.rot ){
         rotateAndValidate(itnA, mnt)
         }
         else {
         itnA.rot = validateITNxCHP(itnA, mnt)
         }
         }
         }
         else {
         rotateAndValidate(itnA, mnt)
         if ( !validateITNxFREERECTS(itnA, mnt.freeRects) )
         itnA.rot = !itnA.rot
         }
   
         }
   
         // Se passou por todos os pares sem retornar falso, o layout é 100% seguro
         return mnt;
   
         function validateITNxCHP(itn, mnt){
         return (
         ((itn.x + (!itn.rot ? itn.width : itn.height)) > mnt.maxWidth)||  /!** estouro horizontal da área de corte *!/
         ((itn.x + (!itn.rot ? itn.width : itn.height)) > mnt.width)||     /!** estouro horizontal da chapa *!/
         ((itn.y + (!itn.rot ? itn.height : itn.width)) > mnt.maxHeight)|| /!** estouro vertical da área de corte *!/
         ((itn.y + (!itn.rot ? itn.height : itn.width)) > mnt.height)      /!** estouro vertical da chapa *!/
         )
         }
   
         function validateITNxFREERECTS(itn,freeRects){
         let tFlx=false;
         for( let iFRct in freeRects ){
         if ( !freeRects.hasOwnProperty(iFRct) ) continue;
         let fRect = freeRects[iFRct],
         itX0 = itn.x, itX1 = (itX0 + (!itn.rot ? itn.width : itn.height)),
         itY0 = itn.y, itY1 = (itY0 + (!itn.rot ? itn.height : itn.width));
         tFlx = (
         ((itY0 === fRect._y) && (itX1 > fRect._x))||    /!** estouro horizontal da chapa *!/
         ((itX0 === fRect._x) && (itY1 > fRect._y))      /!** estouro vertical da chapa *!/
         )
         if ( tFlx ) break;
         }
         return (!tFlx)
         }
   
         function rotateAndValidate(itn, mnt){
         if ( flx ){
         itn.rot = !itn.rot; rotOK = true;
         }
         else if ( flx !== itn.rot){
         rotOK = true;
         itn.rot = flx;
         }
         if ( validateITNxCHP(itn, mnt) )
         itn.rot = !itn.rot
         }
   
         function getCoords(itn, rotOK){
         // [aW,aH,aX0,aY0,aX1,aY1]
         return [
         itn.width, itn.height, itn.x, itn.y,
         ( itn.x + ( rotOK ? ( !itn.rot ? itn.width : itn.height ) : itn.width) + this.sawWidth ),
         ( itn.y + ( rotOK ? ( !itn.rot ? itn.height : itn.width ) : itn.height)+ this.sawWidth )
         ]
         }
         }*/
        // </editor-fold>//GEN-END:tratamento do Layout
      }
    },
    
    async pcp_rowdetail(req, res, next){
      let pvSTR='pcp_rowdetail',pvNERR=nERR+22000,objErr,
        id = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null)));
      await api_MD
        .pcp_rowdetail(id)
        .then(data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data[0] : {data: data[0]}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.status(200).send(objErr);
          }
        })
        .catch(err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(objErr);
        })
    },
  
    async pcp_itn(req, res, next){
      let pvSTR='pcp_itn',pvNERR=nERR+22000,objErr,
        id      = (req.query?.id       ?? (req.body?.id       ?? (req.json?.id ?? null))),
        pID     = (req.query?.pID      ?? null),
        allCols = (req.query?.ALL_COLS ?? (req.body?.ALL_COLS ?? null));
      // console.log(`${fl}::${pvSTR} id: ${id}, pID: ${pID}, body: ${JSON.stringify(req.body)}`)
      try{
        await api_MD
          .pcp_itn(id, pID, allCols)
          .then(data => {
            if (data) {
              for(let prj in data){
                if (!data.hasOwnProperty(prj)) continue;
                let val;
                val = parseFloat('' + data[prj].m2chp);
                data[prj].m2chp = val
                val = parseFloat('' + data[prj].m2Itens);
                data[prj].m2Itens = val
                val = parseFloat('' + data[prj].perApr);
                data[prj].perApr = val
                val = parseInt('' + data[prj].QtPcs);
                data[prj].QtPcs = val
                val = parseInt('' + data[prj].codempresa);
                data[prj].codempresa = val
              }
              data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
              res.json(data);
            }
            else      {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
              logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
              res.status(200).send(objErr);
            }
          })
          .catch(err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
            logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
            res.status(200).send(objErr);
          })
      }
      catch(err){
        objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+90, err, req)
        logg.error( `${fl}${pvSTR}.${nERR+99}`, objErr )
        res.status(200).send(objErr);
      }
    },
    
    async pcp_itensprj(req, res, next){
      let pvSTR='pcp_itensprj',pvNERR=nERR+22000,objErr,
        id      = (req.query?.id       ?? (req.body?.id       ?? (req.json?.id ?? null))),
        pID     = (req.query?.pID      ?? null),
        allCols = (req.query?.ALL_COLS ?? (req.body?.ALL_COLS ?? null));
      // console.log(`${fl}::${pvSTR} id: ${id}, pID: ${pID}, body: ${JSON.stringify(req.body)}`)
      try{
        await api_MD
          .pcp_itensprj(id, pID, allCols)
          .then(data => {
            if (data) {
              for(let prj in data){
                if (!data.hasOwnProperty(prj)) continue;
                let val;
                val = parseFloat('' + data[prj].m2chp);
                data[prj].m2chp = val
                val = parseFloat('' + data[prj].m2Itens);
                data[prj].m2Itens = val
                val = parseFloat('' + data[prj].perApr);
                data[prj].perApr = val
                val = parseInt('' + data[prj].QtPcs);
                data[prj].QtPcs = val
                val = parseInt('' + data[prj].codempresa);
                data[prj].codempresa = val
              }
              data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
              res.json(data);
            }
            else      {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
              logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
              res.status(200).send(objErr);
            }
          })
          .catch(err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
            logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
            res.status(200).send(objErr);
          })
      }
      catch(err){
        objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+90, err, req)
        logg.error( `${fl}${pvSTR}.${nERR+99}`, objErr )
        res.status(200).send(objErr);
      }
    },
    
    // </editor-fold>//GEN-END:PCP
  
    // <editor-fold defaultstate="collapsed" desc="... PrevCtaDeb"> //GEN-BEGIN:PrevCtaDeb
    prevCtaDeb: {
      async create(req, res, net){
        let pvSTR='prevCtaDeb.create',pvNERR=nERR+22000,objErr;
    
      },
      async read(req, res, next){
        let pvSTR = 'prevCtaDeb', pvNERR = nERR + 26000, objErr,
          id      = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null))),
          dtI     = req.query.start, dtF = req.query.end,
          maxVr   = (req.query?.maxVr ?? null),
          valDSC  = (req.query?.valDSC ?? null),
          flxPG   = (req.query?.flxPG ?? (req.body?.flxPG ?? null)),
          limit   = (req.query?.limit??null)    ?? (req.body?.limit??null);
        await api_MD
          .prevCtaDeb
          .read(id, dtI, dtF, flxPG, limit, maxVr, valDSC)
          .then( data => {
            if (data) {
              data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
              res.json(data);
            }
            else      {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
              logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
              res.status(200).send(objErr);
            }
          })
          .catch( err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
            logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
            res.status(200).send(objErr);
          })
      },
      async update(req, res, next){
        let pvSTR='prevCtaDeb.update',pvNERR=nERR+22000,objErr;
    
      },
      async delete(req, res, next){
        let pvSTR='prevCtaDeb',pvNERR=nERR+22000,objErr,
          fDel   = (req.query?.forceDEL??false),
          id      = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null)));
  
        await api_MD
          .prevCtaDeb
          .delete(id, fDel)
          .then( data => {
            if (data) {
              // console.log(`fl: ${fl}::${pvSTR}:`,data)
              data = {obj:{cod_previsao_conta_debito: id, dsc_previsao_conta_debito:req.body.dsc_previsao_conta_debito}}
              io.emit((
                (data.insertId)
                ?`info_${pvSTR.toUpperCase()}_ADD_${(data.affectedRows!==0)?'OK':'KO'}`
                :`info_${pvSTR.toUpperCase()}_UPD_${(data.affectedRows!==0)?'OK':'KO'}`
              ), data)
              res.json(data);
            }
            else      {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
              logg.warn( `${fl}.${pvSTR}.${pvNERR+899}`, objErr )
              res.status(200).send(objErr);
            }
          })
          .catch( err => {
            objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR, err, req)
            logg.error( `${fl}.${pvSTR}.${pvNERR+999}`, objErr )
            res.status(200).send(objErr);
          })
      },
    },
    
    // </editor-fold>//GEN-END:PrevCtaDeb
    
    // <editor-fold defaultstate="collapsed" desc="... Produto"> //GEN-BEGIN:Produto
    async Produto_GET(req, res, next){
      let pvSTR='Produto_GET',pvNERR=nERR+25000,objErr,
        id      = (req.query?.id       ?? (req.body?.id       ?? (req.json?.id ?? null))),
        allCols = (req.query?.ALL_COLS ?? (req.body?.ALL_COLS ?? null));
      await api_MD
        .Produto_GET(id, allCols)
        .then( data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.status(200).send(objErr);
          }
        })
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(objErr);
        })
    },
    // </editor-fold>//GEN-END:Produto
  
    // <editor-fold defaultstate="collapsed" desc="... Propostas"> //GEN-BEGIN:Propostas
    async ListaProps(req, res, next){
      let pvSTR='ListaProps',pvNERR=nERR+20000,objErr,
        id     = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null))),
        limit  = (req.query?.limit??10),
        codCLI = (req.query?.codCLI??(req.body?.codCLI??null));
      await api_MD
        .ListaProps(id, codCLI, limit)
        .then( data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.status(200).send(objErr);
          }
        })
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(objErr);
        })
    },
    // </editor-fold>//GEN-END:Propostas
  
    // <editor-fold defaultstate="collapsed" desc="... Transportador"> //GEN-BEGIN:Transportador
    async json_TransportadorCarros(req, res, next){
      let pvSTR='json_TransportadorCarros',pvNERR=nERR+26000,objErr,
        id  = (req.query?.id ?? (req.body?.id   ?? (req.json?.id  ?? null))),
        pID = (req.query?.pID ?? (req.body?.pID ?? (req.json?.pID ?? null)));
      console.log(`fl: ${fl}.${pvSTR}, id: ${id}, pID:${pID}`)
      await api_MD
        .json_TransportadorCarros(id, pID)
        .then( data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.status(200).send(objErr);
          }
        })
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(objErr);
        })
    },
    // </editor-fold>//GEN-END:Transportador
  
    // <editor-fold defaultstate="collapsed" desc="... Usuários"> //GEN-BEGIN:Usuários
    async LstUsersSESS_GET(req, res, next){
      let pvSTR='LstUsersSESS_GET',pvNERR=nERR+23000,objErr;
      await api_MD
        .LstUsersSESS_GET()
        .then( data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.status(200).send(objErr);
          }
        })
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(objErr);
        })
    },
    async LstUserNotes_GET(req, res, next){
      let pvSTR='LstUserNotes_GET',pvNERR=nERR+23000,objErr;
      await api_MD
        .LstUserNotes_GET()
        .then( data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            res.json(data);
          }
          else      {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
            logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
            res.status(200).send(objErr);
          }
        })
        .catch( err => {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
          res.status(200).send(objErr);
        })
    },
    // </editor-fold>//GEN-END:Usuários
  
    // <editor-fold defaultstate="collapsed" desc="... otmz_maxrects"> //GEN-BEGIN:otmz_maxrects
    async XREMOVERX_otmz_maxrects(req, res, next){
      let MaxRectsPacker = require("maxrects-packer").MaxRectsPacker;
      const options = {
        smart: true,
        pot: true,
        square: false,
        allowRotation: true,
        tag: false,
        border: 0
      }; // Set packing options
      let packer = new MaxRectsPacker(3210, 2200, 0, options); // width, height, padding, options
  
      let i=0, input = [ // any object with width & height is OK since v2.1.0
        {width:1352, height: 917, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1352, height: 917, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1016, height: 982, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1016, height: 982, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1352, height:1446, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1078, height:1033, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1162, height: 917, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1162, height: 917, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1277, height:1033, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1267, height:1033, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1267, height:1033, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1267, height:1033, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1267, height:1033, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1277, height:1416, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1332, height:1344, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1332, height:1418, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1332, height:1418, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1332, height:1418, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1332, height:1418, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1267, height:1344, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width:1267, height:1344, name:"PV22TB-24º AO 27º / JARDINAVES/REPOS."       },
        {width: 810, height:1970, name:"PV5TAMINF-2º      / JARDINAVES/LISTA#|#8."   },
        {width: 810, height:1970, name:"PV5TAMINF-2º      / JARDINAVES/LISTA#|#8."   },
        {width: 673, height:2182, name:"PV1TBMINF-2º      / JARDINAVES/LISTA#|#8."   },
        {width: 655, height:1182, name:"PV2TBMINF-2º      / JARDINAVES/LISTA#|#8."   },
        {width: 839, height:2332, name:"REC-Peitoril /Ban / PV10TBMINF-2º"           },
        {width:1022, height:1082, name:"L1/H2             / PV18TA-24º#|#AO#|#27º#|#"},
        {width:1022, height:1082, name:"L1/H5             / PV18TA-24º#|#AO#|#27º#|#"},
        {width:1022, height:1162, name:"L1/H12            / PV18TA-24º#|#AO#|#27º#|#"},
        {width:1022, height:1162, name:"L1/H12            / PV18TA-24º#|#AO#|#27º#|#"},
        {width:1022, height:1188, name:"L1/H3             / PV18TA-24º#|#AO#|#27º#|#"},
        {width:1022, height:1188, name:"L1/H6             / PV18TA-24º#|#AO#|#27º#|#"},
        {width:1022, height:1287, name:"L1/H11            / PV18TA-24º#|#AO#|#27º#|#"},
        {width:1022, height:1287, name:"L1/H11            / PV18TA-24º#|#AO#|#27º#|#"},
        {width:1202, height: 583, name:"L2/H8             / PV18TA-24º#|#AO#|#27º#|#"},
        {width:1362, height:1082, name:"L3/H2             / PV18TA-24º#|#AO#|#27º#|#"},
        {width:1362, height:1082, name:"L3/H2             / PV18TA-24º#|#AO#|#27º#|#"},
        {width:1362, height:1082, name:"L3/H5             / PV18TA-24º#|#AO#|#27º#|#"},
        {width:1362, height:1082, name:"L3/H5             / PV18TA-24º#|#AO#|#27º#|#"},
        {width:1440, height:1082, name:"L5/H2             / PV18TA-24º#|#AO#|#27º#|#"},
        {width:1440, height:1082, name:"L5/H2             / PV18TA-24º#|#AO#|#27º#|#"},
        /*
         {width: 600, height: 200, name: "tree", foo: "bar"},
         {width: 600, height: 200, name: "flower"},
         {width: 2000, height: 2000, name: "oversized background", frame:{frameWidth: 500, frameHeight: 500}},
         {width: 1000, height: 1000, name: "background", color: 0x000000ff},
         {width: 1000, height: 1000, name: "overlay", allowRotation: true}
         */
      ];
      api_MD
        .otmz.otmz_getItems(14)
        .then( async data => {
          input = data
        })
      packer.addArray(input); // Start packing with input array
  
      // packer.next(); // Start a new packer bin
      // packer.addArray(input.slice(2)); // Adding to the new bin
  
      packer.bins.forEach( bin => {
        console.log(`fl: ${fl}::otmz_maxrectsPacker bin[${i++}].rects: \n`, bin/*.rects*/);
      })
// Reuse packer
      /*
       let bins = packer.save();
   
       packer.load(bins);
       packer.addArray(input);
       */
  
      let bins = packer.bins;
      return res.json({ success: true, message: 'Otimização processada!!', bins });
    },
    // </editor-fold>//GEN-END:otmz
  }
  
}


