module.exports = (io) => {
  
  const router = require( 'express' ).Router();
  const ctll = require('./scanner.controller.js')(io);
  
  const logg = require('../../.sys/logger/logger.js');
  
  let fl = __filename.toString().split("\\").slice(-3).join("\\");
  
  router.use((req, res, next)          => {
    let pvNERR=410000, pvSTR='middleware';
    if(!req.query){
      req.query.start = req.query.start ?? new Date().toISOString().split('T')[0];
      req.query.end = req.query.end ?? new Date(new Date().getTime()+(90 * (3600000*24))-(3600000*3)).toISOString().split('T')[0];
    }
    else          {
      // alterar / complementar informações que estejam em req.query
      if(!req.query.end) req.query.end = req.query.end ?? new Date(new Date().getTime()+(90 * (3600000*24))-(3600000*3)).toISOString().split('T')[0];
      if(!req.query.start) req.query.start = req.query.start ?? new Date(new Date().getTime()-(3600000*3)).toISOString().split('T')[0];
    }
    // logg.info(`=====${pvSTR}=====\n{time: ${new Date().getTime()},fl: ${fl},fnc:router.get(${pvSTR}),err:000000,msg:'', nerr: ${pvNERR+99},serr:API respondendo ao endereço ${req.url}}`);
    next();
  } );

// Cria um novo registro
  router.post( '/', async (req, res, next) => {
    await ctll.create(req, res, next)
  } );

// Recupera todos os registros
  router.get( '/', async (req, res, next) => {
    await ctll.read(req, res, next)
  } );

// Atualiza um registro pelo id
  router.put( '/', async (req, res, next) => {
    await ctll.update(req, res, next)
  } );

// Exclui um registro pelo id
  router.delete( '/', async (req, res, next) => {
    await ctll.delete(req, res, next)
  } );
  
  return router;
}
