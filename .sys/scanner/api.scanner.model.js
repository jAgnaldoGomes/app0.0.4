'use strict';
const logg = require('../logger/logger.js');
const pool = require('../db/mariadb');

let fl = __filename.toString().split("\\").slice(-3).join("\\");

module.exports = () => {
  return {
  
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
      
    }
  }
}
