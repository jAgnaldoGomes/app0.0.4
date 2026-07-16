module.exports = (io) => {
  
  const router = require( 'express' ).Router();
  const ctll = require('./otimiza.controller.js')(io);
  
  const logg = require('../logger/logger.js');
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
  
  router.get('/help', (req, res, next) => {
    console.log(`fl: ${fl}:get(::/help) req.body:`,req.body)
    res.json({
      msg:{
        time: new Date().getTime(),
        fl: fl, fnc: pvSTR, purpose: 'Lista das rotas.',
        routes:{
          //Get
          0: {type: 'GET', route: '/', purpose:'reconhecimento'},
          //Create
          1: {type: 'GET', route: '/add', purpose:'Cria um novo projeto PCP', sintaxe: 'SERVER_URL/add?info1=valor1&info2=valor2&...'},
          2: {type: 'POST', route: '/', purpose:'Cria um novo projeto PCP', sintaxe: 'POST SERVER_URL/?info1=valor1&info2=valor2&...'},
          //Read
          3: {type: 'GET', route: '/list', purpose:'Lista os projetos PCP cadastrados', sintaxe: 'SERVER_URL/list?info1=valor1&info2=valor2&...'},
          4: {type: 'GET', route: '/list/id:', purpose:'Recupera os dados do projeto PCP solicitado', sintaxe: 'SERVER_URL/list/id:info1=valor1&info2=valor2&...'},
          //Del
          5: {type: 'GET', route: '/del', purpose:'Remove um projeto existente', sintaxe: 'SERVER_URL/del?info1=valor1'},
          6: {type: 'DEL', route: '/', purpose:'Remove um projeto existente', sintaxe: 'SERVER_URL/?info1=valor1'},
          
        }
      }
    });
  } );

// Cria um novo registro
  router.post( '/', async (req, res, next) => {
    await ctll.prj.create(req, res, next)
  } );

// Recupera todos os registros
  router.get( '/', async (req, res, next) => {
    await ctll.prj.read(req, res, next)
  } );

// Atualiza um registro pelo id
  router.put( '/', async (req, res, next) => {
    await ctll.prj.update(req, res, next)
  } );

// Exclui um registro pelo id
  router.delete( '/', async (req, res, next) => {
    await ctll.prj.delete(req, res, next)
  } );
  
// Itens da Orimização
// Recupera todos os registros
  router.get( '/prj_itn', async (req, res, next) => {
    console.log(`acionando a rota /otimiza/prj_itn`);
    await ctll.prj_itn.read(req, res, next)
  } );
  
  return router;
}
