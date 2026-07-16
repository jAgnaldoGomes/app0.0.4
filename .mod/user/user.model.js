module.exports = (io) => {
  'use strict';
  const pool = require('../../.sys/db/mariadb.js');
  
  const fl = __filename.toString().split("\\").slice(- 3).join("\\"),
    pvNERR = 1121000;
  
  return {
  
    async create(obj)    {
      let nERR = pvNERR + 1000, pvSTR='Create',
        qry = 'INSERT '+'INTO db10_0001.`##sys_usu` '+
          `SET nom_usu = ?, sen_usu = ?, msg_usu = ?, idt_usrativo = ?, email_usu = ?, avatar = ?`,
        param = [obj.nom_usu, obj.sen_usu, obj.msg_usu, obj.idt_usrativo, obj.email_usu, obj.avatar];
      console.log(`fl: ${fl}, pvSTR: ${pvSTR}, id: ${id},\nqry: ${qry},\nobj: ${JSON.stringify(param)}`)
      return await pool.executeQuery(qry, param, pvSTR, nERR);
    },
  
    async read(id, allCols)       {
      let nERR = pvNERR + 2000, pvSTR='Read',
        qry = `SELECT cod_usu, nom_usu, msg_usu, email_usu, idt_usrativo, avatar${allCols?', sen_usu ':''}
               FROM db10_0001.\`##sys_usu\` ${id?' WHERE cod_usu='+id:''}
               ORDER BY nom_usu`;
      console.log(`fl: ${fl}, pvSTR: ${pvSTR}, id: ${id}, qry: ${qry}}`)
      return await pool.executeQuery(qry, null, pvSTR, nERR)
    },
  
    async update(obj, id, fUpd){
      let nERR = pvNERR * 4000, pvSTR='Update',
        qry = `UPDATE db10_0001.\`##sys_usu\`
               SET nom_usu = ?, msg_usu = ?, idt_usrativo = ?, email_usu = ?${obj.sen_usu?', sen_usu = ?':''}${obj.avatar?', avatar = ?':''}
               WHERE cod_usu = ?`,
        param = [obj.nom_usu, obj.msg_usu, !!obj.idt_usrativo, obj.email_usu];
      if(obj.sen_usu) param.push(obj.sen_usu);
      if(obj.avatar) param.push(obj.avatar);
      param.push(id);
      console.log(`fl: ${fl}, pvSTR: ${pvSTR}, id: ${id},\nqry: ${qry},\nobj: ${JSON.stringify(param)}`)
      return await pool.executeQuery(qry, param, pvSTR, nERR, fUpd, false);
    },
  
    async updatePWD(obj, id, fUpd){
      let nERR = pvNERR + 3500, pvSTR='updatePWD',
        qry = `UPDATE db10_0001.\`##sys_usu\` SET sen_usu = '${obj.sen_usu}' WHERE cod_usu = ${id} and sen_usu = '${obj.oldPASS}'`,
        param = [obj.sen_usu, obj.oldPASS, id];
      console.log(`fl: ${fl}, pvSTR: ${pvSTR}, id: ${id},\nqry: ${qry},\nobj: ${JSON.stringify(param)}`)
      return await pool.executeQuery(qry, param, pvSTR, nERR, fUpd, false);
    },
  
    async delete( id, fDel ){
      let nERR = pvNERR + 5000, pvSTR='Delete',
        qry = `DELETE FROM db10_0001.\`##sys_usu\` WHERE cod_usu = ${id}`;
      // console.log(`fl: ${fl}, pvSTR: ${pvSTR}, id: ${id},\nqry: ${qry}}`)
      return await pool.executeQuery(qry, null, pvSTR, nERR, false, fDel);
    },
  }
  
};
