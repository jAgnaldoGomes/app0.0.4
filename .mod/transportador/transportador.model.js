module.exports = (io) => {
  'use strict';
  const pool = require('../../.sys/db/mariadb.js');
  
  const fl = __filename.toString().split("\\").slice(- 3).join("\\"),
    pvNERR = 1111000;
  
  return {
  
    async create(obj)    {
      let nERR = pvNERR + 1000, pvSTR='Create', objErr,
        qry = `INSERT INTO db10_0001.tab_transportador
               SET  nom_transportador=?,
                    end_transportador=?,
                    idt_tipo_pessoa=?,
                    cgc_cpf_transportador=?,
                    ie_ci_transportador=?,
                    tel_1_transportador=?,
                    cod_cidade=?`,
        param = [obj.nom_transportador, obj.end_transportador, obj.idt_tipo_pessoa,
                 obj.cgc_cpf_transportador, obj.ie_ci_transportador,
                 obj.tel_1_transportador, obj.cod_cidade];
      return await pool.executeQuery(qry, param, pvSTR, nERR);
    },
  
    async read(id, allCols)       {
      let nERR = pvNERR + 2000, pvSTR='Read', objErr,
        qry = `SELECT t.*, q.UfCid
        FROM db10_0001.tab_transportador t
        INNER JOIN qrycidadeuf q on t.cod_cidade = q.cod_cidade
        WHERE (substr(nom_transportador,1,1)<>'#') ${id?`AND(cod_transportador=${id})`:''}
        ORDER BY nom_transportador`;
      return await pool.executeQuery(qry, null, pvSTR, nERR)
    },
  
    async update(obj, id, fUpd, fDel){
      let nERR = pvNERR * 4000, pvSTR='Update', objErr,
        qry = `UPDATE db10_0001.tab_transportador
               SET nom_transportador=?, end_transportador=?, idt_tipo_pessoa=?,
                   cgc_cpf_transportador=?, ie_ci_transportador=?,
                   tel_1_transportador=?, cod_cidade=?
               WHERE cod_transportador=?`,
        param = [obj.nom_transportador, obj.end_transportador, obj.idt_tipo_pessoa,
                obj.cgc_cpf_transportador, obj.ie_ci_transportador,
                obj.tel_1_transportador, obj.cod_cidade, id];
      return await pool.executeQuery(qry, param, pvSTR, nERR, fUpd, fDel);
    },
  
    async delete( id, fUpd, fDel){
      let nERR = pvNERR + 5000, pvSTR='Delete', objErr,
        qry = `DELETE FROM db10_0001.tab_transportador WHERE cod_transportador = ${id}`;
      return await pool.executeQuery(qry, null, pvSTR, nERR, fUpd, fDel);
    },
  }
  
};
