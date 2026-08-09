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
      
      async itensEtiquetas(req, res, next){
        let pvSTR='api_barcode.itensEtiquetas',objErr;
        
        try       {
          await api_MD
            .api_barcode
            .itensEtiquetas(req)
            .then( data => {
              return data;
            } )
            .catch( err => {
              console.log(`err:`, err)
              res.status(200).send(objErr);
            });
        }
        catch(err){
          console.log(`err:`, err)
          res.status(200).send(objErr);
        }
      },
      
      async updBC(req, res, next){
        let pvSTR='api_barcode.updBC',pvNERR=nERR+18000,objErr,
          bCod = (req.query?.bcCode ?? (req.body?.bcCode ?? (req.json?.bcCode ?? null))),
          oMsg = {usr: req.session.user.nom_usu},
          obj  = { CodEtiqueta: bCod };
        let socketUSER = `sktRoom_USER_${req.session.user.cod_usu}`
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
                io.to(socketUSER)
                  .emit(`info_BCode_READ_OK`, oMsg)
                res.status(200).send(data)
              }
              else                       {
                objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'info_BCode_CodeNOTFOUND', bCod: bCod}, req)
                console.log(`io.emit(info_BCode_CodeNOTFOUND)`)
                io.to(socketUSER)
                  .emit(`info_BCode_CodeNOTFOUND`, objErr)
                //logg.warn( `pvSTR_${pvSTR}.${nERR+19}`, objErr )
                res.status(200).send(objErr);
              }
            })
            .catch( err => {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+20, err, req)
              console.log(`io.emit(info_BCode_READ_KO)`)
              io.to(socketUSER)
                .emit(`info_BCode_READ_KO`, objErr )
              //logg.error( `pvSTR_${pvSTR}.${nERR+29}`, objErr )
              res.status(200).send(objErr);
            });
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+90, err, req)
          console.log(`io.emit(info_BCode_READ_KO try.catch)`)
          io.to(socketUSER)
            .emit(`info_BCode_READ_KO`, objErr )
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
      let socketUSER = `sktRoom_USER_${req.session.user.cod_usu}`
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
            io.to(socketUSER)
              .emit(`info_FormaPGtoItn_DEL_${(data.affectedRows!==0)?'OK':'KO'}`, data)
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
      let socketUSER = `sktRoom_USER_${req.session.user.cod_usu}`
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
            io.to(socketUSER)
              .emit((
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
        let socketUSER = `sktRoom_USER_${req.session.user.cod_usu}`;
        let pvSTR='formIO.set',pvNERR=nERR+17000,objErr;
        await api_MD
          .formIO
          .set(req)
          .then( data => {
            if (data) {
              data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
              io.to(socketUSER)
                .emit((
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
      let socketUSER = `sktRoom_USER_${req.session.user.cod_usu}`;
      let pvSTR='FormioSCHEMA_SET',pvNERR=nERR+17000,objErr;
      await api_MD
        .FormioSCHEMA_SET(req)
        .then( data => {
          if (data) {
            data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
            io.to(socketUSER)
              .emit((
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
  
    // <editor-fold defaultstate="collapsed" desc="... OTIMIZAÇÃO"> //GEN-BEGIN:OTIMIZAÇÃO
    prj      :{
      create : async function(req, res){
        let socketUSER = `sktRoom_USER_${req.session.user.cod_usu}`;
        let objErr, pvNERR=nERR + 10000, pvSTR='prj.create',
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
          api_MD.prj
             .create(req, obj)
             .then(data => {
               obj            = Object.assign({},{cod_ped: data.insertId}, obj)
               oMsg.obj       = obj;
               data.cod_usu   = req.session.user.cod_usu;
               if(data.affectedRows===1){
                 data.obj       = obj
                 io.to(socketUSER)
                   .emit(`info_pvNERR_ADD_OK`, oMsg)
                 res.status(200).send(data);
               }
               else                     {
                 objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+100, { errMessage:'Erro ao processar a solicitação!'}, req)
                 io.to(socketUSER)
                   .emit(`info_PRJ_ADD_KO`, objErr)
                 logg.warn( `${fl}.${pvSTR}.${pvNERR+190}`, objErr )
                 res.status(200).send(objErr);
               }
             })
             .catch(err => {
               objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+200, err, req)
               io.to(socketUSER)
                 .emit(`info_PRJ_ADD_KO`, objErr )
               logg.error( `${fl}.${pvSTR}.${pvNERR+290}`, objErr ) /** Este erro já foi logado na função de execução no BD */
               res.status(200).send(objErr);
             });
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+900, err, req)
          io.to(socketUSER)
            .emit(`info_PRJ_ADD_KO`, objErr )
          logg.error( `${fl}.${pvSTR}.${pvNERR+990}`, objErr )
          res.status(200).send(objErr);
        }
      },
    
      read   : async function(req, res){
        let objErr, pvNERR=nERR+2000, pvSTR='prj.read',
          isMsAccess = (req.query?.isMsAccess ?? (req.body?.isMsAccess ?? (req.params.isMsAccess ?? false))),
          id         = (req.query?.id         ?? (req.body?.id         ?? (req.json?.id          ?? null))),
          allCols    = (req.query?.ALL_COLS   ?? (req.body?.ALL_COLS   ?? null));
        try       {
          // console.log(`${fl}::${pvSTR}:id: ${id}; body: ${JSON.stringify(req.body)}`);
          api_MD.prj
             .read(id, allCols, isMsAccess)
             .then(data => {
               if (data) {
                 data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
                 res.json( data );
               }
               else      {
                 objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+100, { errMessage:'Erro ao processar a solicitação!'}, req)
                 logg.warn( `${fl}.${pvSTR}.${pvNERR+190}`, objErr )
                 res.status(200).send(objErr);
               }
             })
             .catch(err => {
               objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+200, err, req)
               logg.error( `${fl}.${pvSTR}.${pvNERR+290}`, objErr )
               res.status(200).send(objErr);
             });
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+900, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+990}`, objErr )
          res.status(200).send(objErr);
        }
      },
    
      update : async function(req, res){
        let socketUSER = `sktRoom_USER_${req.session.user.cod_usu}`;
        let objErr, pvNERR=nERR+3000, pvSTR='prj.update',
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
          api_MD.prj
             .update(obj, id, fUpd)
             .then(data       => {
               obj            = Object.assign({},{cod_ped: id}, obj)
               oMsg.obj       = obj;
               data.cod_usu   = req.session.user.cod_usu;
               if(data.affectedRows === 1||(fUpd)){
                 data.obj       = obj
                 io.to(socketUSER)
                   .emit(`info_PRJ_UPD_OK`, oMsg)
                 res.status(200).send(data)
               }
               else                       {
                 // console.log(`fl: ${fl}.${pvSTR} data 10.0:`, data)
                 objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+100, { errMessage:'Erro ao processar a solicitação!'}, req)
                 io.to(socketUSER)
                   .emit(`info_PRJ_UPD_KO`, objErr)
                 logg.warn( `${fl}.${pvSTR}.${pvNERR+190}`, objErr )
                 res.status(200).send(objErr);
               }
             })
             .catch(async err => {
               // console.log(`fl: ${fl}.${pvSTR} data 20.0:`, err)
               objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+200, err, req)
               io.to(socketUSER)
                 .emit(`info_PRJ_UPD_KO`, objErr )
               logg.error( `${fl}.${pvSTR}.${pvNERR+290}`, objErr ) /** Este erro já foi logado na função de execução no BD */
               res.status(200).send(objErr);
             });
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+900, err, req)
          io.to(socketUSER)
            .emit(`info_PRJ_UPD_KO`, objErr )
          logg.error( `${fl}.${pvSTR}.${pvNERR+990}`, objErr )
          res.status(200).send(objErr);
        }
      },
    
      delete : async function(req, res){
        let socketUSER = `sktRoom_USER_${req.session.user.cod_usu}`;
        let objErr, pvNERR = nERR+4000, pvSTR='prj.delete',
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
          api_MD.prj
             .delete( id, fDel )
             .then(data => {
               obj            = Object.assign({},{cod_ped: id}, obj)
               oMsg.obj       = obj;
               data.cod_usu   = req.session.user.cod_usu;
               if(data.affectedRows === 1){
                 data.obj       = obj
                 io.to(socketUSER)
                   .emit(`info_${ioName}_DEL_OK`, oMsg)
                 res.status(200).send(data);
               }
               else                       {
                 objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+100, { sqlMessage:"Não foi possível executar!<br><br>Verifique informações dependentes do registro selecionado."}, req)
                 io.to(socketUSER)
                   .emit(`info_PRJ_DEL_KO`, objErr)
                 logg.warn( `${fl}.${pvSTR}.${pvNERR+190}`, objErr )
                 res.status(200)//.send(objErr);
               }
             })
             .catch(err => {
               objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
               io.to(socketUSER)
                 .emit(`info_PRJ_DEL_KO`, objErr)
               logg.error( `${fl}.${pvSTR}.${pvNERR+290}`, objErr )
               res.status(200).send(objErr);
             });
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+900, err, req)
          io.to(socketUSER)
            .emit(`info_PRJ_DEL_KO`, objErr )
          logg.error( `${fl}.${pvSTR}.${pvNERR+990}`, objErr )
          res.status(200).send(objErr);
        }
      },
    },
    prj_itn  :{
      /**
       * TODO: Falta acertos finais
       * @param req
       * @param res
       * @returns {Promise<void>}
       */
      create : async function(req, res){
        let socketUSER = `sktRoom_USER_${req.session.user.cod_usu}`;
        let objErr, pvNERR=nERR + 10000, pvSTR='prj_itn.create',
          oMsg = {usr: req.session.user.nom_usu},
          obj  = {
            //cod_peditn
            cod_ped: req.body.cod_ped,
            st_item:req.body.st_item,
            cod_itemCC:req.body.cod_itemCC,
            qtd_item:req.body.qtd_item,
            w_item:req.body.w_item,
            h_item:req.body.h_item,
            dsc_item:req.body.dsc_item,
            n_ap:req.body.n_ap,
            cod_mat:req.body.cod_mat,
            n_pos:req.body.n_ap,
            binary_proc:req.body.binary_proc
          }
        ;
        try       {
          // logg.info(`${fl}::${pvSTR}; obj: ${JSON.stringify(obj)}`);
          api_MD.prj_itn
             .create(obj)
             .then(data => {
               // console.log(`fl:${fl}.${pvSTR}, retorno do MariaDB:`, data);
               obj            = Object.assign({},{cod_ped: data.insertId}, obj)
               oMsg.obj       = obj;
               data.cod_usu   = req.session.user.cod_usu;
               if(data.affectedRows===1){
                 data.obj       = obj
                 io.to(socketUSER)
                   .emit(`info_PRJITN_ADD_PEDITN_OK`, {codIOTM: obj.codIOTM, codPEDITN: data.insertId})
                 res.status(200).send(data);
               }
               else                     {
                 objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+100, { errMessage:'Erro ao processar a solicitação!'}, req)
                 io.to(socketUSER)
                   .emit(`info_PRJITN_ADD_KO`, objErr)
                 logg.warn( `${fl}.${pvSTR}.${pvNERR+190}`, objErr )
                 res.status(200).send(objErr);
               }
             })
             .catch(err => {
               objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+200, err, req)
               io.to(socketUSER)
                 .emit(`info_PRJITN_ADD_KO`, objErr )
               logg.error( `${fl}.${pvSTR}.${nERR+290}`, objErr ) /** Este erro já foi logado na função de execução no BD */
               res.status(200).send(objErr);
             });
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+900, err, req)
          io.to(socketUSER)
            .emit(`info_PRJITN_ADD_KO`, objErr )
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
        let objErr, pvNERR=nERR+2000, pvSTR='prj_itn.read',
          isMsAccess = (req.query?.isMsAccess ?? (req.body?.isMsAccess ?? (req.params.isMsAccess ?? false))),
          id         = (req.query?.id         ?? (req.body?.id         ?? (req.json?.id          ?? null))),
          pID        = (req.query?.pID        ?? (req.body?.pID        ?? (req.json?.pID         ?? null))),
          allCols    = (req.query?.ALL_COLS   ?? (req.body?.ALL_COLS   ?? null));
        try{
          console.log(`${fl}::${pvSTR}; id: ${id}; pID: ${pID}; body: ${JSON.stringify(req.body)}`);
          api_MD.prj_itn
             .read(id, pID, allCols, isMsAccess)
             .then(data => {
               if (data) {
                 data = Object.assign({},{success:(data.length>0), data: data})
                 console.log(`Lista dos itens do projeto ${pID}:`, data)
                 res.json( data );
               }
               else      {
                 objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+100, { errMessage:'Erro ao processar a solicitação!'}, req)
                 logg.warn( `${fl}.${pvSTR}.${nERR+190}`, objErr )
                 res.status(200).send(objErr);
               }
             })
             .catch(err => {
               objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+200, err, req)
               logg.error( `${fl}.${pvSTR}.${pvNERR+290}`, objErr )
               res.status(200).send(objErr);
             });
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+900, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+990}`, objErr )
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
        let socketUSER = `sktRoom_USER_${req.session.user.cod_usu}`;
        let objErr, pvNERR=nERR+3000, pvSTR='prj_itn.update',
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
          api_MD.prj_itn
             .update(obj, id, fUpd)
             .then(data       => {
               obj            = Object.assign({},{cod_ped: id}, obj)
               oMsg.obj       = obj;
               data.cod_usu   = req.session.user.cod_usu;
               if(data.affectedRows === 1||(fUpd)){
                 data.obj       = obj
                 io.to(socketUSER)
                   .emit(`info_PRJITN_UPD_OK`, oMsg)
                 res.status(200).send(data)
               }
               else                       {
                 // console.log(`fl: ${fl}.${pvSTR} data 10.0:`, data)
                 objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+100, { errMessage:'Erro ao processar a solicitação!'}, req)
                 io.to(socketUSER)
                   .emit(`info_PRJITN_UPD_KO`, objErr)
                 logg.warn( `${fl}.${pvSTR}.${pvNERR+190}`, objErr )
                 res.status(200).send(objErr);
               }
             })
             .catch(async err => {
               // console.log(`fl: ${fl}.${pvSTR} data 20.0:`, err)
               objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+200, err, req)
               io.to(socketUSER)
                 .emit(`info_PRJITN_UPD_KO`, objErr )
               logg.error( `${fl}.${pvSTR}.${pvNERR+290}`, objErr ) /** Este erro já foi logado na função de execução no BD */
               res.status(200).send(objErr);
             });
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+900, err, req)
          io.to(socketUSER)
            .emit(`info_PRJITN_UPD_KO`, objErr )
          logg.error( `${fl}.${pvSTR}.${pvNERR+990}`, objErr )
          res.status(200).send(objErr);
        }
      },
      /**
       * TODO: Falta acertos finais
       * @param req
       * @param res
       * @returns {Promise<void>}
       */
      delete : async function(req, res){
        let objErr, pvNERR = nERR+4000, pvSTR='prj_itn.delete',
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
          api_MD.prj_itn
             .delete( id, fDel )
             .then(data => {
               obj            = Object.assign({},{cod_ped: id}, obj)
               oMsg.obj       = obj;
               data.cod_usu   = req.session.user.cod_usu;
               if(data.affectedRows === 1){
                 data.obj       = obj
                 io.to(socketUSER)
                   .emit(`info_PRJITN_DEL_OK`, oMsg)
                 res.status(200).send(data);
               }
               else                       {
                 objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+100, { sqlMessage:"Não foi possível executar!<br><br>Verifique informações dependentes do registro selecionado."}, req)
                 io.to(socketUSER)
                   .emit(`info_PRJITN_DEL_KO`, objErr)
                 logg.warn( `${fl}.${pvSTR}.${pvNERR+190}`, objErr )
                 res.status(200)//.send(objErr);
               }
             })
             .catch(err => {
               objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
               io.to(socketUSER)
                 .emit(`info_PRJITN_DEL_KO`, objErr)
               logg.error( `${fl}.${pvSTR}.${pvNERR+290}`, objErr )
               res.status(200).send(objErr);
             });
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+900, err, req)
          io.to(socketUSER)
            .emit(`info_PRJITN_DEL_KO`, objErr )
          logg.error( `${fl}.${pvSTR}.${pvNERR+990}`, objErr )
          res.status(200).send(objErr);
        }
      },
    
    },
  
    etiquetas: {
      create : async function(req, res){
        let
          objErr, pvNERR = nERR + 9000, pvSTR = 'etiquetas.create',
          oMsg = {usr: req.session.user.nom_usu},
          obj = req.body;
        // console.log(`${fl}::${pvSTR}; req.body:`, req.body);
        try       {
          api_MD
            .etiquetas
            .create(req, obj)
            .then(data => {
              console.log(`${fl}::${pvSTR}; data: `, data);
              obj = Object.assign({}, { cod_mont: data.insertId ?? 0 }, obj )
              oMsg.obj = obj;
              data.cod_usu = req.session.user.cod_usu;
              if(data.insertId){
                data = { success: true, ...obj}
                res.status(200).send(data);
              }
              else            {
                objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR + 100, {errMessage: 'Erro ao processar a solicitação!'}, req)
                logg.warn(`${fl}.${pvSTR}.${pvNERR + 190}`, objErr)
                res.status(200).send(objErr);
              }
            })
            .catch(err => {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR + 200, err, req)
              logg.error(`${fl}.${pvSTR}.${nERR + 290}`, objErr) // Este erro já foi logado na função de execução no BD
              res.status(200).send(objErr);
            });
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR + 900, err, req)
          logg.error(`${fl}.${pvSTR}.${pvNERR + 990}`, objErr)
          res.status(200).send(objErr);
        }
      },
    },
    grpEtq   :{
      
      async create(req, res, next){
        let pvSTR='grpEtq.create',pvNERR=nERR+24000,objErr;
        console.log(`\nfl:${fl}.${pvSTR} req.body:`, req.body)
        await api_MD
          .grpEtq.create(req)
          .then( data => {
            if (data) {
              // console.log(`\nfl:${fl}.${pvSTR} data[A0]:`, data)
              data = Object.assign({},{success:((data[0]?.length??0)>0)},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
              res.json(data);
            }
            else      {
              // console.log(`\nfl:${fl}.${pvSTR} data[B0]:`, data)
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
              logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
              res.status(200).send(objErr);
            }
          } )
          .catch( err => {
            console.log(`\nMariaDB.${pvSTR} data[C0]:`, err)
            objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
            logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
            res.status(200).send(objErr);
          } )
      },
      
      async read(req, res, next) {
        let pvSTR = 'grpEtq.read', pvNERR = nERR + 24000, objErr;
        try {
          const data = await
            api_MD.grpEtq.read(req)
          
          if (data) {
            return res.json({ success: (data.length>0), ...data[0] });
          } else {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR + 10, { errMessage: 'Erro ao processar a solicitação!' }, req);
            logg.warn(`${fl}.${pvSTR}.${pvNERR + 10}`, objErr);
            return res.status(400).send(objErr); // Mudado para 400 (Bad Request) ou o status de erro adequado
          }
          
        } catch (err) {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR + 20, err, req);
          logg.error(`${fl}.${pvSTR}.${pvNERR + 20}`, objErr);
          return res.status(500).send(objErr); // Mudado para 500 (Server Error)
        }
      },
      
    },
  
    mat      :{
    
      async create(req, res, next){
        let pvSTR='mat.create',pvNERR=nERR+24000,objErr;
        console.log(`\nfl:${fl}.${pvSTR} req.body:`, req.body)
        await api_MD
          .mat.create(req)
          .then( data => {
            if (data) {
              // console.log(`\nfl:${fl}.${pvSTR} data[A0]:`, data)
              data = Object.assign({},{success:((data[0]?.length??0)>0)},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
              res.json(data);
            }
            else      {
              // console.log(`\nfl:${fl}.${pvSTR} data[B0]:`, data)
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
              logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
              res.status(200).send(objErr);
            }
          } )
          .catch( err => {
            console.log(`\nMariaDB.${pvSTR} data[C0]:`, err)
            objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
            logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
            res.status(200).send(objErr);
          } )
      },
    
      async read(req, res, next) {
        let pvSTR = 'mat.read', pvNERR = nERR + 24000, objErr;
        try {
          const data = await
            api_MD.mat.read(req)
          
          if (data) {
            return res.json({ success: (data.length>0), ...data[0] });
          } else {
            objErr = vtCONST.getErrMsg(fl, pvSTR, nERR + 10, { errMessage: 'Erro ao processar a solicitação!' }, req);
            logg.warn(`${fl}.${pvSTR}.${pvNERR + 10}`, objErr);
            return res.status(400).send(objErr); // Mudado para 400 (Bad Request) ou o status de erro adequado
          }
        
        } catch (err) {
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR + 20, err, req);
          logg.error(`${fl}.${pvSTR}.${pvNERR + 20}`, objErr);
          return res.status(500).send(objErr); // Mudado para 500 (Server Error)
        }
      },
    
    },
    matwh    :{
      
      async create(req, res, next){
        let pvSTR='matwh.create',pvNERR=nERR+24000,objErr;
        await api_MD
          .matwh.create(req)
          .then( data => {
            if (data) {
              // console.log(`\nMariaDB.${pvSTR} data[A1]:`, data.affectedRows, data.insertId)
              data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
              res.json(data);
            }
            else      {
              // console.log(`\nMariaDB.${pvSTR} data[B1]:`, data)
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
              logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
              res.status(200).send(objErr);
            }
          } )
          .catch( err => {
            console.log(`MariaDB return err:`, err)
            objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
            logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
            res.status(200).send(objErr);
          } )
      },
      async read(req, res, next){
        let pvSTR='matwh.read',pvNERR=nERR+24000,objErr;
        await api_MD
          .matwh.read(req)
          .then( data => {
            if (data) {
              // console.log(`\nMariaDB.${pvSTR} data[A2]:`, data)
              data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
              res.json(data);
            }
            else      {
              // console.log(`\nMariaDB.${pvSTR} data[B2]:`, data)
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+10, { errMessage:'Erro ao processar a solicitação!'}, req)
              logg.warn( `${fl}.${pvSTR}.${pvNERR+10}`, objErr )
              res.status(200).send(objErr);
            }
          } )
          .catch( err => {
            console.log(`MariaDB return err:`, err)
            objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
            logg.error( `${fl}.${pvSTR}.${pvNERR+20}`, objErr )
            res.status(200).send(objErr);
          } )
      },
      
    },
    mont     : {
  
      create: async function(req, res){
        let
          objErr, pvNERR = nERR + 10000, pvSTR = 'mont.create',
          oMsg = {usr: req.session.user.nom_usu},
          obj = req.body;
        // console.log(`${fl}::${pvSTR}; req.body:`, req.body);
        try       {
          api_MD
            .mont
            .create(req, obj)
            .then(data => {
              console.log(`${fl}::${pvSTR}; data: `, data);
              obj = Object.assign({}, { cod_mont: data.insertId ?? 0 }, obj )
              oMsg.obj = obj;
              data.cod_usu = req.session.user.cod_usu;
              if(data.insertId){
                data = { success: true, ...obj}
                res.status(200).send(data);
              }
              else            {
                objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR + 100, {errMessage: 'Erro ao processar a solicitação!'}, req)
                logg.warn(`${fl}.${pvSTR}.${pvNERR + 190}`, objErr)
                res.status(200).send(objErr);
              }
            })
            .catch(err => {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR + 200, err, req)
              logg.error(`${fl}.${pvSTR}.${nERR + 290}`, objErr) // Este erro já foi logado na função de execução no BD
              res.status(200).send(objErr);
            });
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR + 900, err, req)
          logg.error(`${fl}.${pvSTR}.${pvNERR + 990}`, objErr)
          res.status(200).send(objErr);
        }
      },
  
      read: async function(req, res){
        let objErr, pvNERR = nERR + 2000, pvSTR = 'mont.read',
          id = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null))),
          allCols = (req.query?.ALL_COLS ?? (req.body?.ALL_COLS ?? null));
        try       {
          api_MD
            .mont
            .read(id, allCols)
            .then(data => {
              if(data){
                data =
                  Object.assign({}, {success: true}, ((parseInt(req.query?.arrDT ?? 0) === 0) ? data : {data: data}))
                res.json(data);
              }
              else    {
                objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR + 100, {errMessage: 'Erro ao processar a solicitação!'}, req)
                logg.warn(`${fl}.${pvSTR}.${pvNERR + 190}`, objErr)
                res.status(200).send(objErr);
              }
            })
            .catch(err => {
              objErr = vtCONST.getErrMsg(fl, pvSTR, nERR + 200, err, req)
              logg.error(`${fl}.${pvSTR}.${nERR + 290}`, objErr)
              res.status(200).send(objErr);
            });
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR + 900, err, req)
          logg.error(`${fl}.${pvSTR}.${pvNERR + 990}`, objErr)
          res.status(200).send(objErr);
        }
      },
  
      update : async function(req, res){
        let objErr, pvNERR = nERR + 3000, pvSTR='mont.update',
          id   = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null))),
          fUpd = (req.query?.forceUPD??false),
          oMsg = {usr: req.session.user.nom_usu},
          obj  = req.body
        ;
        try       {
          api_MD.otmz
             .update(obj, id, fUpd)
             .then(data => {
               obj            = Object.assign({},{cod_ped: id}, obj)
               oMsg.obj       = obj;
               data.cod_usu   = req.session.user.cod_usu;
               if(data.affectedRows === 1||(fUpd)){
                 data.obj       = obj
                 res.status(200).send(data)
               }
               else                       {
                 objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+100, { errMessage:'Erro ao processar a solicitação!'}, req)
                 logg.warn( `${fl}.${pvSTR}.${pvNERR+190}`, objErr )
                 res.status(200).send(objErr);
               }
             })
             .catch(async err => {
               objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+200, err, req)
               logg.error( `${fl}.${pvSTR}.${pvNERR+290}`, objErr ) /** Este erro já foi logado na função de execução no BD */
               res.status(200).send(objErr);
             });
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+900, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+990}`, objErr )
          res.status(200).send(objErr);
        }
      },
  
      delete : async function(req, res){
        let objErr, nERR = pvNERR+4000, pvSTR='mont.delete',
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
          api_MD.otmz
             .delete( id, fDel )
             .then(data => {
               obj            = Object.assign({},{cod_ped: id}, obj)
               oMsg.obj       = obj;
               data.cod_usu   = req.session.user.cod_usu;
               if(data.affectedRows === 1){
                 data.obj       = obj
                 res.status(200).send(data);
               }
               else                       {
                 objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+100, { sqlMessage:"Não foi possível executar!<br><br>Verifique informações dependentes do registro selecionado."}, req)
                 logg.warn( `${fl}.${pvSTR}.${nERR+190}`, objErr )
                 res.status(200)//.send(objErr);
               }
             })
             .catch(err => {
               objErr = vtCONST.getErrMsg(fl, pvSTR, nERR+20, err, req)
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
    },
    mont_itn :{
      create : async function(req, res){
        let objErr, pvNERR = nERR + 10000, pvSTR='mont_itn.create',
          oMsg = {usr: req.session.user.nom_usu},
          obj  = {
            cod_mont       : req.body.cod_mont,
            TipItem        : req.body.TipItem,
            x              : req.body.x,
            y              : req.body.y,
            l              : req.body.l,
            h              : req.body.h,
            Idt_rotacionado: req.body.Idt_rotacionado,
            num_ordem      : req.body.num_ordem,
            cod_peditn     : req.body.cod_peditn,
            cod_pcpitn     : req.body.cod_pcpitn
          }
        ;
        try       {
          // logg.info(`${fl}::${pvSTR}; obj: ${JSON.stringify(obj)}`);
          api_MD.mont_itn
             .create(obj)
             .then(data => {
               obj            = Object.assign({},{cod_ped: data.insertId}, obj)
               oMsg.obj       = obj;
               data.cod_usu   = req.session.user.cod_usu;
               if(data.affectedRows===1){
                 data.obj       = obj
                 res.status(200).send(data);
               }
               else                     {
                 objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+100, { errMessage:'Erro ao processar a solicitação!'}, req)
                 logg.warn( `${fl}.${pvSTR}.${pvNERR+190}`, objErr )
                 res.status(200).send(objErr);
               }
             })
             .catch(err => {
               objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+200, err, req)
               logg.error( `${fl}.${pvSTR}.${pvNERR+290}`, objErr )
               res.status(200).send(objErr);
             });
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+900, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+990}`, objErr )
          res.status(200).send(objErr);
        }
      },
      read   : async function(req, res){
        let objErr, pvNERR = nERR + 2000, pvSTR='mont_itn.read',
          id         = (req.query?.id         ?? (req.body?.id         ?? (req.json?.id          ?? null))),
          pID        = (req.query?.pID        ?? (req.body?.pID        ?? (req.json?.pID         ?? null))),
          allCols    = (req.query?.ALL_COLS   ?? (req.body?.ALL_COLS   ?? null));
        try       {
          console.log(`${fl}::${pvSTR}; id: ${id}; pID: ${pID}; body: ${JSON.stringify(req.body)}`);
          api_MD.otmz_itn
             .read(id, pID, allCols, isMsAccess)
             .then(data => {
               if (data) {
                 data = Object.assign({},{success:true},((parseInt(req.query?.arrDT??0)===0) ? data : {data: data}))
                 res.json( data );
               }
               else      {
                 objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+100, { errMessage:'Erro ao processar a solicitação!'}, req)
                 logg.warn( `${fl}.${pvSTR}.${pvNERR+190}`, objErr )
                 res.status(200).send(objErr);
               }
             })
             .catch(err => {
               objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+200, err, req)
               logg.error( `${fl}.${pvSTR}.${pvNERR+290}`, objErr )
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
        let objErr, pvNERR = nERR + 3000, pvSTR='mont_itn.update',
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
          api_MD.otmz_itn
             .update(obj, id, fUpd)
             .then( data      => {
               obj            = Object.assign({},{cod_ped: id}, obj)
               oMsg.obj       = obj;
               data.cod_usu   = req.session.user.cod_usu;
               if(data.affectedRows === 1||(fUpd)){
                 data.obj       = obj
                 res.status(200).send(data)
               }
               else                               {
                 // console.log(`fl: ${fl}.${pvSTR} data 10.0:`, data)
                 objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+100, { errMessage:'Erro ao processar a solicitação!'}, req)
                 logg.warn( `${fl}.${pvSTR}.${pvNERR+190}`, objErr )
                 res.status(200).send(objErr);
               }
             })
             .catch(async err => {
               // console.log(`fl: ${fl}.${pvSTR} data 20.0:`, err)
               objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+200, err, req)
               logg.error( `${fl}.${pvSTR}.${pvNERR+290}`, objErr )
               res.status(200).send(objErr);
             });
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+900, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+990}`, objErr )
          res.status(200).send(objErr);
        }
      },
      delete : async function(req, res){
        let objErr, nERR = pvNERR+4000, pvSTR='mont_itn.delete',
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
          api_MD.otmz_itn
             .delete( id, fDel )
             .then(data => {
               obj            = Object.assign({},{cod_ped: id}, obj)
               oMsg.obj       = obj;
               data.cod_usu   = req.session.user.cod_usu;
               if(data.affectedRows === 1){
                 data.obj       = obj
                 res.status(200).send(data);
               }
               else                       {
                 objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+100, { sqlMessage:"Não foi possível executar!<br><br>Verifique informações dependentes do registro selecionado."}, req)
                 logg.warn( `${fl}.${pvSTR}.${pvNERR+190}`, objErr )
                 res.status(200)//.send(objErr);
               }
             })
             .catch(err => {
               objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
               logg.error( `${fl}.${pvSTR}.${pvNERR+290}`, objErr )
               res.status(200).send(objErr);
             });
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+900, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+990}`, objErr )
          res.status(200).send(objErr);
        }
      },
    },
    // </editor-fold>//GEN-END:OTIMIZAÇÃO
    
    // <editor-fold defaultstate="collapsed" desc="... PCP"> //GEN-BEGIN:PCP
    
    pcp      :{
      create : async function(req, res, net){
        let pvSTR='pcp_create',pvNERR=nERR+22000,objErr;
        /** em implementação ... */
      },
      read   : async function(req, res, next){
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
      delete : async function(req, res){
        let objErr, pvNERR = nERR+4000, pvSTR='mont_itn.delete',
          id   = (req.query?.id ?? (req.body?.id ?? (req.json?.id ?? null))),
          fDel = (req.query?.forceDEL??false),
          oMsg = {usr: req.session.user.nom_usu},
          obj  = req.body
        ;
        try       {
          // console.log(`${fl}::${pvSTR}:id: ${id}; obj: ${JSON.stringify(obj)}; body: ${JSON.stringify(req.body)}`)
          api_MD
            .pcp
            .delete( id, fDel )
            .then(data => {
              obj            = Object.assign({},{idpcp: id}, obj)
              oMsg.obj       = obj;
              data.cod_usu   = req.session.user.cod_usu;
              if(data.affectedRows === 1){
                data.obj       = obj
                res.status(200).send(data);
              }
              else                       {
                objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+100, { sqlMessage:"Não foi possível executar!<br><br>Verifique informações dependentes do registro selecionado."}, req)
                logg.warn( `${fl}.${pvSTR}.${pvNERR+190}`, objErr )
                res.status(200)//.send(objErr);
              }
            })
            .catch(err => {
              objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
              logg.error( `${fl}.${pvSTR}.${pvNERR+290}`, objErr )
              res.status(200).send(objErr);
            });
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+900, err, req)
          logg.error( `${fl}.${pvSTR}.${pvNERR+990}`, objErr )
          res.status(200).send(objErr);
        }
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
        // buscar as chapas[chpW, chpH, chpQTD] na base de dados
        chapas  : [/*[3600, 2400], */[3400, 2400]/*, [3210, 2200], [2750, 1830], [2200, 2100]*/],
        // buscar a informação de BORDA da peça (acréscimo de desbaste)
        border  :0,
        async packerOtmz(req, res, next){
          let socketUSER = `sktRoom_USER_${req.session.user.cod_usu}`;
          let hrStart = new Date(new Date().getTime()-(3*3600000)).toISOString().replace('T', ' ');
          try       {
  
            let options = { noOptions  : 1 }, forceROT = false;
  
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
              input = [], chpTOT = 0, itnTOT = 0, mat = [], iFlx = 0;
            // </editor-fold>//GEN-END:LocalVariables
  
            console.log(`\n\nactionCod:${actionCod} ==> otimiza.packerOtmz(idPROJ:${idPROJ}, idMONT:${idMONT}, iORDER:${iORDER}, idPROD:${idPROD})`)
            if ( actionCod === 3 ){
              await api_MD//(require('./../otimiza/otmz.model.js')(io))
                .pcp.otimiza
                .getCutPlanDefinitions(idPROJ, idMONT, iORDER, idPROD)
                .then(async data => {
                  // vetor de ítens para montagens JÁ CALCULADOS NO CORTECERTO
                  if(data.length){
                    /** {
                      "success": true,
                      "info": {"sawWidth": 0, "idPROJ": 0, "codPROD": 0, "aprov": 80.31, "chpTOT": 5, "itnTOT": 472, "m2Chapas": 465085500, "m2Cortes": 373511891},
                      "mapas": [
                        {"index": 1, "sawWidth": 0, "_dirty": 3, "maxWidth": 3600, "maxHeight": 2400, "padding": 0,
                          "rects": [
                            {"iORD": 86, "width": 3000, "height": 1187, "name": "PATRIMAR FLEM", "codIOTM": 1225, "itnOrd": 1, "data": {"dsc": "CALC-551_P08", "mat": "CR.I.T.10", "codPRD": "4471", "qtd": 1}, "x": 0, "y": 0, "rot": false},
                            {"iORD": 64, "width": 1915, "height": 578, "name": "EDILSON -", "codIOTM": 1203, "itnOrd": 1, "data": {"dsc": "CALC-565", "mat": "CR.I.T.8 MM", "codPRD": "4415", "qtd": 1}, "x": 3000, "y": 0, "rot": false}
                          ],"width": 3578, "height": 2352, "border": 0, "m2Chapa": 8640000, "m2Itens": 8162870, "p_aprov": 0.9448, "Step": 100001, "Chapa": "3600 x 2400", "Qtd": 1},
                      ]}*/
                    let
                      idPED=0, idMNT=0, qLNs = data.length;
                    for( let ln=0; ln<qLNs; ln++ ){
                      if(data[ln].cod_ped!==idPED){
                        idPROJ = data[ln].cod_ped
                        idPROD = data[ln].codPRD
                      }
                      if(data[ln].idx !== idMNT)  {
                        idMNT = data[ln].idx
                        chpTOT += data[ln].qtdMONT
                        if(mat.indexOf(data[ln].mat) === - 1) mat.push(data[ln].mat)
                        let mapa={
                          index    : (idMNT-1), //sIdx: `${(idMNT)} [${data[ln].iORDER}/${data[ln].qtdMONT}]`,
                          sawWidth : this.sawWidth,
                          _dirty   : 0,
                          numMONT  : data[ln].numMONT,
                          codPROD  : data[ln].codPRD,
                          Chapa    : `${data[ln].maxWidth} x ${data[ln].maxHeight}`,
                          Qtd      : data[ln].qtdMONT,
                          maxWidth : data[ln].maxWidth,
                          maxHeight: data[ln].maxHeight,
                          padding  : 0,
                          rects    : [],
                          width    : data[ln].maxWidth,
                          height   : data[ln].maxHeight,
                          border   : 0,
                          p_aprov  : data[ln].p_aprov/100,
                          Step: 1,
                        };
                        mapa.m2Chapa = (data[ln].maxWidth * data[ln].maxHeight)
                        mapa.m2Itens = 0
                        while (idMNT === data[ln]?.idx??-1) {
                          itnTOT += data[ln].qtdMONT
                          mapa.m2Itens += (data[ln].width * data[ln].height)
                          mapa.rects.push(
                            {
                              numMONT    : mapa.numMONT,
                              ordMAPA    : idMNT,
                              ordPECA    : mapa.rects.length+1,
                              codIOTM    : data[ln].codIOTM,
                              iORD       : data[ln].iORD,
                              itnOrd     : data[ln].itnOrd,
                              width      : data[ln].width,
                              height     : data[ln].height,
                              name       : data[ln].name,
                              data       : {
                                dsc: data[ln].dsc,
                                mat: data[ln].mat,
                                codPRD: idPROD,
                                qtd: data[ln].qtd,
                                hrBaixa: data[ln].hrBaixa ?? new Date(new Date().getTime()-(3600000*3)).toISOString().replace('T', ' ').substr(0,19)
                              },
                              x          : data[ln].x,
                              y          : data[ln].y,
                              rot        : (data[ln].rot!==0),
                              status     : data[ln].status/*===0?1:data[ln].status*/,
                              CodEtiqueta: (( actionCod === 3 )? data[ln].CodEtiqueta : data[ln].codIOTM),
                            }
                          )
                          if ( ln < (qLNs-1) ){
                            if(data[ln + 1].idx !== idMNT) break;
                          }
                          ln++;
                        }
                        mapa.aprov = mapa.m2Itens / (mapa.maxWidth * mapa.maxHeight)
                        mapa._dirty  = mapa.rects.length
                        m2Chapas += (mapa.m2Chapa * mapa.Qtd)
                        m2Cortes += (mapa.m2Itens * mapa.Qtd)
                        resMaps.push(mapa)
                      }
                    }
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
            else                  {
              
              chpTOT = 0
              
              options = {
                smart        : true,
                pot          : false,
                square       : false,
                allowRotation: true,
                tag          : false,
                border       : this.border,
                logic        : 1 // Este foi o melhor aproveitamento obtido
              };
              
              // <editor-fold defaultstate="collapsed" desc="... Recupera dados"> //GEN-BEGIN:Recupera dados
              let itemFIND = -999, whereInLST = null;//'2135,2147,2146,2145,2144,2143,2142,2141,2140,2139,2138,2136,2150,2137,2148,2149,2159,2158,2157,2156,2155,2154,2153,2152,2151,1880,1882,1883,1907,1906,1881'
              //whereInLST = '4991,5058,6163, 6164'
              await api_MD
                .pcp.otimiza
                .getItensToOptimization(idPROJ, idPROD, true, whereInLST)
                .then(async data => { // vetor de ítens a posicionar buscar na base de dados...
                  if(data.length){
                    data.forEach((row, idx) => {
                      let itn = Object.assign(
                        {},
                        {
                          iORD       : idx+1,
                          codIOTM    : row.codIOTM,
                          codPRD     : row.codPRD,
                          width      : row.width,
                          height     : row.height,
                          name       : row.name,
                          itnOrd     : row.itnOrd,
                          data       : {dsc: row.dsc, mat: row.mat, codPRD: row.codPRD, qtd: row.qtd, codIOTM: row.codIOTM, status: 0},
                          x          : 0,
                          y          : 0,
                          rot        : 0,
                          // o item que entra para otimiza ainda não tem codEtiqueta,
                          // mas este codigo é requisito para a construção do mapaCorte, por isso coloquei o codIOTM
                          CodEtiqueta: (( actionCod === 3 )? row.CodEtiqueta : row.codIOTM),
                        },
                      )
                      itnTOT += parseInt(itn.data.qtd)
                      input.push(itn);
                      if(mat.indexOf(itn.data.mat) === - 1) mat.push(itn.data.mat)
                    })
                    /**
                     * enviar o input original para ser guardado no cliente, e facilitar o salvamento posterior
                     */
                    console.log(`enviando os dados para ${socketUSER}`)
                    await io.to( socketUSER ).emit('info_OTIMIZA_InputToSave', input);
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
              
              // <editor-fold defaultstate="collapsed" desc="... Processo de OTIMIZAÇÃO"> //GEN-BEGIN:Processo de OTIMIZAÇÃO
              while(flx){
    
                iFlx ++;
                while(iCHP > - 1){
                  step ++;
      
                  // <editor-fold defaultstate="collapsed" desc="... padronização dos itens para limpeza dos flags de uso anteriores no repasse para nova medida de chapa"> //GEN-BEGIN:padronização dos itens para limpeza dos flags de uso anteriores no repasse para nova medida de chapa
                  const inputLimpo = input.map(item => ({
                    codIOTM  : item.codIOTM,
                    codPROD  : item.codPRD,
                    iORD     : item.iORD,
                    itnOrd   : item.itnOrd,
                    width    : forceROT?item.height:item.width,
                    height   : forceROT?item.width:item.height,
                    name     : item.name,
                    data     : item.data,
                    wOrig    : item.width,
                    hOrig    : item.height,
                    preRotac : forceROT,
                  }));
                  inputLimpo.sort((a, b) => (b.width * b.height) - (a.width * a.height));
                  
                  let itemEncontrado = itemFIND>0 ? inputLimpo.find(item => item.codIOTM === itemFIND) : false;
                  if ( itemEncontrado ) console.log(`[   ➡️   ] passando pelo codIOTM ${itemFIND}: inputLimpo `)
                  // </editor-fold>//GEN-END:padronização dos itens para limpeza dos flags de uso anteriores no repasse para nova medida de chapa
      
                  // <editor-fold defaultstate="collapsed" desc="... Execução da otimização"> //GEN-BEGIN:Execução da otimização
                  await this
                    .getPacker(this.chapas[iCHP], options, inputLimpo)
                  // </editor-fold>//GEN-END:Execução da otimização
      
                  // <editor-fold defaultstate="collapsed" desc="... padronização de informações"> //GEN-BEGIN:padronização de informações
                  .then(async tMaps => {
                    let obj = [], i = 0;
                    /* complementando dados e eliminando montagens inválidas */
                    tMaps.forEach((mont, index) => {
                      let itemEncontrado = itemFIND > 0 ? mont.rects.find(item => item.codIOTM === itemFIND) : false;
                      if ( itemEncontrado ) console.log(`[  ➡️➡️️  ] uso identificado codIOTM ${itemFIND}: mnt index [${index}]`)
                      
                      if( mont.dirty ){
                        mont.codPROD = mont.rects[0].codPROD;
                        mont.m2Chapa = mont.maxWidth * mont.maxHeight;
                        mont.m2Itens = mont.rects.reduce((val, obj) => val + obj.width * obj.height, 0);
                        mont.p_aprov = Math.round(mont.m2Itens / mont.m2Chapa * 10000) / 10000;
                        if(mont.p_aprov >= effVal){                             // verificando aproveitamento mínimo...
                          /** eliminando variáveis que não teem utilização no pós-processo*/
                          delete mont.verticalExpand;
                          delete mont.options;
                          delete mont.stage;
                          delete mont.dirty;
                          delete mont.padding;
                          obj.push(mont);
                          if ( itemEncontrado ) console.log(`[ ➡️➡️➡️ ] adicionando mnt index [${index}]`)
                        }
                        else {
                          if ( itemEncontrado ) console.log(`[➡️ ➡️ ➡️] descartando uso em mnt index [${index}], mont.p_aprov: ${mont.p_aprov}`)
                        }
                        
                      }
                      else            {
                        if ( itemEncontrado ) {
                          console.log(`[➡️.➡️.➡️] descartando uso em mont.dirty [${mont.dirty}], mont:`, JSON.stringify(mont))
  
                          if(!mont.m2Itens || !mont.m2Chapa){
                            console.log(`[🛑 🛑🛑🛑 🛑] m2Itens: ${mont.m2Itens}, m2Chapa: ${mont.m2Chapa}`)
                          }
                        }
                      }
                      delete tMaps[index]
                    })
                    obj.forEach( (mont, k) => {
                      let itemEncontrado = itemFIND > 0 ? mont.rects.find(item => item.codIOTM === itemFIND) : false;
                      if ( itemEncontrado ) console.log(`[➡️➡️ ➡️➡️] passando pelo codIOTM ${itemFIND}: mnt k [${k}]`)
                    })
                    return await this.bubbleSort(obj, 'p_aprov').then(async obj => { return obj.reverse() })
                  })
                  // </editor-fold>//GEN-END:padronização de informações
      
                  // <editor-fold defaultstate="collapsed" desc="... eliminação de montagens com baixo aproveitamento"> //GEN-BEGIN:eliminação de montagens com baixo aproveitamento
                  .then(async tMaps => {
                    let obj = [];
                    for(const k in tMaps){
                      if( !tMaps.hasOwnProperty(k)) continue;
                      let mont = {...tMaps[k]}
  
                      let itemEncontrado = itemFIND > 0 ? mont.rects.find(item => item.codIOTM === itemFIND) : false;
                      if ( itemEncontrado ) console.log(`[➡️➡️➡️➡️➡️] passando pelo codIOTM ${itemFIND}: mnt k [${k}]`)
                      
                      mont.Step = ((iFlx * 100000) + (iCHP * 100) + step);
                      mont.Chapa = `${this.chapas[iCHP][0]} x ${this.chapas[iCHP][1]}`;
                      m2Chapas = m2Chapas + mont.m2Chapa;
                      m2Cortes = m2Cortes + mont.m2Itens;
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
                    if (tMaps.length) {
                      for (let mont of tMaps) {
                        // 1. Cria o clone do mapa atual com os novos dados de forma imutável
                        mont = {
                          index: resMaps.length,
                          sawWidth: this.sawWidth,
                          numMONT: resMaps.length+1,
                          ordMAPA: resMaps.length+1,
                          ...mont
                        };
      
                        mont.rects.forEach((rect, idxPC) => {
                          rect.ordMAPA = mont.numMONT;
                          rect.ordPECA = idxPC+1;
                          rect.CodEtiqueta = (( actionCod === 3 )? rect.CodEtiqueta : rect.codIOTM)
                          rect.data.CodEtiqueta = rect.CodEtiqueta;
                        });
      
                        resMaps.push(mont);
      
                        // 2. Cria uma nova lista para substituir o "input" sem quebrar o laço
                        let novoInput = [];
      
                        // Usamos um for comum ou for...of para processar o input atual de forma estável
                        for (let item of input) {
                          // Verifica se o item atual do input bate com alguma peça (pc) do mont.rects
                          const pcCorrespondente = mont.rects.find(pc => pc.codIOTM === item.codIOTM);
        
                          if (pcCorrespondente) {
                            if (item.codIOTM===itemFIND)
                              console.log(`\n\n[❌❌ ❌❌] ELIMINAR qtd UTILIZADA: ${item.codIOTM} => mnt.Qtd: ${mont.Qtd} item.data.qtd: ${item.data.qtd}`)
                            let qtdItem = parseInt(item.data.qtd);
          
                            if (qtdItem > mont.Qtd) {
                              // Caso 1: Quantidade maior -> Divide o item
                              let tmpItem = JSON.parse(JSON.stringify(item));
                              tmpItem.data.qtd = qtdItem - mont.Qtd;
            
                              item.data.qtd = mont.Qtd;
            
                              //novoInput.push(item);     // Mantém o item atual (com a qtd reduzida)
                              novoInput.push(tmpItem);  // Adiciona o restante no final
                            } else if (qtdItem === mont.Qtd) {
                              if (item.codIOTM===itemFIND)
                                console.log(`\n\n[❌❌❌❌❌] ELIMINAR ITEM TOTALMENTE UTILIZADO: ${item.codIOTM} => mnt.Qtd: ${mont.Qtd} item.data.qtd: ${item.data.qtd}`)
                            } else if (qtdItem < mont.Qtd) {
                              // Caso 2: Quantidade menor -> Mantém o item na lista (não entrava no seu splice original)
                              console.log(`\n\n[🛑🛑🛑🛑🛑] NÃO PODE PASSAR AQUI DE FORMA ALGUMA.............`)
                              novoInput.push(item);
                            }
                            // Caso 3: Quantidade igual (qtdItem === mont.Qtd) -> Não faz push (equivale ao splice)
          
                          } else {
                            // Se o item não tem relação com este mapa, apenas mantém ele na lista
                            if (item.codIOTM===itemFIND)
                              console.log(`\n\n[🚀🚀🚀🚀🚀] RETORNANDO para lista de ítens ${item.codIOTM}`)
                            novoInput.push(item);
                          }
                        }
      
                        // Atualiza a referência do input com a nova lista processada e segura
                        input = novoInput;
      
                        flxMntAdd = true;
                        if (this.chapas[iCHP]?.[2]) { this.chapas[iCHP][2]--; }
                      }
                    }
                    return true
                  })
                  // </editor-fold>//GEN-END:Validação da montagem / Tratamento dos itens utilizados
    
                  if (iCHP >= (this.chapas.length - 1)){
                    // console.log(`[  🛡️  ] break, input com: ${input.length} itens... resMaps com: ${resMaps.length} entradas. step: ${step}`)
                    if (!forceROT && (input.length === 0 || step > 250) ) break;
                    forceROT = !forceROT;
                    iCHP = 0;
                  }
                  else                                 {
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
              
              // <editor-fold defaultstate="collapsed" desc="... ITENS RESTANTES"> //GEN-BEGIN:ITENS RESTANTES
              let itemEncontrado = itemFIND > 0 ? input.find(item => item.codIOTM === itemFIND) : false;
              if ( itemEncontrado ){
                console.log(`[➡️➡️➡️➡️➡️➡️] input com itens restantes codIOTM ${itemFIND}:`, input)
              }
              // </editor-fold>//GEN-END:ITENS RESTANTES
              
            }
            
            let arrChp = [];
            if (resMaps.length){
              resMaps.forEach(mapa => {
                if(arrChp[mapa.Chapa]??null){ arrChp[mapa.Chapa][3] += mapa.Qtd }
                else{
                  arrChp[mapa.Chapa] = [mapa.codPROD, mapa.maxWidth, mapa.maxHeight, mapa.Qtd]
                }
                chpTOT += mapa.Qtd
              })
            }
            // console.log(`arrChp:`, arrChp)
            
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
                chp     : arrChp,
                params  : options,
                itensNP : input,
                hrStart : hrStart,
                hrStop  : new Date(new Date().getTime()-(3*3600000)).toISOString().replace('T', ' '),
              },
              mapas  : resMaps
            };
            
            if(input.length)
              io.to(socketUSER).emit(`info_itensNP:`, input);
            
            res.status(200).json(result)
      
          }
          catch(err){
            console.log(`fl:${fl}::packerOtmz try.catch(err):`, err)
            res.status(err.status).json(err)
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
      try       {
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
      try       {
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
        let socketUSER = `sktRoom_USER_${req.session.user.cod_usu}`
  
        await api_MD
          .prevCtaDeb
          .delete(id, fDel)
          .then( data => {
            if (data) {
              data = {obj:{cod_previsao_conta_debito: id, dsc_previsao_conta_debito:req.body.dsc_previsao_conta_debito}}
              io.to(socketUSER)
                .emit((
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
  
  }
  
}


