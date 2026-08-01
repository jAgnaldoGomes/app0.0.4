const strCnx = `Provider=Microsoft.Jet.OLEDB.4.0;Data Source=${process.env.DB_ESTRUCT};`

/**
 *
 *
 This class library theoretically supports all databases that support ADODB connections under the Windows platform.
 You only need to change the database connection string to implement the operation.！
 
 Database connection string：
 
 Access 2000-2003 (*.mdb): Provider=Microsoft.Jet.OLEDB.4.0;Data Source=node-adodb.mdb;
 Access > 2007  (*.accdb): Provider=Microsoft.ACE.OLEDB.12.0;Data Source=adodb.accdb;Persist Security Info=False;
 Or  Provider=Microsoft.ACE.OLEDB.15.0;Data Source=adodb.accdb;Persist Security Info=False;
 
 note:
 This class library requires the system to support Microsoft.Jet.OLEDB.4.0 or Microsoft.ACE.OLEDB.12.0.
 For Windows XP SP2 and above systems, Microsoft.Jet.OLEDB.4.0 is supported by default.
 Others need to be installed by yourself.！
 
 It is recommended to use Microsoft.ACE.OLEDB.12.0
 */
'use strict';

let
  mERR = 11000000000,
  fl   = __filename.toString().split("\\").slice(-3).join("\\");

const vtCONST = require("../logger/errMessage.js");
const logg = require('../logger/logger.js');

const ADODB = require('node-adodb-extended');

async function executeQuery(qry, param='IGNORE', pvSTR, nERR, forceUPD='IGNORE', forceDEL='IGNORE') {
  console.log(`fl:${fl} passando na função executeQuery, qry: `, qry);
  let objErr,
    strCnx = `Provider=Microsoft.Jet.OLEDB.4.0;Data Source=${process.env.DB_ESTRUCT};`
  console.log(`fl:${fl} passando na função executeQuery, strCnx: `, strCnx);
  const cnx = ADODB.open(strCnx);
  
  try         {
    return await cnx
      .query(qry)
      .then(data => { return {data:data}; })
      .then(data => {
        console.log(`data from query:`, data);
        return data;
      })
      .catch(error => {
        console.error(`error from query:`, error);
        return error
      });
  }
  catch (err) {
    objErr = vtCONST.getErrMsg(fl, `fl:${fl}.${pvSTR}.try.catch(interno)`, mERR + 12000000 + nERR, err)
    console.log('Erro no try.catch(externo); objErr:', objErr)
    return objErr;
  }
  
}

module.exports = {
  executeQuery,
};





