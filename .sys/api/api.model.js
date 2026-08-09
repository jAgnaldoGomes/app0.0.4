'use strict';
const util = require("../util/util");
// const logg = require('../logger/logger.js');
const pool = require('../db/mariadb');

let fl = __filename.toString().split("\\").slice(-3).join("\\");

module.exports = () => {
  function fmtQry(qry){
    return qry
      .replaceAll('\n',' ')
      .replaceAll('  ','')
      .replace('FROM ','\nFROM ')
      .replace('WHERE ','\nWHERE ')
      .replace('HAVING ','\nHAVING ')
      .replace('ORDER BY ','\nORDER BY ')
      .replace('GROUP BY ','\nGROUP BY ')
  }
  
  return {
    
    // <editor-fold defaultstate="collapsed" desc="... Banco"> //GEN-BEGIN:Banco
    async BcoAgCta_GET(id){
      let pvNERR = 404000, pvSTR = 'BcoAgCta_GET', qry;
      qry = `SELECT * FROM db10_0001.qryBcoAgContas AS t
        ${id ? `WHERE (cod_Bco=${id}) ` : ''}ORDER BY num_agencia`;
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    // </editor-fold>//GEN-END:Banco
  
    // <editor-fold defaultstate="collapsed" desc="... BarCode"> //GEN-BEGIN:BarCode
    api_barcode :{
      async itensEtiquetas(req){
        let pvNERR = 422000, pvSTR='itensEtiquetas',
          codOTMZ = req.params?.codOTMZ ?? (req.body.codOTMZ ?? 0),
          numMONT = req.params?.numMONT ?? (req.body.numMONT ?? 0), qry = '';
        qry = `SELECT tmnt.num_mont, tb_etiquetas.nOrdemEtq, 0 AS pedItnORD, tmnt.cod_mont AS CodEtiqueta, 1 AS tipo, tb_matwh.W_mat AS width,
       tb_matwh.H_mat AS height, Null AS Compl, 0 AS ordPECA, tb_mat.dsc_mat AS dsc_item, Null AS dsc_mat, tmnt.qtd_mont AS qtd_item,
       tmnt.qtd_mont
      FROM (((db10_0010.tb_otmz AS totm
        INNER JOIN db10_0010.tb_mont AS tmnt ON totm.cod_otmz = tmnt.cod_otmz)
        INNER JOIN db10_0010.tb_matwh ON tmnt.cod_mat_WH = tb_matwh.cod_mat_WH)
        INNER JOIN db10_0010.tb_mat ON tb_matwh.cod_mat = tb_mat.cod_mat)
        INNER JOIN (db10_0010.tb_etiquetas
          INNER JOIN db10_0010.tb_mont_x_peditn
          ON (tb_mont_x_peditn.cod_mont = tb_etiquetas.cod_mont) AND (tb_etiquetas.cod_MntxPedItn = tb_mont_x_peditn.cod_MntxPedItn))
          ON tmnt.cod_mont = tb_mont_x_peditn.cod_mont
        where totm.cod_otmz = ${codOTMZ} ${numMONT?'AND tmnt.num_mont=' + numMONT:''}
        AND tb_mont_x_peditn.num_ordem=1
      union
      SELECT tmnt.num_mont, te.nOrdemEtq, tpi.cod_itemCC AS pedItnORD, te.CodEtiqueta, 2 as tipo, tpi.w_item+totm.BOR_PC_L AS width,
             If(tpi.h_item>10,tpi.h_item+totm.BOR_PC_H,0) AS height, tpi.Compl, tmpi.num_ordem AS ordPECA, tpi.dsc_item, tm.dsc_mat, tpi.qtd_item,
             tmnt.qtd_mont
      FROM db10_0010.tb_peditn AS tpi
        INNER JOIN (db10_0010.tb_otmz AS totm
          INNER JOIN ((db10_0010.tb_mont_x_peditn AS tmpi
            INNER JOIN db10_0010.tb_etiquetas AS te ON (tmpi.cod_mont = te.cod_mont) AND (tmpi.cod_MntxPedItn = te.cod_MntxPedItn))
            INNER JOIN ((db10_0010.tb_mat AS tm
              INNER JOIN db10_0010.tb_matwh AS tmwh ON tm.cod_mat = tmwh.cod_mat)
              INNER JOIN db10_0010.tb_mont AS tmnt ON tmwh.cod_mat_WH = tmnt.cod_mat_WH)
            ON tmpi.cod_mont = tmnt.cod_mont)
          ON totm.cod_otmz = tmnt.cod_otmz)
          ON tpi.cod_peditn = tmpi.cod_peditn
      where totm.cod_otmz = ${codOTMZ} ${numMONT>0?'AND tmnt.num_mont=' + numMONT:''}
      ORDER BY 1, 2, 3, 4;`
        console.log(`==${fl}::${pvSTR} =====\ntime:${new Date().getTime()},fl:${fl},\nroute:${pvSTR}, \nqry:${qry}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      },
      
      async updB(bCod){
        let pvNERR = 404000, pvSTR = 'api_barcode.updB', qry;
        qry = `UPDATE db10_0010.tb_processo_item  SET dat_f_real=sysdate() WHERE CodEtiqueta=${bCod}`
        console.log(`fl: ${fl}.${pvSTR},\nqry: ${qry}, `)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      },
      
    },
    // </editor-fold>//GEN-END:BarCode
  
    // <editor-fold defaultstate="collapsed" desc="... Boleto"> //GEN-BEGIN:Boleto
    async FornecedorBoleto_GET(id, pID){
      let pvNERR = 404000, pvSTR = 'FornecedorBoleto_GET', qry, idTMP;
      
      if (pID??null) { idTMP = pID; pID = id; id = idTMP }
      qry = `SELECT q0.OC cod_oc, q0.DatOC, Sum(q0.VrTotal) AS VrTotal, q0.num_ref_baixa AS NumNF,
                DATE_FORMAT(tPCD.dat_previsao_conta_debito,'%d/%m/%Y') AS DtPrevPGto, tPCD.vlr_previsao_conta_debito AS VrPrevPGto,
                DATE_FORMAT(tPCD.dat_comp_prev_deb,'%d/%m/%Y') AS DtPGto, tPCD.vlr_efetivo_conta_debito AS VrPGto,
                tPCD.cod_previsao_conta_debito
      FROM (SELECT tLCI.cod_oc AS OC, DATE_FORMAT(tOC.dat_ordem_compra,'%d/%m/%Y') AS DatOC,
                   Round(((val_unit-ifnull(val_desc,0))+((val_unit-ifnull(val_desc,0))*0))*qtd_itn,2) AS VrTotal, tIBI.num_ref_baixa
            FROM ((tab_ordem_compra AS tOC
              INNER JOIN (tab_lstcmp_itn AS tLCMPI
                INNER JOIN (tab_lstcota_itn AS tLCI
                  INNER JOIN tab_lstcota_x_fornec AS tLCTF
                  ON tLCI.cod_lstcota = tLCTF.cod_lst) ON tLCMPI.cod_itn = tLCI.cod_lstcmp_itn) ON tOC.cod_ordem_compra = tLCI.cod_oc)
              INNER JOIN tab_lstcotaxfor_itn AS tLCTFI
              ON (tLCI.cod_itn = tLCTFI.cod_itn) AND (tLCTF.cod_lstcotaxfor = tLCTFI.cod_lstcotaxfor))
              INNER JOIN tab_itn_baixa_itens AS tIBI
                ON tLCTFI.cod_lstcotaforitn = tIBI.cod_lstcotaforitn
            WHERE (((tLCTFI.flxSEL)=-1)${pID ? ' AND (tOC.cod_fornecedor='+pID+')' : ''})
            ORDER BY tLCI.cod_oc)  AS q0
        LEFT JOIN tab_previsao_conta_debito tPCD
          ON q0.num_ref_baixa = tPCD.num_doc_previsao_conta_debito
      WHERE (
        ((tPCD.dat_previsao_conta_debito)>DatOC)
        AND(locate(q0.OC, tPCD.dsc_previsao_conta_debito)>0)
        ${id?'AND((tPCD.cod_previsao_conta_debito)='+id+')':''} )
      GROUP BY q0.OC, q0.DatOC, q0.num_ref_baixa,
               tPCD.dat_previsao_conta_debito, tPCD.vlr_previsao_conta_debito, tPCD.dsc_previsao_conta_debito,
               tPCD.dat_comp_prev_deb, tPCD.vlr_efetivo_conta_debito
      ORDER BY tPCD.dat_previsao_conta_debito desc
      Limit 10/* ${fl}.${pvSTR} AQUI é fixo 10*/`;
      console.log(`fl: ${fl}.${pvSTR}, id:${id}, pID:${pID},\nqry: ${qry}`)
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    // </editor-fold>//GEN-END:Boleto
  
    // <editor-fold defaultstate="collapsed" desc="... Fornecedor"> //GEN-BEGIN:Fornecedor
    async RegFornec_GET(id){
      let pvNERR = 419000, pvSTR = 'RegFornec_GET', qry;
      qry = `SELECT cod_tip_reg_fornecedor, dsc_tip_reg_fornecedor
      FROM db10_0001.tab_tip_reg_fornecedor
       ${id ? 'WHERE cod_tip_reg_fornecedor=' + id : ''}
      ORDER BY dsc_tip_reg_fornecedor;`
      // console.log(`fl: ${fl}.${pvSTR}, id: ${id}, pID:${pID},\nqry:${qry}`)
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
  
    async TipoFornec_GET(id){
      let pvNERR = 420000, pvSTR = 'TipoFornec_GET', qry;
      qry = `SELECT cod_tip_fornecedor, dsc_tipo_fornecedor
      FROM db10_0001.tab_tipo_fornecedor
      WHERE (substr(dsc_tipo_fornecedor,1,1)<>'#')${id ? ' AND tu.cod_tip_fornecedor=' + id : ''}
      ORDER BY dsc_tipo_fornecedor;`
      // console.log(`fl: ${fl}.${pvSTR}, id: ${id}, pID:${pID},\nqry:${qry}`)
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    // </editor-fold>//GEN-END:Fornecedor
  
    // <editor-fold defaultstate="collapsed" desc="... FormaPGto"> //GEN-BEGIN:FormaPGto
    formaPGto :{
      async rowDetail(id){
        let pvNERR = 405400, pvSTR = 'FormaPGto_RowDetail', qry;
        qry = `SELECT tifp.*
              FROM tab_itn_forma_pagamento tifp ${id ? 'WHERE tifp.cod_tip_pagamento_itn_tip_pagamento=' + id + ' ' : ''}
              ORDER BY tifp.ord_itn_tip_pagamento`;
        // console.log(`fl: ${fl}.${pvSTR}, id: ${id}, pID:${pID}, qry:${qry}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      },
    },
    /*
    async FormaPGto_RowDetail(id){
      let pvNERR = 405100, pvSTR = 'FormaPGto_RowDetail', qry;
      qry = `SELECT tifp.*
      FROM tab_itn_forma_pagamento tifp ${id ? 'WHERE tifp.cod_tip_pagamento_itn_tip_pagamento=' + id + ' ' : ''}
      ORDER BY tifp.ord_itn_tip_pagamento`;
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
      */
  
    async FormaPGtoItn_DEL(id){
      let pvNERR = 405300, pvSTR = 'FormaPGtoItn_DEL', qry;
      qry = `DELETE
             FROM db10_0001.tab_itn_forma_pagamento
             WHERE cod_itn_tip_pagamento = ${id}`;
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    async FormaPGtoItn_GET(id, pID){
      let pvNERR = 405100, pvSTR = 'FormaPGtoItn_GET', qry;
      qry = `SELECT tifp.*
      FROM tab_itn_forma_pagamento tifp ${(pID ? 'WHERE tifp.cod_tip_pagamento_itn_tip_pagamento=' + pID : (id ? 'WHERE tifp.cod_itn_tip_pagamento=' + id : ''))}
      ORDER BY tifp.ord_itn_tip_pagamento`;
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    async FormaPGtoItn_SET(obj){
      let pvNERR = 405200, pvSTR = 'FormaPGtoItn_SET', qry,
        param = [
          obj.ord_itn_tip_pagamento, obj.dsc_itn_tip_pagamento, obj.per_itn_tip_pagamento,
          obj.num_dias_lancamento, obj.idt_pag_antecipado
        ];
      if((obj.id ?? 0) > 0){
        param.push(obj.id)
        qry = `UPDATE db10_0001.tab_itn_forma_pagamento
               SET ord_itn_tip_pagamento=?,
                   dsc_itn_tip_pagamento=?,
                   per_itn_tip_pagamento=?,
                   num_dias_lancamento=?,
                   idt_pag_antecipado=?
               WHERE cod_itn_tip_pagamento = ?`;
      }
      else{
        param.push(obj.cod_tip_pagamento_itn_tip_pagamento)
        qry = `INSERT INTO db10_0001.tab_itn_forma_pagamento
               SET ord_itn_tip_pagamento=?,
                   dsc_itn_tip_pagamento=?,
                   per_itn_tip_pagamento=?,
                   num_dias_lancamento=?,
                   idt_pag_antecipado=?,
                   cod_tip_pagamento_itn_tip_pagamento=?`;
      }
      return await pool.executeQuery(qry, param, pvSTR, pvNERR)
    },
    // </editor-fold>//GEN-END:FormaPGto
  
    // <editor-fold defaultstate="collapsed" desc="... FormIO"> //GEN-BEGIN:FormIO
    formIO:{
      async get(req){
        let pvNERR = 406000, pvSTR='formIO.get',
          schemaID = req.query ? ( req.query.id??null ): null,
          schemaNAME = req.query ? ( req.query.name??null ): null,
          qry;
        qry='SELECT * ' +
            'FROM db10_0001.`##sys_jsonschema`'+`
          WHERE flx_ativo=1 AND substr(name,1,1)<>'#'${schemaNAME?" AND name='"+schemaNAME+"'":(schemaID?" AND id="+schemaID+" ":"")}
          ORDER BY name`;
        // console.log(`fl: ${fl}.${pvSTR}, id: ${id}, pID:${pID}, qry:${qry}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      },
      
      async getAll(id){
        let pvNERR = 407000, pvSTR = 'formIO.getAll', qry;
        qry = 'SELECT id, purpose ' +
              'FROM db10_0001.`##sys_jsonschema` '+`
            WHERE (flx_ativo = 1) ${id ? `AND (id=${id}) ` : ''}
            ORDER BY purpose`;
        // console.log(`fl: ${fl}.${pvSTR}, id: ${id}, pID:${pID}, qry:${qry}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      },
      async set(req){
        let pvNERR = 408000, pvSTR='formIO.set',
          id = ( req.body?.id??null ), qry, param = [];
        if((id??0)>0){
          qry = "UPDATE db10_0001.`##sys_jsonschema` " + "SET  alter_user=?, alter_date=?, sSCHEMA=? WHERE id=?";
          param.push(req.session.user.cod_usu)
          param.push(new Date().toISOString().replace("T"," ").substr(0,19))
          param.push(req.body.sSCHEMA)
          param.push(id)
        }
        else         {
          qry = "INSERT " + "INTO db10_0001.`##sys_jsonschema` SET name=?, start_user=?, purpose=?, sSCHEMA=?"
          param.push(req.body.name)
          param.push(req.session.user.cod_usu)
          param.push(req.body.name)
          param.push(req.body.sSCHEMA)
        }
        // console.log(`fl: ${fl}.${pvSTR}, id: ${id}, pID:${pID}, qry:${qry}`)
        return await pool.executeQuery(qry, param, pvSTR, pvNERR)
      },
      
    },
    async FormioObjs(id){
      let pvNERR = 406000, pvSTR = 'FormioObjs', qry;
      qry = 'SELECT id, purpose ' +
            'FROM db10_0001.`##sys_jsonschema` '+`
            WHERE (flx_ativo = 1) ${id ? `AND (id=${id}) ` : ''}
            ORDER BY purpose`;
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    async FormioSCHEMA_GET(req){
      let pvNERR = 407000, pvSTR='FormioSCHEMA_GET',
        schemaID = req.query ? ( req.query.id??null ): null,
        schemaNAME = req.query ? ( req.query.name??null ): null,
        qry;
      qry='SELECT * ' +
          'FROM db10_0001.`##sys_jsonschema` '+`
          WHERE flx_ativo=1 AND substr(name,1,1)<>'#'${schemaNAME?" AND name='"+schemaNAME+"'":(schemaID?" AND id="+schemaID+" ":"")}
          ORDER BY name`;
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    async FormioSCHEMA_SET(req){
      let pvNERR = 408000, pvSTR='FormioSCHEMA_SET',
        id = ( req.body?.id??null ), qry, param = [];
      if((id??0)>0){
        qry = "UPDATE db10_0001.`##sys_jsonschema` " + "SET  alter_user=?, alter_date=?, sSCHEMA=? WHERE id=?";
        param.push(req.session.user.cod_usu)
        param.push(new Date().toISOString().replace("T"," ").substr(0,19))
        param.push(req.body.sSCHEMA)
        param.push(id)
        // console.log('\n\n\nqry UPDATE:', qry);
      }
      else         {
        qry = "INSERT " + "INTO db10_0001.`##sys_jsonschema` SET name=?, start_user=?, purpose=?, sSCHEMA=?"
        param.push(req.body.name)
        param.push(req.session.user.cod_usu)
        param.push(req.body.name)
        param.push(req.body.sSCHEMA)
      }
      return await pool.executeQuery(qry, param, pvSTR, pvNERR)
    },
    // </editor-fold>//GEN-END:FormIO
  
    // <editor-fold defaultstate="collapsed" desc="... GraphData"> //GEN-BEGIN:GraphData
    async Gr000_GET( dtI, dtF, mxVr ){
      let pvNERR = 410000, pvSTR='Gr000_GET', qry;
      qry = "with q0 AS (" +
              "SELECT tA1.dsc_sub_tip_conta_debito dscSbGr,tA1.cod_sub_tip_conta_debito codSbGr," +
              "date_format(tA2.dat_previsao_conta_debito, '%Y-%m') DtPrev,sum(round(tA2.vlr_efetivo_conta_debito, 2)) Valor " +
              "FROM db10_0001.tab_sub_tip_conta_debito AS tA1 INNER JOIN (db10_0001.tab_previsao_conta_debito AS tA2 LEFT JOIN (" +
              "SELECT tB1.cod_previsao_conta_debito, tB5.dat_mov_conta_debito AS dat_pagamento " +
              "FROM db10_0001.tab_previsao_conta_debito AS tB1 " +
              "INNER JOIN ((db10_0001.tab_conta_banco AS tB2 " +
              "INNER JOIN db10_0001.bco_agencia AS tB3 ON tB2.cod_agencia = tB3.cod_agencia) " +
              "INNER JOIN (db10_0001.tab_itn_mov_conta_debito AS tB4 INNER JOIN db10_0001.tab_mov_conta_debito AS tB5 " +
              "ON tB4.cod_mov_conta_debito = tB5.cod_mov_conta_debito) ON tB2.cod_conta = tB5.cod_conta_banco_debito) " +
              "ON tB1.cod_previsao_conta_debito = tB4.cod_previsao_conta_debito " +
              "WHERE (tB5.dat_mov_conta_debito Between '${dtI}' And '${dtF}') " +
              "ORDER BY tB5.dat_mov_conta_debito ) AS qDespPG " +
              "ON tA2.cod_previsao_conta_debito = qDespPG.cod_previsao_conta_debito) " +
              "ON tA1.cod_sub_tip_conta_debito = tA2.cod_sub_tip_conta_debito " +
              "WHERE (IsNull(qDespPG.dat_pagamento))" +
              `AND(tA2.dat_previsao_conta_debito Between '${dtI}' And '${dtF}')${(mxVr ? ' AND tA2.vlr_efetivo_conta_debito<='+mxVr : '')} ` +
              "GROUP BY 2, 3)," +
              "gr0 AS (SELECT distinct codSbGr, dscSbGr FROM q0)," +
              "gr1 AS (SELECT distinct DtPrev FROM q0)," +
              "ddt AS (SELECT gr0.codSbGr, gr0.dscSbGr, gr1.DtPrev FROM gr0, gr1)," +
              "ddv AS (SELECT q0.codSbGr, q0.DtPrev, q0.Valor FROM q0)" +
              "select ddt.codSbGr, ddt.dscSbGr, ddt.DtPrev, ddv.Valor " +
              "from ddt left join ddv on ddt.codSbGr = ddv.codSbGr and ddt.DtPrev = ddv.DtPrev " +
              "order by ddt.dscSbGr, ddt.DtPrev";
      // console.log(`fl: ${fl}.${pvSTR}, id: ${id}, pID:${pID}, qry:${qry}`)
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    async GRHC_GET( dtI, dtF, mxVr ){
      let pvNERR = 411000, pvSTR = 'GRHC_GET', qry;
      qry = `CALL db10_0001.sp_Jcrosstab(
    "db10_0001.tab_sub_tip_conta_debito AS tA1
    INNER JOIN (db10_0001.tab_previsao_conta_debito AS tA2
    LEFT JOIN (
    SELECT tB1.cod_previsao_conta_debito, tB5.dat_mov_conta_debito AS dat_pagamento
    FROM db10_0001.tab_previsao_conta_debito AS tB1
    INNER JOIN ((db10_0001.tab_conta_banco AS tB2
    INNER JOIN db10_0001.bco_agencia AS tB3 ON tB2.cod_agencia = tB3.cod_agencia)
    INNER JOIN (db10_0001.tab_itn_mov_conta_debito AS tB4
    INNER JOIN db10_0001.tab_mov_conta_debito AS tB5
    ON tB4.cod_mov_conta_debito = tB5.cod_mov_conta_debito)
    ON tB2.cod_conta = tB5.cod_conta_banco_debito)
    ON tB1.cod_previsao_conta_debito = tB4.cod_previsao_conta_debito
    WHERE (tB5.dat_mov_conta_debito Between '${dtI}' And '${dtF}')
    ORDER BY tB5.dat_mov_conta_debito
    ) AS qDespPG
    ON tA2.cod_previsao_conta_debito = qDespPG.cod_previsao_conta_debito)
    ON tA1.cod_sub_tip_conta_debito = tA2.cod_sub_tip_conta_debito",
    "tA1.dsc_sub_tip_conta_debito",
    "tA1.cod_sub_tip_conta_debito AS codSbGr,sum(round(tA2.vlr_efetivo_conta_debito, 2)) AS tVr",
    "date_format(tA2.dat_previsao_conta_debito, '%Y-%m-%d')",
    "round(tA2.vlr_efetivo_conta_debito, 2)","",
    "(IsNull(qDespPG.dat_pagamento))
    AND(tA2.dat_previsao_conta_debito Between '${dtI}' And '${dtF}')${mxVr>0?' AND tA2.vlr_efetivo_conta_debito<'+mxVr:''}",
    "sum","3","","",2);`;
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    // </editor-fold>//GEN-END:GraphData
  
    // <editor-fold defaultstate="collapsed" desc="... infoHome"> //GEN-BEGIN:infoHome
    async INFO_HOME(){
      let pvNERR = 412000, pvSTR = 'INFO_HOME', qry;
      qry = `with
        q0 as (SELECT COUNT(Cod) nrpcpprojects FROM db10_0010.Cs_lstOtmz),
        q1 as (SELECT COUNT(cod_usu) nrusers FROM db10_0001.\`##sys_usu\` where idt_usrativo = 1),
        q2 as (select count(cod_produto) estoqTotal from db10_0001.tab_produto)
        SELECT * from q0, q1, q2`;
      // console.log(`fl: ${fl}.${pvSTR}, qry:${qry}`)
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    // </editor-fold>//GEN-END:infoHome
  
    // <editor-fold defaultstate="collapsed" desc="... Localização"> //GEN-BEGIN:Localização
    async Localizacao_GET(id){
      let pvNERR = 413000, pvSTR='Localizacao_GET', qry;
      qry = `SELECT * FROM db10_0001.qrycidadeuf${id?' WHERE cod_cidade='+id:''} ORDER BY UfCid`;
      // console.log(`fl: ${fl}.${pvSTR}, id: ${id}, pID:${pID}, qry:${qry}`)
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    async LocalizacaoCidade_GET(id){
      let pvNERR = 413100, pvSTR='LocalizacaoCidade_GET', qry;
      qry = `SELECT cod_cidade, UfCid
      FROM db10_0001.qrycidadeuf
      ${id?'WHERE cod_cidade='+id+' ':' '}
      ORDER BY UfCid`;
      // console.log(`fl: ${fl}.${pvSTR}, id: ${id}, pID:${pID}, qry:${qry}`)
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    // </editor-fold>//GEN-END:Localização
  
    // <editor-fold defaultstate="collapsed" desc="... Menu"> //GEN-BEGIN:Menu
    async Menus_GET(codUSU){
      let pvNERR = 416000, pvSTR='Menus_GET', qry;
      qry=`SELECT enumOBJ,aMnu,wMnu,enumds,mMnu,link,type,perm,c,r,u,d
    FROM db10_0001.vw_userperms vw0 WHERE vw0.codUSU=${codUSU} order by 1`;
      // console.log(`fl: ${fl}.${pvSTR}, id: ${id}, pID:${pID}, qry:${qry}`)
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    // </editor-fold>//GEN-END:Menu
  
    // <editor-fold defaultstate="collapsed" desc="... OrdemCompra"> //GEN-BEGIN:OrdemCompra
    async OrdemCompra(codOC, codFOR){
      let pvNERR = 409000, pvSTR='OrdemCompra', qry;
      qry = `SELECT tF.nom_fornecedor as nomFOR,  tOC.cod_ordem_compra AS cod_oc, date_format(tOC.dat_ordem_compra,'%d/%m/%Y') AS datOC,
       Sum(citoc.sub_total) AS vrOC, qr_saldooc_itn.num_ref_baixa AS nNF, date_format(qr_saldooc_itn.dat_baixa,'%d/%m/%Y') AS datBX
             FROM tab_fornecedor AS tF inner join((tab_ordem_compra AS tOC
               LEFT JOIN qr_SaldoOC_Itn ON tOC.cod_ordem_compra = qr_SaldoOC_Itn.cod_oc)
                 LEFT JOIN cs_itn_ordemcompra citoc ON qr_SaldoOC_Itn.cod_oc = citoc.cod_oc) on tf.cod_fornecedor = tOC.cod_fornecedor
             WHERE ${((codOC??0)>0)?'((tOC.cod_ordem_compra)='+codOC+')':(((codFOR??0)>0)?'((tOC.cod_fornecedor)='+codFOR+')':'(-1=-1)')}
             GROUP BY tOC.cod_ordem_compra, tOC.dat_ordem_compra
             ORDER BY tOC.cod_ordem_compra DESC, tOC.dat_ordem_compra DESC`
      console.log(`fl: ${fl}.${pvSTR}, codOC:${codOC}, codFOR:${codFOR} qry:`, qry)
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    // </editor-fold>//GEN-END:OrdemCompra
    
    // <editor-fold defaultstate="collapsed" desc="... OTIMIZAÇÃO"> //GEN-BEGIN:OTIMIZAÇÃO
    etiquetas: {
      async create(req, obj){
        let pvNERR = 422000, pvSTR='etiquetas.create', objErr,
          qry = `
                INSERT INTO db10_0010.tb_etiquetas(cod_mont,cod_MntxPedItn, nOrdemEtq)
                WITH RECURSIVE repetidor AS (
                  SELECT tmpi.cod_mont, tmpi.cod_MntxPedItn, tm.qtd_mont, 1 AS nOrd
                  FROM   db10_0010.tb_mont as tm inner join db10_0010.tb_mont_x_peditn as tmpi using(cod_mont)
                  WHERE tmpi.cod_mont = ${obj.codMONT}
                  UNION ALL
                  SELECT r.cod_mont, r.cod_MntxPedItn, r.qtd_mont, nOrd + 1 as nOrd
                  FROM repetidor r inner join db10_0010.tb_mont as tmont using(cod_mont)
                  WHERE r.nOrd < tmont.qtd_mont )
                SELECT cod_mont, cod_MntxPedItn, nOrd
                FROM repetidor
                ORDER BY cod_MntxPedItn, nOrd;`
        console.log(`==${fl}::${pvSTR} =====\ntime:${new Date().getTime()},fl:${fl}, fnc:${pvSTR}, \nqry:${qry}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      },
      
    },
    grpEtq   : {
      
      async create(req){
        let pvNERR = 416000, pvSTR='grpEtq.create', qry,
          param = [
            req.body.DatCria,
            req.body.Mq_Name,
            req.body.UsrName,
            req.body.NumMontCC,
            req.body.DscGRP,
          ];
        qry=`INSERT INTO db10_0010.tb_grpetq
             SET DatCria=?, Mq_Name=?, UsrName=?, NumMontCC=?, DscGRP=?`;
        console.log(`\n[.......] fl: ${fl}.${pvSTR}, qry:${qry}`)
        return await pool.executeQuery(qry, param, pvSTR, pvNERR)
      },
  
      async read(req){
        let pvNERR = 416000, pvSTR='grpEtq.read', qry;
        // console.log(`\n[ . . . ] fl:${fl}.${pvSTR} req.body:`, req.body)
        qry=`SELECT codgrp codGRPETQ
            FROM db10_0010.tb_grpetq
            WHERE DscGRP='${req.body.DscGRP}'
            ORDER BY 1`;
        // console.log(`\n[.......] fl: ${fl}.${pvSTR}, qry:${qry}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      },
      
    },
    mat      : {
    
      async create(req){
        let pvNERR = 416000, pvSTR='mat.create', qry,
          param = [req.body.dsc_mat,req.body.cod_produto];
        qry=`INSERT INTO db10_0010.tb_mat SET dsc_mat=?, cod_produto=?, wMargin=0, hMargin=0`;
        console.log(`\n[.......] fl: ${fl}.${pvSTR}, qry:${qry}`)
        return await pool.executeQuery(qry, param, pvSTR, pvNERR)
      },
    
      async read(req){
        let pvNERR = 416000, pvSTR='mat.read', qry;
        // console.log(`\n[ . . . ] fl:${fl}.${pvSTR} req.body:`, req.body)
        qry=`SELECT cod_mat codMat FROM db10_0010.tb_mat WHERE dsc_mat='${req.body.matDSC}' order by 1`;
        // console.log(`\n[.......] fl: ${fl}.${pvSTR}, qry:${qry}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      },
    
    },
    matwh    : {
      
      async create(req){
        let pvNERR = 416000, pvSTR='matwh.create', qry = '',
          { matCOD, matW, matH }= req.body;
          qry=`INSERT INTO db10_0010.tb_matwh
              SET st_chp = 1, cod_mat = ${matCOD},
                  qtd_chp = 9999, W_mat = ${matW}, H_mat = ${matH}`;
        // console.log(`\n[. . . .]fl: ${fl}.${pvSTR}, qry:${qry}, req.body:`, req.body)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      },
      async read(req){
        let pvNERR = 416000, pvSTR='matwh.read', qry,
          { matCOD, matW, matH }= req.body;
        qry=`SELECT cod_mat_WH codMatWH
            FROM db10_0010.tb_matwh WHERE cod_mat=${matCOD} and W_mat=${matW} and H_mat=${matH} order by 1`;
        console.log(`\n[. . . .]fl: ${fl}.${pvSTR}, matCOD: ${matCOD}, W_mat:${matW}, H_mat:${matH}, qry:${qry}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      },
      
    },
    mont     : {
      async create(req, obj){
        let pvNERR = 417000, pvSTR='mont.create', objErr,
          qry = `INSERT INTO db10_0010.tb_mont SET
                 cod_otmz = ${obj.cod_otmz}, cod_mat_WH = ${obj.cod_mat_WH}, num_mont = ${obj.num_mont},
                 qtd_mont = ${obj.qtd_mont}, per_aprov = ${obj.per_aprov}, new_nMont = ${obj.new_nMont}`;
        console.log(`==${fl}::${pvSTR} =====\ntime:${new Date().getTime()},fl:${fl}, fnc:${pvSTR}, \nqry:${qry}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      },
    
      async read(id, allCols, isMsAccess=false)       {
        let pvNERR = 418000, pvSTR='Read', objErr,
          qry = ``;
        // logg.info(`==${fl}::${pvSTR} =====\ntime:${new Date().getTime()},fl:${fl}, fnc:${pvSTR}, \nqry:${qry}, \nobj:${JSON.stringify(obj)}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR);
      },
    
      async update(obj, id, fUpd){
        let pvNERR = 419000, pvSTR='Update', objErr,
          qry = ``,
          param = [];
        // logg.info(`==${fl}::${pvSTR} =====\ntime:${new Date().getTime()},fl:${fl}, fnc:${pvSTR}, \nqry:${qry}, \nobj:${JSON.stringify(obj)}`)
        return await pool.executeQuery(qry, param, pvSTR, pvNERR, fUpd, false);
      },
    
      async delete(id, fDel){
        let pvNERR = 420000, pvSTR='Delete', objErr,
          qry = `DELETE FROM db10_0001.tab_prj WHERE cod_prj=${id}`;
        // logg.info(`==${fl}::${pvSTR} =====\ntime:${new Date().getTime()},fl:${fl}, fnc:${pvSTR}, \nqry:${qry}, \nobj:${JSON.stringify(obj)}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR, false, fDel);
      },
    },
    mont_itn : {
      async create(obj){
        let pvNERR = 421000, pvSTR='Create', objErr,
          qry = `INSERT INTO db10_0010.tb_mont_x_peditn SET
              cod_mont=${obj.cod_mont}, TipItem=${obj.TipItem}, x=${obj.x}, y=${obj.y}, l=${obj.l}, h=${obj.h},
              Idt_rotacionado=${obj.Idt_rotacionado}, num_ordem=${obj.num_ordem}, cod_peditn=${obj.cod_peditn}, cod_pcpitn=${obj.cod_pcpitn}`;
        console.log(`==${fl}::${pvSTR} =====\ntime:${new Date().getTime()},fl:${fl}, fnc:${pvSTR}, \nqry:${qry}, \nobj:${JSON.stringify(obj)}`)
        return await pool.executeQuery(qry, obj, pvSTR, pvNERR);
      },
    
      async read(id, pID)       {
        let pvNERR = 422000, pvSTR='Read', objErr,
          qry = '';
        // logg.info(`==${fl}::${pvSTR} =====\ntime:${new Date().getTime()},fl:${fl}, fnc:${pvSTR}, \nqry:${qry}, \nobj:${JSON.stringify(obj)}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR);
      },
    
      async update(obj, id, fUpd){
        let pvNERR = 423000, pvSTR='Update', objErr,
          qry = ``,
          param = [];
        // logg.info(`==${fl}::${pvSTR} =====\ntime:${new Date().getTime()},fl:${fl}, fnc:${pvSTR}, \nqry:${qry}, \nobj:${JSON.stringify(obj)}`)
        return await pool.executeQuery(qry, param, pvSTR, pvNERR, fUpd, false);
      },
    
      async delete(id, fDel){
        let pvNERR = 424000, pvSTR='Delete', objErr,
          qry = ``;
        // logg.info(`==${fl}::${pvSTR} =====\ntime:${new Date().getTime()},fl:${fl}, fnc:${pvSTR}, \nqry:${qry}, \nobj:${JSON.stringify(obj)}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR, false, fDel);
      },
    },
    
    prj      : {
      async create(obj){
        let nERR = pvNERR + 1000, pvSTR='Create', objErr,
          qry = `INSERT INTO db10_0010.tb_otmz
               SET dsc_prj = ?, per_aprov = ?, DT_INI_CALC = ?, HR_INI_CALC = ?,
                   TEMPO_CALC = ?, STATUS = ?, PCS_SEL = ?, PCS_POS = ?,
                   PEDIDOS = ?, BOR_PC_L = ?, BOR_PC_H = ?, PermitirRepNP = ?,
                   ArqPRJ_CC = ?`,
          param = [obj.dsc_prj, obj.per_aprov, obj.DT_INI_CALC, obj.HR_INI_CALC,
                   obj.TEMPO_CALC, obj.STATUS, obj.PCS_SEL, obj.PCS_POS,
                   obj.PEDIDOS, obj.BOR_PC_L, obj.BOR_PC_H, obj.PermitirRepNP,
                   obj.ArqPRJ_CC];
        // logg.info(`==${fl}::${pvSTR} =====\ntime:${new Date().getTime()},fl:${fl}, fnc:${pvSTR}, \nqry:${qry}, \nobj:${JSON.stringify(obj)}`)
        await
          pool
            .executeQuery(qry, param, pvSTR, nERR)
            .then( async data => {
              let iVal = parseInt(''+data.affectedRows); data.affectedRows = iVal; iVal = parseInt(''+data.insertId); data.insertId = iVal;
              qry = `INSERT INTO db10_0010.tb_ped
                         SET cod_otmz = ?, num_ped = ?, dat_ped = ?, campo1 = ?, campo10 = ?`;
              let nomUsu = userNom??'VERIFICAR USER_CREATE_PCP';
              let param = [data.insertId, obj.PEDIDOS, obj.DT_INI_CALC, obj.dsc_prj, nomUsu ];
              return await pool.executeQuery(qry, param, pvSTR, nERR);
            });
      },
    
      async read(id, allCols, isMsAccess=false)       {
        let nERR = 425000, pvSTR='Read', objErr,
          strDT  = (isMsAccess ? `format(tp.dat_criacao,"YYYY-MM-DD")` : `date_format(tp.dat_criacao,'%Y-%m-%d')`)
                   + `>='${(new Date(new Date() - (90 * (3600000*24)))).toISOString().split('T')[0]}'`, qry = '';
        if (isMsAccess){
          qry = `SELECT `+`tp.cod_prj, num_projeto, First(format(tp.dat_criacao,"YYYY-MM-DD")) AS dat_criacao,
           First(tp.cpo_1) AS cpo_1, count(tpi.cod_projeto) AS QtdItens
           ${(allCols ? ',First(tp.cpo_2) AS cpo_2,First(tp.cpo_3) AS cpo_3,First(tp.cpo_4) AS cpo_4,' +
                'First(tp.cpo_5) AS cpo_5,First(tp.cpo_6) AS cpo_6,First(tp.cpo_7) AS cpo_7,' +
                'First(tp.cpo_8) AS cpo_8,First(tp.cpo_9) AS cpo_9,First(tp.cpo_10) AS cpo_10' :'')}
          FROM tab_prj AS tp
          INNER JOIN tab_prj_itn AS tpi on tp.cod_prj=tpi.cod_projeto
          WHERE ${strDT}${(id ? ' AND tp.cod='+id : '')}
          GROUP BY tp.cod_prj, tp.num_projeto
          ORDER BY tp.num_projeto`;
        }
        else           {
          qry = `SELECT cod_prj, num_projeto, dat_criacao, cpo_1, count(tpi.cod_prj) AS QtdItens
           ${(allCols ? ',cpo_2,cpo_3,cpo_4,cpo_5,cpo_6,cpo_7,cpo_8,cpo_9,cpo_10' :'')}
          FROM db10_0001.tab_prj AS tp
          INNER JOIN db10_0001.tab_prj_itn AS tpi on tp.cod_prj=tpi.cod_prj
          WHERE ${strDT}${(id ? ' AND cod='+id : '')}
          GROUP BY tp.cod_prj, tp.num_projeto
          ORDER BY tp.num_projeto`;
        }
      
        console.log(`fl: ${fl}.read isMsAccess: ${isMsAccess}, qry:`, qry)
        if (isMsAccess){
          try       {
            // let mdb = require('../../.sys/db/msaccess.js');
            // await mdb.query(qry).then( data => {
            //   console.log(`msAccess.data:`, data)
            //   return {data: data}
            // });
            let adodb = require('node-adodb-extended')
            let mdb   = adodb.open(strCnx);
            return await mdb.query(qry);
          }
          catch(err){
            console.log(`msAccess.error:`, err)
          }
        }
        else           {
          return await pool.executeQuery(qry, null, pvSTR, nERR);
        }
      },
    
      async update(obj, id, fUpd){
        let nERR = 426000, pvSTR='Update', objErr,
          qry = ``,
          param = [];
        return await pool.executeQuery(qry, param, pvSTR, nERR, fUpd, false);
      },
    
      async delete(id, fDel){
        let nERR = 427000, pvSTR='Delete', objErr,
          qry = `DELETE FROM db10_0001.tab_prj WHERE cod_prj=${id}`;
        return await pool.executeQuery(qry, null, pvSTR, nERR, false, fDel);
      },
    },
    prj_itn  : {
      async create(obj){
        let nERR = 428000, pvSTR='create', objErr,
          qry = `INSERT INTO db10_0010.tb_peditn
               SET cod_ped=?,st_item=?,cod_itemCC=?,qtd_item=?,w_item=?,
                   h_item=?,dsc_item=?,n_ap=?,cod_mat=?,n_pos=?,binary_proc=?`,
        param = [obj.cod_ped, obj.st_item, obj.cod_itemCC, obj.qtd_item, obj.w_item,
          obj.h_item, obj.dsc_item, obj.n_ap, obj.cod_mat, obj.n_pos, obj.binary_proc];
        // console.log(`=====\nfl:${fl}, fnc:${pvSTR}, \nqry:${qry}, \nparam:`, param)
        try{
          return await pool.executeQuery(qry, param, pvSTR, nERR);
        }
        catch( err ){
          console.log(`Erro ao executar instrução:\n${qry},\nparam:`, param)
        }
        
      },
    
      async read(id, pID, allCols, isMsAccess=false)       {
        let nERR = 429000, pvSTR='Read', objErr,
          qry = '';
        if (isMsAccess){
          qry = `SELECT `+`cod_otimiza,cod_projeto AS cod_prj,ord_itn_prj AS ord,
           lar_itn_osi AS lar,alt_itn_osi AS alt,qtd_itn_osi AS qtd,dsc_itn_osi AS dsc
          FROM tab_prj_itn AS tpi
          WHERE ${pID?'cod_projeto='+pID:''} ${pID && id?'AND ':''} ${id?'cod_otimiza='+id:''}
          ORDER BY cod_projeto, ord_itn_prj`;
        }
        else           {
          qry = `SELECT
           cod_otimiza,cod_prj,ord_itn_prj AS ord,lar_itn_osi AS lar,
           alt_itn_osi AS alt,qtd_itn_osi AS qtd,dsc_itn_osi AS dsc
          FROM db10_0001.tab_prj_itn AS tpi
          WHERE ${pID?'cod_prj='+pID:''} ${pID && id?'AND ':''} ${id?'cod_otimiza='+id:''}
          ORDER BY cod_prj, ord_itn_prj`;
        }
        console.log(`fl: ${fl}.read isMsAccess: ${isMsAccess}, qry:`, qry)
        if (isMsAccess){
          try       {
            // let mdb = require('../../.sys/db/msaccess.js');
            // await mdb.query(qry).then( data => {
            //   console.log(`msAccess.data:`, data)
            //   return {data: data}
            // });
            let adodb = require('node-adodb-extended')
            let mdb   = adodb.open(strCnx);
            return await mdb.query(qry);
          }
          catch(err){
            console.log(`msAccess.error:`, err)
          }
        }
        else           {
          return await pool.executeQuery(qry, null, pvSTR, nERR);
        }
      },
    
      async update(obj, id, fUpd){
        let nERR = 430000, pvSTR='Update', objErr,
          qry = ``,
          param = [];
        return await pool.executeQuery(qry, param, pvSTR, nERR, fUpd, false);
      },
    
      async delete(id, fDel){
        let nERR = 431000, pvSTR='Delete', objErr,
          qry = ``;
        return await pool.executeQuery(qry, null, pvSTR, nERR, false, fDel);
      },
    },
    // </editor-fold>//GEN-END:OTIMIZAÇÃO
    
    // <editor-fold defaultstate="collapsed" desc="... PCP"> //GEN-BEGIN:PCP
    pcp :{
      async create(obj){
        let pvNERR = 414000, pvSTR='pcp.create', qry;
        qry = ``;
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      },
      
      async read(id, dtI, dtF, sDsPCP, allCols){
        let pvNERR = 414000, pvSTR='pcp.read', qry;
        qry = `SELECT
      cod, descricao, m2chp, m2Itens, ((1+round(perApr/5,0))*5) perApr, DtOtmiz, QtPcs, codempresa, noremove, pedidos, bl, bh, cod_ped
      FROM db10_0010.cs_lstotmz q
      WHERE ${(id
               ? '(cod=' + id + ')'
               : (dtI && dtF ? '(DATE_FORMAT(q.DtOtmiz,\'%Y-%m-%d\') Between \''+dtI+'\' AND \'' + dtF + '\')' : '(1=1)')+
                 (sDsPCP ? 'AND((descricao) like \'%'+sDsPCP+'%\')':''))}
      ORDER BY q.cod desc, q.DtOtmiz asc`;
        // console.log(`fl: ${fl}.${pvSTR}, id: ${id}, pID:${pID}, qry:${qry}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      },
  
      async delete(id, fDel){
        let nERR = 415000, pvSTR='pcp.delete', objErr,
          qry = `DELETE FROM db10_0010.tb_pcp WHERE idpcp=${id}`;
        console.log(`fl: ${fl}.${pvSTR}, id: ${id}, qry:${qry}`)
        return await pool.executeQuery(qry, null, pvSTR, nERR, false, fDel);
      },
  
      async getResum(id){
        let pvNERR = 414000, pvSTR='LstPrjPCP_GET', qry;
        qry = `SELECT * FROM db10_0010.cs_lstotmz q WHERE cod=${id}`;
        // console.log(`fl: ${fl}.${pvSTR}, id: ${id}, pID:${pID}, qry:${qry}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      },
  
      otimiza    : {
        async getCutPlanDefinitions(idPROJ, idMONT, iORDER=1, idPROD=0){
          let pvNERR = 401000, pvSTR = 'getCutPlanDefinitions', qry;
          qry = `select *
                from db10_0010.vw_itens_para_montagens
                where cod_ped = ${idPROJ} ${((idMONT??0)>0)?' and idx='+idMONT:''} ${((iORDER??0)>0)?' and iORDER='+iORDER:''}
                order by cod_ped, idx, iORD, iORDER;`;
          // console.log(`fl: ${fl}.${pvSTR} codPED: ${idPROJ} idMONT: ${idMONT} iORDER: ${iORDER} idPROD: ${idPROD},\nqry: ${qry}`)
          return await pool.executeQuery(qry, null, pvSTR, pvNERR)
        },
    
        async getItensToOptimization(idPROJ, idPROD, isMsAccess=true, whereInlst=null){
          let pvNERR = 404000, pvSTR = 'getItensToOptimization',
            qry = ``;
          const strCnx = `Provider=Microsoft.Jet.OLEDB.4.0;Data Source=${process.env.DB_ESTRUCT};`
  
          if(isMsAccess){
            console.log(`buscar do access...`)
            qry = `
            SELECT `+`r.codPRJ, tprj.num_projeto AS numPRJ, tprd.dsc_usual_produto AS mat, r.codIOTM, r.codPRD, r.ordITN,
            r.width, r.height, r.qtd, r.dscItn, r.dsc, r.codSRCItn, r.dscCompl, r.newORD
            FROM tab_produto AS tprd INNER JOIN (tab_prj AS tprj INNER JOIN (
              SELECT q0.codPRJ, q0.codIOTM, q0.codPRD, q0.ordITN, q0.width, q0.height, q0.qtd, q0.dscItn,
              IIf(q0.p1>0 And q0.p2>q0.p1,Mid(q0.dscItn,1,q0.p1-1),q0.dscItn) AS dsc,
              IIf(q0.p1>0 And q0.p2>q0.p1,Mid(q0.dscItn,q0.p1+1,q0.p2-q0.p1-1),Null) AS codSRCItn,
              IIf(q0.p1>0 And q0.p2>q0.p1,Trim(Replace(Mid(q0.dscItn,q0.p2+1),'_',' ')),'') AS dscCompl, 1 AS newORD
              FROM (
                SELECT tab_prj_itn.cod_projeto AS codPRJ, tab_prj_itn.cod_otimiza AS codIOTM, tab_prj_itn.cod_produto AS codPRD,
                tab_prj_itn.ord_itn_prj AS ordITN, tab_prj_itn.lar_itn_osi AS width, tab_prj_itn.alt_itn_osi AS height,
                tab_prj_itn.qtd_itn_osi AS qtd, tab_prj_itn.dsc_itn_osi AS dscItn,
                InStr(1,tab_prj_itn.dsc_itn_osi,'{') AS p1,
                InStr(1,tab_prj_itn.dsc_itn_osi,'}') AS p2
                FROM tab_prj_itn
                WHERE tab_prj_itn.cod_projeto = ${idPROJ} ${whereInlst?' AND tab_prj_itn.cod_otimiza in ('+whereInlst+')':''}
              )  AS q0
            )  AS r ON tprj.cod_prj = r.codPRJ) ON tprd.cod_produto = r.codPRD order by r.ordITN;`
          }
          else          {
            console.log(`buscar do MariaDB...`)
            qry = `
            with qZ as (
              SELECT @rownum := @rownum + 1 as iORD,
                     @oldPRD := codPRD codPRD, width, height, qtd, dsc, mat, codIOTM, codSRCItn, name, itnOrd
              FROM (SELECT @rownum := 0, @oldPRJ := -1, @oldPRD := -1) r,
                (
                  SELECT r.codPRJ, tprj.num_projeto AS numPRJ, tprd.dsc_usual_produto AS mat, r.codIOTM, r.codPRD, r.ordITN itnOrd,
                         r.width, r.height, r.qtd, r.dscItn dsc, r.dsc name, r.codSRCItn, r.dscCompl, r.newORD
                  FROM db10_0001.tab_produto AS tprd INNER JOIN (db10_0001.tab_prj AS tprj INNER JOIN (
                    SELECT q0.codPRJ, q0.codIOTM, q0.codPRD, q0.ordITN, q0.width, q0.height, q0.qtd, q0.dscItn,
                           if(q0.p1>0 And q0.p2>q0.p1,Mid(q0.dscItn,1,q0.p1-1),q0.dscItn) AS dsc,
                           if(q0.p1>0 And q0.p2>q0.p1,Mid(q0.dscItn,q0.p1+1,q0.p2-q0.p1-1),Null) AS codSRCItn,
                           if(q0.p1>0 And q0.p2>q0.p1,Trim(Replace(Mid(q0.dscItn,q0.p2+1),'_',' ')),'') AS dscCompl, 1 AS newORD
                    FROM (
                           SELECT tab_prj_itn.cod_prj AS codPRJ, tab_prj_itn.cod_otimiza AS codIOTM, tab_prj_itn.cod_produto AS codPRD,
                                  tab_prj_itn.ord_itn_prj AS ordITN, tab_prj_itn.lar_itn_osi AS width, tab_prj_itn.alt_itn_osi AS height,
                                  tab_prj_itn.qtd_itn_osi AS qtd, tab_prj_itn.dsc_itn_osi AS dscItn,
                                  locate(tab_prj_itn.dsc_itn_osi,'{') AS p1,
                                  locate(tab_prj_itn.dsc_itn_osi,'}') AS p2
                           FROM db10_0001.tab_prj_itn
                           WHERE tab_prj_itn.cod_prj = ${idPROJ}${whereInlst?' AND tab_prj_itn.cod_otimiza in ('+whereInlst+')':''}
                         )  AS q0
                  )  AS r ON tprj.cod_prj = r.codPRJ) ON tprd.cod_produto = r.codPRD
                    /*SELECT width, height, dscCompl name, codSRCItn, codIOTM, newORD itnOrd, dsc, mat, codPRD, qtd
                    FROM db10_0001.vw_itens_otimizarv2
                    ${(idPROJ + idPROD) < 1
                      ? ''
                      : 'WHERE '}${(idPROJ > 0)
                                   ? 'codPRJ=' + idPROJ
                                   : ''}${(idPROJ > 0 && idPROD > 0)
                                          ? ' and '
                                          : ''}${(idPROD > 0)
                                                 ? 'codPRD=' + idPROD
                                                 : ''}*/
                    ORDER BY codIOTM, newORD
                ) t
              )
              SELECT codPRD, codIOTM, iORD, itnOrd, width, height, name, dsc, mat, qtd
              FROM qZ -- WHERE iORD in (64,65,66,67,70,71,72,73,84,85,95,96)
            `;
          }
          // console.log(`fl: ${fl}.${pvSTR} idPROJ: ${idPROJ}, idPROD: ${idPROD},\nqry: ${qry}`)
          console.log(`fl: ${fl}.read isMsAccess: ${isMsAccess}, qry:`, qry)
          if (isMsAccess){
            try       {
              let adodb = require('node-adodb-extended')
              let mdb   = adodb.open(strCnx);
              return await mdb.query(qry);
            }
            catch(err){
              console.log(`msAccess.error:`, err)
            }
          }
          else           {
            return await pool.executeQuery(qry, null, pvSTR, pvNERR);
          }
        },
      },
  
    },
    
    async pcp_rowdetail(id){
      let pvNERR = 414100, pvSTR='pcp_rowdetail', qry;
      qry = `SELECT 'Criar SELECT para detalhes do projeto PCP  ${id}' msg FROM dual`;
      // console.log(`fl: ${fl}.${pvSTR}, id: ${id}, pID:${pID}, qry:${qry}`)
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    
    async pcp_itn(id, pID, allCols){
      let pvNERR = 414200, pvSTR='pcp_itn', qry;
      qry = `SELECT *
      FROM db10_0010.tb_peditn ${id?'WHERE cod_peditn='+id:(pID?'WHERE cod_ped='+pID:'')}
      ORDER BY cod_peditn`;
      console.log(`fl: ${fl}.${pvSTR}, id: ${id}, pID:${pID}, qry:${qry}`)
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
  
    async pcp_itensprj(id, pID, allCols){
      let pvNERR = 414200, pvSTR='pcp_itn', qry;
      qry = `SELECT q.cod_otmz, q.cod_peditn AS cod, q.cMT, q.cPR,
      q.Item, q.Compl, q.Apto, q.Larg, q.Alt, q.Qtd, q.OS, q.OSI, q.binary_proc,
      q.CT, q.LP, q.LM, q.DP, q.CL, q.BS, q.FU, q.JT, q.LQ, q.OP, q.AC, q.TP, q.IT, q.ET
      FROM (
      SELECT TP.cod_otmz, tPI.cod_peditn, tPI.binary_proc, tPI.cod_mat AS cMT, tM.cod_produto AS cPR,
      tPI.Compl, tPI.n_ap AS Apto, tPI.w_item AS Larg, tPI.h_item AS Alt, tPI.OS, tPI.OSI,
      tPI.qtd_item AS Qtd, tPI.dsc_item AS Item,
      @strBIN:=DEC_TO_BIN(ifnull(binary_proc,8193),14) AS strBIN,
      (Mid(@strBIN,14,1)='1') AS CT, (Mid(@strBIN,13,1)='1') AS LP,
      (Mid(@strBIN,12,1)='1') AS LM, (Mid(@strBIN,11,1)='1') AS DP,
      (Mid(@strBIN,10,1)='1') AS CL, (Mid(@strBIN,9,1)='1') AS BS,
      (Mid(@strBIN,8,1)='1') AS FU, (Mid(@strBIN,7,1)='1') AS JT,
      (Mid(@strBIN,6,1)='1') AS LQ, (Mid(@strBIN,5,1)='1') AS OP,
      (Mid(@strBIN,4,1)='1') AS AC, (Mid(@strBIN,3,1)='1') AS TP,
      (Mid(@strBIN,2,1)='1') AS IT, (Mid(@strBIN,1,1)='1') AS ET
      FROM db10_0010.tb_ped AS tP
      INNER JOIN (db10_0010.tb_mat AS tM
      INNER JOIN db10_0010.tb_peditn AS tPI
      ON tM.cod_mat = tPI.cod_mat) ON tP.cod_ped = tPI.cod_ped
      WHERE tPI.cod_ped=${id}
      ORDER BY tPI.cod_itemCC, tPI.dsc_item
      ) q`;
      console.log(`fl: ${fl}.${pvSTR}, id: ${id}, pID:${pID}, qry:${qry}`)
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    // </editor-fold>//GEN-END:PCP
  
    // <editor-fold defaultstate="collapsed" desc="... PrevCtaDeb"> //GEN-BEGIN:PrevCtaDeb
    prevCtaDeb :{
      async create(obj){
      
      },
  
      async read(id, dtI, dtF, flxPG, limit, maxVr, valDSC){
        let pvNERR = 405000, pvSTR = 'prevCtaDeb.read', qry = '';
        qry=`SELECT t3.cod_previsao_conta_debito,
      t2.cod_tip_conta_debito, t0.dsc_tip_conta_debito,
      t3.cod_sub_tip_conta_debito, t2.dsc_sub_tip_conta_debito,
      t3.cod_tip_doc_previsao_conta_debito, t1.DscTpDoc,
      t3.dat_previsao_conta_debito,
      ifnull(t3.vlr_previsao_conta_debito,0) as vlr_previsao_conta_debito,
      t3.dsc_previsao_conta_debito,
      t3.num_doc_previsao_conta_debito,
      t5.dat_mov_conta_debito,
      t5.num_ref_mov_conta_debito,
      ifnull(t3.vlr_efetivo_conta_debito,0) as vlr_efetivo_conta_debito,
      t4.cod_itn_mov_conta_banco,
      t4.cod_mov_conta_debito,
      case when isnull(t5.cod_mov_conta_debito) then (case when (sysdate()>t3.dat_previsao_conta_debito) then 'Vencida <<<---' else '--->>> A Vencer' end) else concat('--->> Quitado ',case when (t5.dat_mov_conta_debito>t3.dat_previsao_conta_debito) then 'com atraso <<<---' else 'em dia ---' end) end Status
      FROM tp_Doc AS t1 INNER JOIN (tab_tip_conta_debito AS t0
        LEFT JOIN(tab_sub_tip_conta_debito AS t2 INNER JOIN (tab_previsao_conta_debito AS t3
          LEFT JOIN (tab_itn_mov_conta_debito AS t4 LEFT JOIN tab_mov_conta_debito AS t5
              ON t4.cod_mov_conta_debito = t5.cod_mov_conta_debito) ON t3.cod_previsao_conta_debito = t4.cod_previsao_conta_debito)
            ON t2.cod_sub_tip_conta_debito = t3.cod_sub_tip_conta_debito)
          ON t2.cod_tip_conta_debito = t0.cod_tip_conta_debito)
        ON t1.cod_tpDoc = t3.cod_tip_doc_previsao_conta_debito
      WHERE ${(id
               ? '(t3.cod_previsao_conta_debito=' + id + ')'
               : '(t3.dat_previsao_conta_debito Between ' +
                 (dtI    ? "'"+dtI+"'"                                                 : 'DATE_FORMAT(CURDATE(),\'%Y-%m-%d\')') +' And ' +
                 (dtF    ? "'"+dtF+"'"                                                 : 'DATE_FORMAT(CURDATE(),\'%Y-%m-%d\')') +') ' +
                 (valDSC ? 'AND ((t3.dsc_previsao_conta_debito) like \'%'+valDSC+'%\')':'') +
                 (maxVr  ? 'AND ((t3.vlr_previsao_conta_debito)<='+maxVr+')'           : 'AND ((t3.vlr_previsao_conta_debito)>0)') +
                 // flxPG = [{id:"0", dsc:"Todos"}, {id:"1", dsc:"Em Aberto"}, {id:"2", dsc:"Quitado"}]
                 (parseInt(flxPG??0)>0 ? 'AND ((t4.cod_itn_mov_conta_banco) Is '+(parseInt(flxPG)===1 ? '' :'Not ')+'Null)':''))}
      ORDER BY t3.dat_previsao_conta_debito, t3.vlr_previsao_conta_debito DESC`
        console.log(`fl: ${fl}.${pvSTR}, id: ${id}, qry:${qry}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      },
      
      async delete(id, fDel){
        let pvNERR = 405000, pvSTR = 'prevCtaDeb.delete', qry = '';
        qry=`DELETE t3.*
        FROM tab_previsao_conta_debito AS t3
        WHERE t3.cod_previsao_conta_debito=${id}`
        console.log(`fl: ${fl}.${pvSTR}, id: ${id}, qry:${qry}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      },
      
    },
    
    // </editor-fold>//GEN-END:PrevCtaDeb
    
    // <editor-fold defaultstate="collapsed" desc="... Produto"> //GEN-BEGIN:Produto
    async Produto_GET(id, allCols){
      let pvNERR = 417000, pvSTR='Produto_GET', qry;
      qry = `SELECT cod_produto,dsc_usual_produto,dsc_fiscal,
      dsc_tip_arredondamento,dsc_tip_produto,sig_unidade,dsc_cor_produtos,dsc_espessura
      ${allCols?',ifnull(vlr_custo_produto,0)vrCUSTO,ifnull(vlr_venda_produto,0)vrVENDA,ifnull(ncm,\'\')ncm,ifnull(cest,\'\')cest,ifnull(imgfile,\'\')imgfile,ifnull(gtin,\'\')gtin':''}
      FROM tab_espessura te INNER JOIN (tab_cor_produtos tcp INNER JOIN (tab_tip_arredondamento tta
        INNER JOIN (tab_tip_produto ttp INNER JOIN (tab_unidade tu INNER JOIN tab_produto tp
        ON tu.cod_unidade = tp.cod_unidade_produto)
        ON ttp.cod_tip_produto = tp.cod_tip_produto)
        ON tta.cod_tip_arredondamento = tp.cod_arredondamento_produto)
        ON tcp.cod_cor_produtos = tp.cod_cor_produto)
        ON te.cod_espessura = tp.cod_espessura${id?' WHERE (cod_produto='+id+')':''}
      ORDER BY tp.dsc_usual_produto`;
      // console.log(`fl: ${fl}.${pvSTR}, id: ${id}, pID:${pID}, qry:${qry}`)
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    // </editor-fold>//GEN-END:Produto
  
    // <editor-fold defaultstate="collapsed" desc="... Proposta"> //GEN-BEGIN:Proposta
    async ListaProps(id, codCLI, limit){
      let pvNERR = 413100, pvSTR='ListaProps', qry;
      qry = `SELECT tp.cod_proposta,date_format(dat_proposta,'%d/%m/%Y')dat_proposta,
       date_format(dat_fechamento,'%d/%m/%Y')dat_fechamento,
       dsc_tip_pagamento,cod_tip_conducao,cod_tip_instalacao,
       concat(
         ifnull(end_proposta,'End. N. Inf.'), ', ',
         ifnull(nom_bai_proposta,'Bairro N.Inf.'),' - ',
         ifnull(cep_end_proposta,'CEP N. Inf.'), ' - ', UfCid
         ) propEND,
       concat(nom_contato_proposta,' - ',tel_contato_proposta,' - ',fax_proposta) propCONTATO,
       dsc_vendedor,ifnull(dsc_cond_especificas,'Cod. Espec. N. Informado') dsc_cond_especificas
      FROM (((db10_0001.tab_propostas tp
        inner join tab_forma_pagamento tfp on tp.cod_tip_pagamento = tfp.cod_tip_pagamento)
        inner join tab_vendedor tv on tp.cod_vendedor = tv.cod_vendedor)
        left join tab_cond_especificas tce on tp.cod_proposta = tce.cod_proposta)
        left join qrycidadeuf qcuf on tp.cod_cid = qcuf.cod_cidade${(id?' WHERE tp.cod_proposta='+id+' ':(codCLI?' WHERE cod_cliente='+codCLI+' ':' '))}
      ORDER BY tp.cod_proposta desc ${limit?'LIMIT '+limit+'':''}`;
      console.log(`fl: ${fl}.${pvSTR}, id: ${id}, codCLI:${codCLI},\nqry:${qry}`)
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    // </editor-fold>//GEN-END:Proposta
  
    // <editor-fold defaultstate="collapsed" desc="... SCANNER"> //GEN-BEGIN:SCANNER
  
    scanner:{
    
      async create(req){
        let pvNERR = 408000,
          pvSTR    = 'scanner.create',
          id       = ( req.body?.time??new Date().getTime() ),
          param    = [],
          qry = "UPDATE " + "db10_0010.`##sys_scanners` SET  vid=?, pid=?, snu=?, dsc=? WHERE id=?";
        param.push(req.body.vid)
        param.push(req.body.pid)
        param.push(req.body.snu)
        param.push(req.body.dsc)
        if((id??0)>0){ param.push(id); }
      
        console.log(`fl: ${fl}.${pvSTR}, qry:${qry}`)
        return await pool.executeQuery(qry, param, pvSTR, pvNERR)
      },
    
      async read(userMachine){
        try{
          let pvNERR = 406000,
            pvSTR='scanner.read',
            qry=`
          SELECT vid, pid, snu as snu, dsc AS nom
          FROM db10_0001.\`##sys_scanners\`
          WHERE flx_ativo=1 AND userMachine='${userMachine}' ORDER BY id`;
          console.log(`fl: ${fl}.${pvSTR}, userMachine:${userMachine}, qry:${qry}`)
          return await pool.executeQuery(qry, null, pvSTR, pvNERR)
        }
        catch( err ){       return err        }
      },
    
      async autorizar(obj2Config){
        // Extrai as informações respeitando a nova estrutura do objeto
        let
          { maquina, vid, pid, snu, nom } = obj2Config,
          pvNERR = 508000,
          pvSTR  = 'scanner.autorizar',
          qry = `call db10_0001.sp_homologar_scanner( ${vid}, ${pid}, '${snu}', '${nom}', '${maquina}' );`;
        console.log(`fl: ${fl}.${pvSTR}, qry:${qry}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      }
    },
  
    producao:{
    
      async getCodPedITN(bcRead){
        console.log(`fl: ${fl}.getCodPedITN bcRead:`, bcRead)
        let
          pvNERR = 507000,
          pvSTR  = 'getCodPedITN',
          qry    = `SELECT DISTINCT te.cod_peditn*100+tmpi.num_ordem AS codIOTM
                    FROM (db10_0010.tb_grpetqmnt AS tgem
                    INNER JOIN db10_0010.tb_etiquetas AS te
                    ON tgem.codGrpEtqMnt = te.codGrpEtqMnt)
                    INNER JOIN db10_0010.tb_mont_x_peditn AS tmpi
                    ON (te.cod_MntxPedItn = tmpi.cod_MntxPedItn)
                    AND (te.cod_peditn = tmpi.cod_peditn)
                    AND (tgem.cod_mnt = tmpi.cod_mont)
                    WHERE CodEtiqueta=${bcRead.CodEtiqueta}`;
      
        console.log(`fl: ${fl}.${pvSTR}, qry:${qry}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      },
    
      async update(bcRead){
        console.log(`fl: ${fl}.producao.update bcRead:`, bcRead)
        let
          pvNERR = 508000,
          pvSTR  = 'producao.update',
          qry    = `UPDATE db10_0010.tb_processo_item
                  SET dat_f_real=FROM_UNIXTIME(${bcRead.time/1000} ,'%Y-%m-%d'),
                      hr_f_real=FROM_UNIXTIME(${bcRead.time/1000}, '%H:%i:%S')
                  WHERE CodEtiqueta=${bcRead.CodEtiqueta}`;
      
        console.log(`fl: ${fl}.${pvSTR}, qry:${qry}`)
        return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      },
    
    },
    // </editor-fold>//GEN-END:SCANNER
    
    // <editor-fold defaultstate="collapsed" desc="... Transportador"> //GEN-BEGIN:Transportador
    async json_TransportadorCarros(id, pID){
      let pvNERR = 409000, pvSTR='json_TransportadorCarros', qry;
      qry = `SELECT t.cod_carro_transportador, t.plc_carro, qcuf.UfCid, t.cod_cidade, t.cod_tranportador
      FROM db10_0001.tab_carro_transportador t left join db10_0001.qrycidadeuf qcuf on t.cod_cidade=qcuf.cod_cidade
       ${(id ? 'WHERE t.cod_carro_transportador=' + id : (pID ? 'WHERE t.cod_tranportador=' + pID : ''))}
      ORDER BY t.plc_carro;`
      // console.log(`fl: ${fl}.${pvSTR}, id: ${id}, pID:${pID}, qry:${qry}`)
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    // </editor-fold>//GEN-END:Transportador
  
    // <editor-fold defaultstate="collapsed" desc="... Usuário"> //GEN-BEGIN:Usuário
    async LstUsersSESS_GET(){
      let pvNERR = 415000, pvSTR='LstUsersSESS_GET', qry;
      qry = "SELECT tu.cod_usu, tu.nom_usu, tu.msg_usu, tu.avatar, DATE_FORMAT(ts.dtIni,'%d/%m/%y %k:%i') dt " +
            "FROM db10_0001.`##sys_session` ts inner join db10_0001.`##sys_usu` tu on tu.cod_usu = ts.cod_usu " +
            "WHERE dtFim is null AND tu.idt_usrativo=1 AND date_format(ts.dtIni,'%d/%m/%Y')='"+(new Date().toLocaleString().split(',')[0])+"' " +
            "GROUP BY tu.cod_usu, date_format(ts.dtIni,'%d/%m/%Y') ORDER BY ts.dtIni";
      // console.log(`fl: ${fl}.${pvSTR},\nqry:${qry}`)
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
    },
    
    async LstUserNotes_GET(){
      let pvNERR = 415000, pvSTR='LstUserNotes_GET', qry;
      
      /*
      qry = `SELECT tu.cod_usu, tu.nom_usu, tu.msg_usu, tu.avatar, DATE_FORMAT(ts.dtIni,'%d/%m/%y %T') dt
      FROM db10_0001.\`##sys_session\` ts inner join db10_0001.`##sys_usu` tu on tu.cod_usu = ts.cod_usu
      WHERE dtFim is null AND tu.idt_usrativo=1 AND date_format(ts.dtIni,'%d/%m/%Y')='${new Date().toLocaleString().split(',')[0]}'
      GROUP BY tu.cod_usu, date_format(ts.dtIni,'%d/%m/%Y')
      ORDER BY ts.dtIni`;
      return await pool.executeQuery(qry, null, pvSTR, pvNERR)
      */
      return {
        agenda: [
          {
            id     : 1001,
            content: 'content of a Message 0',
            usrsrc : 'userSource 0',
            usrtrg : 'userTarget 6',
          },
        ],
        message: [
          {
            id     : 2001,
            content: 'content of a Message 0',
            usrsrc : 'userSource 0',
            usrtrg : 'userTarget 6',
          },
          {
            id     : 2002,
            content: 'content of a Message 1',
            usrsrc : 'userSource 1',
            usrtrg : 'userTarget 6',
          }
        ],
        request: [
          {
            id     : 3001,
            content: 'content of a requests 0',
            usrsrc : 'userSource 2',
            usrtrg : 'userTarget 6',
          },
        ],
        report: [
          {
            id     : 4001,
            content: 'content of a report 0',
            usrsrc : 'userSource 3',
            usrtrg : 'userTarget 6',
          },
        ],
      }
  
  
    },
    // </editor-fold>//GEN-END:Usuário
  
  }
}
