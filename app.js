let
  fl     = __filename.toString().split("\\").slice(-3).join("\\"),
  objErr = null, nERR=99000000000;
	
BigInt.prototype.toJSON = function() { return Number(this); };

require('express-async-errors');
const express       = require('express');
const http          = require('http');
const socketIo      = require('socket.io');
const session       = require('express-session');
const RedisStore    = require('connect-redis')(session);
const Redis         = require('ioredis');

const path          = require('path');
const dotenv        = require('dotenv');
dotenv.config({path: '.env'});

const fileUpload    = require('express-fileupload');
const logger        = require('morgan');
const bodyParser    = require('body-parser');
const cors          = require('cors');
const app           = express();

const server = http.createServer(app);

const io = socketIo(server, {
  cors: {
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      callback(null, true);
    },
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Origin', 'X-Requested-With', 'Accept'],
    credentials: true // 🔥 OBRIGATÓRIO: Permite que o Socket.IO intercepte os cookies enviados pelo navegador
  }
});

global.io = io;

app.set('io', io); /** uso ==> req.app.io.emit('','')*/
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

const userSockets = {};
global.userSockets = userSockets;

const redisClient = new Redis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT
});

redisClient.on('error', (err) => {
  require('./.sys/logger/logger.js')
    .error( `${fl}.redisClient[init].${nERR+290}`, err )
  // console.error('❌ Erro no ioredis:', err)
});

const sessionMiddleware = session({
  store: new RedisStore({ client: redisClient, prefix: 'sess:' }),
  secret: process.env.REDIS_SKEY || 'FraseSecretaSegura123',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, httpOnly: true }
});
app.use(sessionMiddleware);

const cookie = require('cookie');
const cookieParser = require('cookie-parser');

io.use(async (socket, next) => {
  try         {
    // 💡 NOVA SALVAGUARDA: Se for o robô do agente se identificando, dá passagem livre!
    if (socket.handshake.query && socket.handshake.query.tipo === 'agente') {
      return next(); // Pula a validação de cookies e deixa conectar com segurança
    }
    
    const reqCookies = socket.handshake.headers.cookie;
    if (!reqCookies) return next(new Error('Acesso negado: Sem cookies'));
    
    const parsedCookies = cookie.parse(reqCookies);
    const rawSessionId = parsedCookies['connect.sid']; // Nome padrão do cookie do Express
    if (!rawSessionId) return next(new Error('Acesso negado: Sem cookie de sessão'));
    
    // Descriptografa o ID da sessão usando a sua chave secreta
    const sessionId = cookieParser.signedCookie(rawSessionId, process.env.REDIS_SKEY || 'FraseSecretaSegura123');
    if (!sessionId) return next(new Error('Acesso negado: Assinatura inválida'));
    
    // Busca o dado puro direto no ioredis
    const sessionDataRaw = await redisClient.get(`sess:${sessionId}`);
    if (!sessionDataRaw) return next(new Error('Acesso negado: Sessão expirada'));
    
    // Injeta os dados exatamente onde o seu código da linha 70 espera encontrar!
    socket.handshake.session = JSON.parse(sessionDataRaw);
    
    next();
  }
  catch (err) {
    next(err); // Barra a conexão de forma segura
  }
});

