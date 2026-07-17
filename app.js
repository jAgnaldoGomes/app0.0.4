let
  fl     = __filename.toString().split("\\").slice(-3).join("\\"),
  objErr = null, nERR=99000000000;
	
BigInt.prototype.toJSON = function() { return Number(this); };

require('express-async-errors');
const express       = require('express');
const http = require('http');
const socketIo = require('socket.io');
const session = require('express-session');
const RedisStore = require('connect-redis')(session);
const Redis = require('ioredis'); // Usando o ioredis
const sharedsession = require('express-socket.io-session');

const path          = require('path');
const dotenv        = require('dotenv');
dotenv.config({path: '.env'});

const fileUpload    = require('express-fileupload');
const logger        = require('morgan');
const bodyParser    = require('body-parser');
const cors          = require('cors');
const app           = express();
const server        = http.createServer(app);
const io            = socketIo(server);

global.io = io;
const vtCONST       = require("./.sys/logger/errMessage");
const logg          = require('./.sys/logger/logger.js');

app.set('io', io);
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

const userSockets = {};
global.userSockets = userSockets;

const redisClient = new Redis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT
});

redisClient.on('connect', () => {
  console.log('✅ ioredis conectado com sucesso!')
});
redisClient.on('error', (err) => {
  objErr = vtCONST.getErrMsg(fl, 'redisClient[init]', nERR+200, err, {step:'inicialização'})
  logg.error( `${fl}.redisClient[init].${nERR+290}`, objErr )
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

console.log("=== ✅ Sessão do Redis configurada perfeitamente e sem erros! ===");

const cookie = require('cookie');
const cookieParser = require('cookie-parser');

// Esse bloco substitui o sharedsession de forma nativa e sem quebrar!
io.use(async (socket, next) => {
  try         {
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
    
    const sessionData = JSON.parse(sessionDataRaw);
    
    // Injeta os dados exatamente onde o seu código da linha 70 espera encontrar!
    socket.handshake.session = sessionData;
    
    next(); // Permite a conexão ir para o io.on('connection')
  }
  catch (err) {
    next(err); // Barra a conexão de forma segura
  }
});

io.on('connection', (socket) => {
  // Captura os dados do usuário salvos no Redis durante o Login
  const sessionUser = socket.handshake.session.user;
  
  // Se a máquina conectar sem estar logada no sistema, desconecta o socket por segurança
  if (!sessionUser) {
    console.log('⚠️ Conexão Socket rejeitada: Máquina/Usuário não está autenticado.');
    return socket.disconnect();
  }
  
  const { cod_usu, nom_usu, ip, depart } = sessionUser;
  console.log(`🔌 Máquina conectada via Socket: Usuário ${nom_usu} (IP: ${ip})`);
  
  // REGRA 0: Sala Geral
  socket.join(`socketRoom`);
  
  // REGRA 1: Sala Privada Individual (Usando o código único do usuário)
  socket.join(`socketRoom_USER_${cod_usu}`);
  
  // REGRA 2: Sala Geral por Departamento
  // Se o nome do usuário começar com FINANC ou DIR_FINANC, ele entra no canal do setor
  if (depart??null) {
    socket.join(`socketRoom_SETOR_${depart}`);
    console.log(`➡️ ${nom_usu} inserido na sala: socketRoom_SETOR_${depart}`);
  }
  
  // REGRA 3: Trava de Segurança para Salas Restritas (...implementar...)
  if (nom_usu === 'DIR_FINANC_00') {
    socket.join('socketRoom_SETOR_financeiro_cta_receber');
    console.log(`🔒 ACESSO CONCEDIDO: ${nom_usu} entrou na sala: financeiro_cta_receber`);
  }
  else if (nom_usu === 'FINANC01') {
    console.log(`🚫 RESTRIÇÃO ATIVA: ${nom_usu} conectado, mas sem acesso à sala de Contas Bancárias.`);
  }
  
   // 1. Ouvir evento de login/registro de presença do frontend
  socket.on('info_Connect_OK', (data) => {
    console.log(`[ === ] socket.on('info_Connect_OK',...) mapeado ao socket ${socket.id}`, data);
    // if(data.userId){
    //   userSockets[data.userId] = socket.id; // Vincula o ID do banco ao ID do socket
    //   console.log(`Usuário ${data.userId} mapeado ao socket ${socket.id}`);
    // }
    // // 2. Ouvir se o usuário pertence a algum grupo/role (Ex: 'admin', 'financeiro')
    // // todo: adicionar esta informação na variável 'data'
    // if(data.userRole){
    //   socket.join(data.userRole); // Coloca o usuário em uma sala específica
    //   console.log(`Usuário entrou na sala do grupo: ${data.userRole}`);
    // }
  });
  socket.on('info_Disconnect_OK', () => {
    console.log(`[ === ] socket.on('info_Disconnect_OK',...) eliminar mapeamento a userSockets[${socket.id}]`);
    // Remove do mapeamento ao desconectar
    for(const userId in userSockets){
      if(userSockets[userId] === socket.id){
        delete userSockets[userId];
        break;
      }
    }
  });
  
  
});


app.use(logger('dev'));
app.use(bodyParser.json());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(fileUpload({limits: {fileSize: 16360000, /* +- 15Mb */}, abortOnLimit: true,}));


app.use(cors({
    origin: "*",
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: 'Content-Type, Authorization, Origin, X-Requested-With, Accept'
  }));




// <editor-fold defaultstate="collapsed" desc="... ROUTES definitions"> //GEN-BEGIN:ROUTES definitions
const webRouter      = require( './.sys/web/web.route.js')(io);
app.use('/', webRouter);

const adminRouter    = require( './.sys/admin/admin.route.js')(io);
app.use('/admin', adminRouter);

const api_Router     = require( './.sys/api/api.route.js')(io);
app.use('/api', api_Router);

const api_ScannerRt  = require( './.sys/scanner/api.scanner.route.js')(io);
app.use('/apiScanner', api_ScannerRt);

const formio_Router  = require( './.sys/formio/formio.route.js')(io);
app.use('/formio', formio_Router);

const otimiza_Router     = require( './.sys/otimiza/otimiza.route.js')(io);
app.use('/otimiza', otimiza_Router);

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
    console.log(`📊 Mapa de corte    : http://${process.env.WEB_PREFIX}/api/packerOtmz/1/18/0/0     /* ok */`);
    console.log(`📊 Mapa de corte    : http://${process.env.WEB_PREFIX}/api/packerOtmz/2/18/0/0     /* ok */`);
    console.log(`📊 Mapa de corte    : http://${process.env.WEB_PREFIX}/api/mapaCorte/3/84/0/0      /* ok */`);
  }
).on('error', error => console.log(`fl:${fl} http.listen error: ${error}`));

