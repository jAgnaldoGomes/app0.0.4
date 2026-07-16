
module.exports = (io) => {
  
  const router = require( 'express' ).Router();
  const ctll = require( "./transportador.controller.js" )(io);
/*
  const logg = require('../../.sys/logger/logger.js');
  const fl = __filename.toString().split("\\").slice(- 3).join("\\");
*/
// Cria um novo registro
  router.post( '/', async (req, res, next) => {
    // console.log(`fl: ${fl}:post(create)::req.body:`,req.body)
    await ctll.create(req, res, next)
  } );

// Recupera todos os registros
  router.get( '/', async (req, res, next) => {
    // console.log(`fl: ${fl}:get(read)::req.body:`,req.body)
    await ctll.read(req, res, next)
  } );

// Atualiza um registro pelo id
  router.put( '/', async (req, res, next) => {
    // console.log(`fl: ${fl}:put(update)::req.body:`,req.body)
    await ctll.update(req, res, next)
  } );

// Exclui um registro pelo id
  router.delete( '/', async (req, res, next) => {
    // console.log(`fl: ${fl}:delete(delete)::req.body:`,req.body)
    await ctll.delete(req, res, next)
  } );
  
  return router;
}