io.on('connection', async (socket) => {
  
  // 🔍 Captura o parâmetro de query enviado pelo agente
  const tipoConexao = socket.handshake.query.tipo;
  
  // Se vier com o parâmetro 'agente' OU não tiver cookies de sessão (garante que é o robô)
  const isAgente = tipoConexao === 'agente' || !socket.handshake.headers.cookie;
  
  // console.log(`🤖 [SERVIDOR] Validando entrada do agente: ${isAgente} (Query recebida: ${tipoConexao})`);
  if (isAgente) {
    // Captura o IP real de quem conectou (removendo o prefixo IPv6 do Node se houver)
    const clientIP = getRemoteIp(socket);
    const sktAgSCANNER = `sktRoom_AgSCNR_${clientIP.replaceAll('.', '')}`;// `sktRoom_SCANNER_${clientIP.replaceAll('.', '')}`;//
    
    socket.join(sktAgSCANNER);
    
    console.log(`🤖 [SERVIDOR] Agente conectado no IP [${clientIP}] -> Sala [${sktAgSCANNER}]`);
  
    socket.on('disconnect', (reason) => {
      console.log(`🤖 [SERVIDOR] Agente do IP [${clientIP}] desconectou. Motivo: ${reason}`);
      // esta mensagem deve ir para sktRoom_USER_{idUsuarioConectado}
      io.to(sktAgSCANNER).emit('info_AGENTESCANNERDESCONECTADO', { ip: clientIP });
    });
    return; // 🛑 IMPORTANTE: Corta aqui para o agente não ser barrado no if(!sessionUser) abaixo!
  }
  
  // Captura os dados do usuário salvos no Redis durante o Login
  const sessionUser = socket.handshake.session.user;
  
  if (!sessionUser) {
    //console.log('⚠️ Conexão Socket rejeitada: Máquina/Usuário não está autenticado.');
    return socket.disconnect();
  }
  //console.log(`🔌 Máquina conectada via Socket: Usuário ${sessionUser.nom_usu}`);
  
  const userId = sessionUser.cod_usu;
  const redisUserKey = `online:user:${userId}`;
  const redisRoomsKey = `online:user:${userId}:rooms`;
  
  try              {
    // 1. Salva os metadados do usuário em um HASH do Redis (Substitui o objeto local userSockets)
    await redisClient.hset(redisUserKey, {
      cod_usu: userId,
      nom_usu: sessionUser.nom_usu,
      ip: sessionUser.ip,
      socket_id: socket.id,
      connected_at: new Date().toISOString()
    });
    // Define um tempo de expiração de segurança (ex: 24h) para não acumular lixo se o servidor cair abruptamente
    await redisClient.expire(redisUserKey, 86400);
    
    // Função interna para registrar a sala no Redis e dar Join no Socket ao mesmo tempo
    const entrarNaSala = async (roomName) => {
      socket.join(roomName);
      await redisClient.sadd(redisRoomsKey, roomName); // SADD guarda em formato de Lista Única (Set)
    };
    
    // 2. Entrada nas salas e registro imediato no Redis
    await entrarNaSala(`sktRoom_AgSCNR_${sessionUser.ip.replaceAll('.','')}`);
    console.log(`➡️ [👤 ${sessionUser.ip}] entrou na sala [sktRoom_AgSCNR_${sessionUser.ip.replaceAll('.','')}]...`);
  
    await entrarNaSala(`sktRoom`);
    console.log(`➡️ [👤 ${sessionUser.nom_usu}] entrou na sala [sktRoom] GLOBAL...`);
    
    await entrarNaSala(`sktRoom_USER_${userId}`);
    console.log(`➡️ [👤 ${sessionUser.nom_usu}] entrou na sala [sktRoom_USER_${userId}] PARTICULAR...`);
    
    // Processamento de salas de SETOR dinâmicas
    if (sessionUser.perms && Array.isArray(sessionUser.perms)) {
      for (const perm of sessionUser.perms) {
        if (perm.perm && perm.isRoom) {
          const keys = Object.keys(perm);
          if (keys[2]) { // Garante que a terceira chave existe (equivalente ao i === 2)
            await entrarNaSala(`sktRoom_SETOR_${keys[2]}`);
            console.log(`➡️ [👤 ${sessionUser.nom_usu}] entrou na sala [sktRoom_SETOR_${keys[2]}]...`);
          }
        }
      }
    }
    // Define expiração na lista de salas também
    await redisClient.expire(redisRoomsKey, 86400);
    
  }
  catch (redisErr) {
    console.error(`❌ Erro ao registrar dados do usuário no Redis:`, redisErr);
  }
  
  // 3. Ouvir evento nativo de desconexão (Dispara sempre: fechamento de aba, queda de rede ou logout manual)
  socket.on('disconnect', async (reason) => {
    console.log(`\n🛑 [SERVIDOR] Desconectando [👤 ${sessionUser.nom_usu}]. Motivo: ${reason}`);
    const sktAgSCANNER = `sktRoom_AgSCNR_${sessionUser.ip.replaceAll('.','')}`;
    
    io.to(sktAgSCANNER).emit('comando_agente_scanner', { acao: 'STOP' });
    
    try {
      // Remove os registros do usuário ativos no Redis de forma limpa
      await redisClient.del(redisUserKey);
      await redisClient.del(redisRoomsKey);
      console.log(`🗑️ [SERVIDOR] Registros do usuário ${userId} removidos do Redis com sucesso.`);
    } catch (err) {
      console.error(`❌ Erro ao limpar chaves do Redis na desconexão:`, err);
    }
  });
  
  // 🛰️ Ouvintes para gerenciar o Agente do Scanner sob demanda
  socket.on('tela_scanner_aberta', () => {
    
    const sktAgSCANNER = `sktRoom_AgSCNR_${sessionUser.ip.replaceAll('.','')}`;
    console.log(`📢 [SERVIDOR] Usuário [${sessionUser.nom_usu}] abriu a tela do Scanner. Ativando agente no IP: ${sessionUser.ip}`);
    
    // Envia o comando de START apenas para as conexões vindas daquela máquina física
    
    io.to(sktAgSCANNER)
      .emit('comando_agente_scanner', { acao: 'START', userID: sessionUser.cod_usu });
  });
  
  socket.on('tela_scanner_fechada', () => {
    const sktAgSCANNER = `sktRoom_AgSCNR_${sessionUser.ip.replaceAll('.','')}`;
    console.log(`💤 [SERVIDOR] Usuário [${sessionUser.nom_usu}] saiu da tela do Scanner. Colocando agente em espera.`);
    
    // Envia o comando de STOP para o agente parar de processar dados
    
    io.to(sktAgSCANNER).emit('comando_agente_scanner', { acao: 'STOP' });
  });
  
  socket.on('info_OTIMIZA_InputToSave', (data) => {
    console.log(`[.#.#.#.] dados recebidos via info_OTIMIZA_InputToSave:`, data)
  })
});

