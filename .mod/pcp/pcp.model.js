module.exports = (io) => {
  'use strict';
  const pool = require('../../.sys/db/mariadb.js');
  
  const fl = __filename.toString().split("\\").slice(- 3).join("\\"),
    pvNERR = 1071000;
  
  return {
    
    async create(obj)                {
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
  
    async read(id, allCols)          {
      let nERR = pvNERR + 2000, pvSTR='Read', objErr,
        qry = `SELECT
       cod, descricao, m2chp, m2Itens, perApr, DtOtmiz, QtPcs, codempresa, noremove, pedidos, bl, bh, cod_ped
      FROM db10_0010.cs_lstotmz q
      WHERE date_format(q.DtOtmiz,'%Y-%m-%d')>='${(new Date(new Date() - (90 * (3600000*24))))
          .toISOString().split('T')[0]}'${(id ? ' AND cod='+id : '')}
      ORDER BY q.DtOtmiz`;
      return await pool.executeQuery(qry, null, pvSTR, nERR);
    },
  
    async update(obj, id, fUpd){
      let nERR = pvNERR * 4000, pvSTR='Update', objErr,
        qry = `UPDATE db10_0010.tb_otmz
                     SET dsc_prj=?, per_aprov=?, DT_INI_CALC=?, HR_INI_CALC=?,
                         TEMPO_CALC=?, STATUS=?, PCS_SEL=?, PCS_POS=?,
                         PEDIDOS=?, BOR_PC_L=?, BOR_PC_H=?, PermitirRepNP=?,
                         ArqPRJ_CC=?
                     WHERE cod_otmz=?`,
        param = [obj.dsc_prj, obj.per_aprov, obj.DT_INI_CALC, obj.HR_INI_CALC,
                 obj.TEMPO_CALC, obj.STATUS, obj.PCS_SEL, obj.PCS_POS,
                 obj.PEDIDOS, obj.BOR_PC_L, obj.BOR_PC_H, obj.PermitirRepNP,
                 obj.ArqPRJ_CC, id];
      return await pool.executeQuery(qry, param, pvSTR, nERR, fUpd, false);
    },
  
    async delete(obj, id, fDel){
      let nERR = pvNERR + 5000, pvSTR='Delete', objErr,
        qry = `DELETE FROM db10_0010.tb_ped WHERE cod_otmz=${id}`;
      await
        pool
          .executeQuery(qry, null, pvSTR, nERR)
          .then( async data => {
            qry = `DELETE FROM db10_0010.tb_otmz WHERE cod_otmz=${id}`;
            return await pool.executeQuery(qry, null, pvSTR, nERR, false, fDel);
          } );
    },
  }
  
};
