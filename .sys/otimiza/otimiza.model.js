module.exports = (io) => {
  'use strict';
  const pool = require('../db/mariadb.js');
  // const mdb  = require('../../.sys/db/msaccess.js');
  
  const fl = __filename.toString().split("\\").slice(- 3).join("\\"),
    pvNERR = 1071000;
  const strCnx = `Provider=Microsoft.Jet.OLEDB.4.0;Data Source=${process.env.DB_ESTRUCT};`
  
  return {
    prj     :{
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
        let nERR = pvNERR + 2000, pvSTR='Read', objErr,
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
        let nERR = pvNERR * 4000, pvSTR='Update', objErr,
          qry = ``,
          param = [];
        return await pool.executeQuery(qry, param, pvSTR, nERR, fUpd, false);
      },
  
      async delete(id, fDel){
        let nERR = pvNERR + 5000, pvSTR='Delete', objErr,
          qry = `DELETE FROM db10_0001.tab_prj WHERE cod_prj=${id}`;
        return await pool.executeQuery(qry, null, pvSTR, nERR, false, fDel);
      },
    },
    prj_itn : {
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
      
      async read(id, pID, allCols, isMsAccess=false)       {
        let nERR = pvNERR + 2000, pvSTR='Read', objErr,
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
        let nERR = pvNERR * 4000, pvSTR='Update', objErr,
          qry = ``,
          param = [];
        return await pool.executeQuery(qry, param, pvSTR, nERR, fUpd, false);
      },
  
      async delete(id, fDel){
        let nERR = pvNERR + 5000, pvSTR='Delete', objErr,
          qry = ``;
        return await pool.executeQuery(qry, null, pvSTR, nERR, false, fDel);
      },
    }
  }
  
};