app.use(logger('dev'));
app.use(bodyParser.json());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(fileUpload({limits: {fileSize: 16360000, /* +- 15Mb */}, abortOnLimit: true,}));

/*
app.use(cors({
    origin: "*",
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: 'Content-Type, Authorization, Origin, X-Requested-With, Accept'
  }));
*/
app.use(cors({
  // Permite dinamicamente a origem que fez a requisição (resolve o problema do '*' com cookies)
  origin: function (origin, callback) {
    // Permite requisições sem origem (como ferramentas de teste tipo Postman ou mobile)
    if (!origin) return callback(null, true);
    callback(null, true);
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: 'Content-Type, Authorization, Origin, X-Requested-With, Accept, Access-Control-Allow-Origin',
  credentials: true // 🔥 OBRIGATÓRIO: Permite que o Express receba e envie cookies/sessões
}));

// <editor-fold defaultstate="collapsed" desc="... ROUTES definitions"> //GEN-BEGIN:ROUTES definitions
const webRouter      = require( './.sys/web/web.route.js')(io);
app.use('/', webRouter);

const adminRouter    = require( './.sys/admin/admin.route.js')(io, redisClient);
app.use('/admin', adminRouter);

const api_Router     = require( './.sys/api/api.route.js')(io);
app.use('/api', api_Router);

const formio_Router  = require( './.sys/formio/formio.route.js')(io);
app.use('/formio', formio_Router);

const pcp__Router    = require( './.mod/pcp/pcp.route.js')(io);
app.use('/pcp', pcp__Router);

const scanner_Router = require( './.mod/scanner/scanner.route.js')(io);
app.use('/scanners', scanner_Router);

const transp_Router  = require( './.mod/transportador/transportador.route.js')(io);
app.use('/transportador', transp_Router);

const user_Router    = require( './.mod/user/user.route.js')(io);
app.use('/user', user_Router);

// </editor-fold>//GEN-END:ROUTES

// <editor-fold defaultstate="collapsed" desc="... .md icons"> //GEN-BEGIN:.md icons
/*
 ==================================================
 ▶️; 📌; 📬;
 🌐; 🟡; 🌍; ⚙;
 🔁; 🔄;
 👤; 🏗; 🏆; 💎; ☕; 🧵;
 👉; 🤝; 
 🔧; 🛠;
 🔒; 🔐; 🔑;
 🚀; 🔍; ✅;
 ⚠; 🎉; ❌;
 📘; 📜; 📄; 📋; 📝; 📚; 
 🗂; 📂;
 📧; 🧪; 📦; 📊; 
 💻; 📺; ✨; ❤;
 🚫; ⛔; 🌟; 📱; ⏰; 🖼️; 🎬; 🔊; ⏳; 
 🏷;️ 🤖; 🎯; 📢; 🚨; 💡; 📇; 💬;
 🏘; 📸; 🔗; 📞; 💰; 🧩; 🧠; 📍;  
 📈; 🔮; 🆘; 🔢; 
 ⚡; 🌙;
 
 */
// </editor-fold>//GEN-END:.md icons

// Middleware para limpar cache das páginas
app.use((req, res, next) => {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    next();
  });

function getRemoteIp(socket){
  return socket
    .handshake.address
    .replace('::ffff:', '')
    .replace('127.0.0.1', process.env.SRVNAME || 'localhost');
}

const os = require('os');
// Função para descobrir o IP local da máquina na rede
function getLocalIp() {
    const interfaces = os.networkInterfaces();
    for (let interfaceName in interfaces) {
        for (let iface of interfaces[interfaceName]) {
            // Filtra para pegar apenas IPv4 e que não seja o IP local (127.0.0.1)
            if (iface.family === 'IPv4' && !iface.internal) {
                return iface.address;
            }
        }
    }
    return 'localhost';
}
// const SERVER_IP = getLocalIp();
process.env.SRVNAME = getLocalIp();

process.env.URL_REDIS  = `${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`;
process.env.WEB_PREFIX = `${process.env.SRVNAME}:${process.env.SRVPORT}`;

process.env.HOST_URL = `${process.env.SRVNAME}:${process.env.SRVPORT}`;

server.listen(
  process.env.SRVPORT,
  process.env.SRVNAME,
  ()=>{
    console.log(`// =============================== ${fl}        `);
    console.log(`✅ [${new Date().toLocaleString().replace(',',' ')}] Servidor em execução...`);
    console.log(`🔍 Navegação        : http://${process.env.WEB_PREFIX}                             /* ok */`);
    console.log(`🌐 Administração    : http://${process.env.WEB_PREFIX}/admin                       /* ok */`);
    console.log('/* API no sistema   ===================================================           */');
    console.log(`📊 Adm Forms        : http://${process.env.WEB_PREFIX}/formio                      /* ok */`);
    console.log('/* analisando... ===============================================DIV====           */');
    console.log(`📊 Mapa de corte    : http://${process.env.WEB_PREFIX}/api/mapaCorte/3/84/0/0      /* ok */`);
    // console.log(`📊 Mapa de corte    : http://${process.env.WEB_PREFIX}/msgTEST_sktRoom_USER_4      /* ok */`);
    // console.log(`📊 Mapa de corte    : http://${process.env.WEB_PREFIX}/msgTEST_sktRoom             /* ok */`);
  }
).on('error', error => console.log(`fl:${fl} http.listen error: ${error}`));

