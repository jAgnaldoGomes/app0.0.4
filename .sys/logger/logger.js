//logger.js
'use strict'
const winston = require('winston');
const DailyRotateFile = require('winston-daily-rotate-file');

/**
 * logg utilizado até 22/03/2025 20:00
const logger = winston.createLogger({
  format: winston.form/at.combine(
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'app.err', level: 'error' }),
    new winston.transports.File({ filename: 'app.inf', level: 'info' }),
  ],
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}
*/
const MySQLTransport = require('winston-mysql');

const options_default = {
  host      : process.env.DB_HOST,
  user      : process.env.DB_USER,
  password  : process.env.DB_PASS,
  database  : process.env.DB_NAME,
  table     : 'sys_logs_default',
};

//custom log table fields
const options_custom = {
  host      : process.env.DB_HOST,
  user      : process.env.DB_USER,
  password  : process.env.DB_PASS,
  database  : `${process.env.DB_NAME}_log`,
  table     : '_logerror',
  fields    : {
    meta        : 'sLOG',
    level       : 's1',
    responseTime: 's2',
    responseCode: 's3',
    fl          : 's4',
    fnc         : 's5',
    nerr        : 'n0',
    timestamp   : 'date',
    message     : 'memo1',
    req         : 'memo2',
    res         : 'memo3',
  }
};

//meta json log table fields
const options_logs = { /** EXEMPLO */
  host: 'localhost',
  user: 'logger',
  password: 'logger*test',
  database: 'db10_0001_log',
  table: 'sys_logs',
  fields: {level: 'level', meta: 'meta', message: 'message', timestamp: 'date'}
};

const logger = winston.createLogger({
  level: 'debug',
  //format: winston.format.json(),
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.printf(({ timestamp, level, message }) => `[${timestamp}] [${level.toUpperCase()}]: ${message}`)
  ),
  defaultMeta: {
    service: `${process.env.APP_TITLE}:${process.env.APP_VERSION}`
  },
  transports: [
    new DailyRotateFile({
      dirname: process.env.LOG_PASTA || './logs',
      filename: 'erros-%DATE%.log',
      datePattern: 'YYYY-MM-DD',
      level: 'error',
      maxFiles: process.env.LOG_RETENCAO_DIAS || '14d'
    }),
    new DailyRotateFile({
      dirname: process.env.LOG_PASTA || './logs',
      filename: 'producao-%DATE%.log',
      datePattern: 'YYYY-MM-DD',
      level: 'info',
      maxFiles: process.env.LOG_RETENCAO_DIAS || '14d'
    }),
    new winston.transports.File({ filename: '__combined.log', level: 'error', }),
    // new winston.transports.File({
    //   filename: 'app-error.log',
    //   level: 'error',
    //   format: combine(errorFilter(), timestamp(), json()), // combine???
    // }),
    // new winston.transports.Console({
    //   format: winston.format.simple(),
    // }),
    // or use: options_custom / options_json
    new MySQLTransport(options_custom),
    // new MySQLTransport(options_logs),
  ],
  errorHandlers: [
    new winston.transports.File({ filename: '__errors.log' }),
  ],
  exceptionHandlers: [
    new winston.transports.File({ filename: '__except.log' }),
  ],
  rejectionHandlers: [
    new winston.transports.File({ filename: '__reject.log' }),
  ],
});

module.exports = logger;