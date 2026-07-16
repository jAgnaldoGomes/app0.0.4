'use strict';

const dbDriver = require('mariadb');
const vtCONST = require("../logger/errMessage.js");
const logg = require('../logger/logger.js');
let
  mERR = 11000000000,
  fl   = __filename.toString().split("\\").slice(-3).join("\\");

const pool = dbDriver
  .createPool({
    host            : process.env.DB_HOST,
    port            : process.env.DB_PORT,
    user            : process.env.DB_USER,
    password        : process.env.DB_PASS,
    database        : process.env.DB_NAME,
    multipleStatements: true,
    connectionLimit : 100,
    connectTimeout  : 15000,
    idleTimeout     : 60000,
    queueLimit      : 30,
    //
    acquireTimeout  : 20000,
    insertIdAsNumber: true,
    decimalAsNumber : true,
    bigIntAsNumber  : true,
  });
// Connect and check for errors
const getConnection = pool
  .getConnection((err, connection) => {
    if (err) {
      if (err.code === 'ER_GET_CONNECTION_TIMEOUT') {
        logg.error(`{errCod: ER_GET_CONNECTION_TIMEOUT, time:${new Date().getTime()},fl:${fl}, errmessage: Connection timeout`);
      }
      else if (err.code === 'PROTOCOL_CONNECTION_LOST') {
        logg.error(`{errCod: PROTOCOL_CONNECTION_LOST, time:${new Date().getTime()},fl:${fl}, errmessage: Database connection lost`);
      }
      else if (err.code === 'ER_CON_COUNT_ERROR') {
        logg.error(`{errCod: ER_CON_COUNT_ERROR, time:${new Date().getTime()},fl:${fl}, errmessage: Database has too many connection`);
      }
      else if (err.code === 'ECONNREFUSED') {
        logg.error(`{errCod: ECONNREFUSED, time:${new Date().getTime()},fl:${fl}, errmessage: Database connection was refused`);
      }
      else {
        logg.error(`{errCod: ${err.code}, time:${new Date().getTime()},fl:${fl}, src:pool.getConnection, errmessage: ${err.message}`);
      }
    }
    if (connection) {
      connection.release();
    }
  })

// console.log(`{fl:${fl}, connections: {total: ${pool.totalConnections()}, active: ${pool.activeConnections()}, idle: ${pool.idleConnections()}}}`);

/**
 *
 * @param qry      - Sentença a executar
 * @param param    - Parâmetros para a execução
 * @param pvSTR    - Caller definition
 * @param nERR     - id Erro do app
 * @param forceUPD - flag para forçar o UPDATE, caso p.ex. de ter mais de um registro a ser afetado
 * @param forceDEL - flag para forçar o DELETE, caso p.ex. de ter mais de um registro a ser afetado
 * @returns {Promise<unknown>}
 * @constructor
 */
async function executeQuery(qry, param, pvSTR, nERR, forceUPD=false, forceDEL=false) {
  let objErr,
    flxTransaction = (
      (qry.toLowerCase().indexOf('insert ')>-1) ||
      (qry.toLowerCase().indexOf('update ')>-1) ||
      (qry.toLowerCase().indexOf('delete ')>-1)
    );
  
  return new Promise(async (s, f) => {
    try {
      const cnx = await pool.getConnection();
      // console.log(`\n\nfl: ${fl}.${pvSTR}.getConnection,\nqry: ${qry}\nparam: ${JSON.stringify(param)}`)
      
      try{
        if (flxTransaction)
          await cnx.beginTransaction();
        await cnx
          .query(qry, param??null)
          .then(async data => {
            if (flxTransaction){ await cnx.commit(); }
            s(data);
          })
          .catch(async err => {
            objErr = vtCONST.getErrMsg(fl, `fl:${fl}.${pvSTR}.query.catch`, mERR + 10000000 + nERR, err)
            console.log('Erro no try.catch(interno); objErr:', objErr)
            f(objErr)
          })
      }
      catch (err) {
        if (flxTransaction) await cnx.rollback();
        objErr = vtCONST.getErrMsg(fl, `fl:${fl}.${pvSTR}.try.catch(interno)`, mERR + 12000000 + nERR, err)
        console.log('Erro no try.catch(externo); objErr:', objErr)
        f(objErr);
      }
      finally {
        if (cnx) await cnx.release()
      }
    }
    catch (err) {
      objErr = vtCONST.getErrMsg(fl, `fl:${fl}.${pvSTR}.try.catch(interno)`, mERR + 13000000 + nERR, err)
      console.log('Erro na execução da Promise(); objErr:', objErr)
      f(objErr)
    }
  });
}

module.exports = {
  pool,
  getConnection,
  executeQuery,
};
