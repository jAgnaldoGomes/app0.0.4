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
  
    // <editor-fold defaultstate="collapsed" desc="... FormIO"> //GEN-BEGIN:FormIO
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
      qry = "SELECT * " +
            "FROM db10_0001.`##sys_jsonschema` " +
            "WHERE flx_ativo=1 AND substr(name,1,1)<>'#'"+(schemaNAME?" AND name="+schemaNAME+" ":(schemaID?" AND id="+schemaID+" ":""))+" " +
            "ORDER BY name";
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
  
  }
}
