module.exports = (io) => {
  'use strict';
  const pool = require('../../.sys/db/mariadb.js');
  
  const fl = __filename.toString().split("\\").slice(- 3).join("\\"),
    pvNERR = 1071000;
  
  return {
    async create(obj){
      let nERR = pvNERR + 1000, pvSTR='Create', objErr,
        qry = `INSERT INTO db10_0001.\`##sys_scanners\`
               SET vid=?, pid=?, snu=?, dsc=?, userMachine=?, flx_ativo=?`,
        param = [obj.vid, obj.pid, obj.snu, obj.dsc, obj.userMachine, obj.flx_ativo];
      console.log(`fl: ${fl}.${pvSTR} qry:`, qry)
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
        qry = `SELECT id, vid, pid, snu, dsc, userMachine, flx_ativo
          FROM db10_0001.\`##sys_scanners\` AS ts ${(id ? 'WHERE id='+id : '')}
          ORDER BY id`;
      console.log(`fl: ${fl}.${pvSTR} qry:`, qry)
      return await pool.executeQuery(qry, null, pvSTR, nERR);
    },
  
    async update(obj, id, fUpd){
      let nERR = pvNERR * 4000, pvSTR='Update', objErr,
        qry = `UPDATE db10_0001.\`##sys_scanners\`
               SET vid=?, pid=?, snu=?, dsc=?, userMachine=?, flx_ativo=?
               WHERE id=?`,
        param = [obj.vid, obj.pid, obj.snu, obj.dsc, obj.userMachine, obj.flx_ativo, id];
      console.log(`fl: ${fl}.${pvSTR} qry:`, qry)
      return await pool.executeQuery(qry, param, pvSTR, nERR, fUpd, false);
    },
  
    async delete(id, fDel){
      let nERR = pvNERR + 5000, pvSTR='Delete', objErr,
        qry = `DELETE FROM db10_0001.\`##sys_scanners\` WHERE id=${id}`;
      console.log(`fl: ${fl}.${pvSTR} qry:`, qry)
      return await pool.executeQuery(qry, null, pvSTR, nERR, false, fDel);
    },
  }
  
};
