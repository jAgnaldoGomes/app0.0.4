
module.exports = (io) => {
  
  let pool = require('../db/mariadb.js');
  const vtCONST = require("../logger/errMessage");
  const logg = require('../logger/logger.js');
  
  let fl = __filename.toString().split("\\").slice(-3).join("\\");
  let md5 = require('crypto-js');
  
  const parseIp = (req) => req.headers['x-forwarded-for']?.split(',').shift() || req.socket?.remoteAddress;
  return {
    
    async isSessionActive(req){
      let pvNERR=100000, pvSTR='home', objErr;
      return new Promise((s, f) => {
        try       {
          if (!req?.session??null){
            /** Este erro foi disparado com o REDIS inativo*/
            objErr =  {error:true, err:pvNERR+10, fnc: pvSTR, msg: `Servidor REDIS indisponível.\nEntre em contato com o administrador do sistema.\nInvalid req.session`};
            logg.error( `pvSTR_${pvSTR}.${pvNERR+19}`, vtCONST.getErrMsg(fl, pvSTR, pvNERR, objErr, req) )
            f(objErr);
          }
          else             {
            s(true);
          }
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+90, err, req)
          logg.error( `pvSTR_${pvSTR}.${pvNERR+99}`, objErr )
          f(objErr);
        }
      });
    },
  
    async login(req){
      let pvNERR=101000, pvSTR='login', objErr,
        qry=`select cod_usu, nom_usu, email_usu, msg_usu, avatar
          from db10_0001.\`##sys_usu\` t
          where idt_usrativo=1 and nom_usu=? -- and ((sen_usu=?)or(md5Pwd=?))
          order by nom_usu`,
        param = [req.body.nom_usu, req.body.t_sen_usu, md5.MD5(unescape(encodeURIComponent(req.body.t_sen_usu))).toString()];
  
      /** colocar aqui as permissões do usuário atual */
      return new Promise((s, f) => {
        try       {
          pool
            .executeQuery(qry, param, pvSTR, pvNERR)
            .then( async data =>{ return data[0]})
            .then( async data =>{
              // console.log(`pvSTR:${pvSTR}, req.body:${JSON.stringify(req.body)}`)
              if(data.length === 0){
                io.emit('info_Connect_KO', {email:req.body.nom_usu, ip:data.ip});
                logg.warn(`fl:${fl},fnc:${pvSTR},nerr:${-pvNERR+1},serr:'tentativa de login ${param[0]} ${param[1]} - ${parseIp(req)}'}`);
                f('Usuário e/ou senha incorretos.');
              }
              else                 {
                data.ip          = parseIp(req);
                data.avatar      = data.avatar ?? 'dist/img/avanone.png';
                data.dt          = (new Date().toLocaleString().split('t')[0]).replace(',','');
                req.session.user = data;
                io.emit('info_Connect_OK', data);
                s(data);
              }
            })
            .catch(err => {
              objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
              io.emit('info_Connect_KO', {email:req.body.nom_usu});
              logg.error( `pvSTR_${pvSTR}.${pvNERR+29}`, objErr )
              f({error: true, objErr})
            })
        }
        catch(err){
          objErr =  vtCONST.getErrMsg(fl, pvSTR, pvNERR+90, err, req);
          logg.error( `pvSTR_${pvSTR}.${pvNERR+99}`, objErr )
          f({error:true, objErr})
        }
      });
    
    },
  
    async startSession(req){
      let pvNERR=102000, pvSTR='startSession', objErr;
      return new Promise(async (s, f) => {
        try       {
          let qry;
          qry = `SELECT ts.* FROM db10_0001.\`##sys_session\` ts WHERE (ts.dtFim is null)
          AND (ts.cod_usu=${req.session.user.cod_usu})
          AND (left(ts.dtIni, 10)='${new Date().toISOString().split('T')[0]}')
          `;
          await
            pool
              .executeQuery(qry,null,pvSTR,null)
              .then(async data => {
                req.session.user.perms = [];
                /** buscar as permissões do usuário e colocar na variável req.session.user */
                qry = `select * from db10_0001.vw_userperms where codUSU=${req.session.user.cod_usu};`
                await
                  pool
                    .executeQuery(qry,null,pvSTR,null)
                    .then( async uPerms => {
                      Object.keys(uPerms).forEach( perm => {
                        req.session.user.perms.push({
                          perm:uPerms[perm].perm,
                          isRoom:uPerms[perm].isChatRoom,
                          [uPerms[perm].enumds]:{c:uPerms[perm].c,r:uPerms[perm].r,u:uPerms[perm].u,d:uPerms[perm].d,q:uPerms[perm].qry}
                        })
                      } )
                    })
  
                if (data.length){
                  // já existe uma sessão aberta nesta data...
                  req.session.user.sessID = data[0].aSession
                  s(true);
                }
                else            {
                  qry = `INSERT INTO db10_0001.\`##sys_session\`
                        SET cod_usu=${req.session.user.cod_usu}, dtIni=SYSDATE(),
                        session_id='${req.sessionID}', machine_ip='${req.session.user.ip}'`;
                  await
                    pool
                      .executeQuery(qry,null,pvSTR,null)
                      .then( async infoSESS => {
                        // console.log(`startSession.infoSESS:`, infoSESS)
                        if (infoSESS.affectedRows===1){
                          // console.log(`startSession.infoSESS: ACCEPTED`, infoSESS)
                          req.session.user.sessID = parseInt(infoSESS.insertId);
                          s(true);
                        }
                        else {
                          console.log(`startSession.infoSESS: ERR`, infoSESS)
                          f({error: true, message:'Não foi possível iniciar a sessão...\n\nTente novamente.'});
                        }
                      })
                      .catch(err            => {
                        objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err, req)
                        logg.error( `pvSTR_${pvSTR}.${pvNERR+29}`, objErr )
                        f(objErr);
                      })
                }
              })
              .catch(err =>       {
                objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+30, err, req)
                logg.error( `pvSTR_${pvSTR}.${pvNERR+39}`, objErr )
                f(objErr);
              })
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+90, err, req)
          logg.error( `pvSTR_${pvSTR}.${pvNERR+99}`, objErr )
          f(objErr);
        }
      });
    },
  
    async logout(user){
      let pvNERR=102000, pvSTR='logout', objErr;
      return new Promise((s, f) => {
        var qry = `UPDATE db10_0001.\`##sys_session\` SET dtFim=SYSDATE() WHERE aSession = ${user.sessID}`
        try       {
          pool
            .executeQuery(qry,null,pvSTR,null)
            .then( ()  => {
              s(true);
            })
            .catch(err => {
              objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+20, err)
              logg.error( `pvSTR_${pvSTR}.${pvNERR+29}`, objErr )
              f(objErr);
            })
        }
        catch(err){
          objErr = vtCONST.getErrMsg(fl, pvSTR, pvNERR+90, err)
          logg.error( `pvSTR_${pvSTR}.${pvNERR+99}`, objErr )
          f(objErr);
        }
      });
    },
  
  };
  
}
