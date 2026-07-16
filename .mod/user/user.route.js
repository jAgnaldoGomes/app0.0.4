
module.exports = (io) => {
  
  const router = require( 'express' ).Router();
  const ctll = require( "./user.controller.js" )(io);

// Cria um novo registro
  router.post( '/', async (req, res, next) => { await ctll.create(req, res, next) } );

// Recupera todos os registros
  router.get( '/', async (req, res, next) => { await ctll.read(req, res, next) } );

// Atualiza um registro pelo id
  router.put( '/', async (req, res, next) => { await ctll.update(req, res, next) } );

// Exclui um registro pelo id
  router.delete( '/', async (req, res, next) => { await ctll.delete(req, res, next) } );
  
  return router;
}
