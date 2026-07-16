let
  fl     = __filename.toString().split("\\").slice(-3).join("\\"),
  objErr = null, nERR=99000000000;
	
BigInt.prototype.toJSON = function() { return Number(this); };

require('express-async-errors');
const express       = require('express');
const path          = require('path');
const dotenv        = require('dotenv');
dotenv.config({path: '.env'});

const fileUpload    = require('express-fileupload');
const cookieParser  = require('cookie-parser');
const logger        = require('morgan');
const session       = require('express-session');
const RedisStore    = require('connect-redis')(session);
const bodyParser    = require('body-parser');
const cors          = require('cors');
const app           = express();
const http          = require('http').Server(app);
const socket        = require('socket.io');
const io            = socket(http);

global.io = io;
const vtCONST       = require("./.sys/logger/errMessage");
const logg          = require('./.sys/logger/logger.js');

app.set('io', io);
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

const userSockets = {};
global.userSockets = userSockets;

app.use(session({
    store: new RedisStore({
      host: process.env.REDIS_HOST,
      port: process.env.REDIS_PORT
    }),
    secret: process.env.REDIS_PASS,
    resave: true,
    saveUninitialized: true,
    // logErrors: ()=>{
    //   objErr = vtCONST.getErrMsg(fl, 'Redis.LOGG', nERR+100, { errMessage:'Erro ao processar a solicitação!'}, error)
    //   logg.info('Redis.LOGG:', JSON.stringify(objErr))
    // },
  }));
  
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

io.on('connection', (socket) => {
  // 1. Ouvir evento de login/registro de presença do frontend
  socket.on('register_user', (data) => {
    if (data.userId) {
      userSockets[data.userId] = socket.id; // Vincula o ID do banco ao ID do socket
      console.log(`Usuário ${data.userId} mapeado ao socket ${socket.id}`);
    }
    // // 2. Ouvir se o usuário pertence a algum grupo/role (Ex: 'admin', 'financeiro')
    // // todo: adicionar esta informação na variável 'data'
    // if (data.userRole) {
    //   socket.join(data.userRole); // Coloca o usuário em uma sala específica
    //   console.log(`Usuário entrou na sala do grupo: ${data.userRole}`);
    // }
  });
  socket.on('disconnect',        () => {
    // Remove do mapeamento ao desconectar
    for (const userId in userSockets) {
      if (userSockets[userId] === socket.id) {
        delete userSockets[userId];
        break;
      }
    }
  });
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

http.listen(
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

