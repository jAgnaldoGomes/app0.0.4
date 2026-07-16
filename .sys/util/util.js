const vtCONST = require("../logger/errMessage");

const logg = require('../logger/logger.js');
const path = require('path');
let nERR = 80000000, fl = __filename.toString().split("\\").slice(- 3).join("\\");

async function fncDeleteFile(pathFileNameToDELETE){
  // fs.unlink() will not work on a directory, empty or otherwise.
  // To remove a directory, use fs.rmdir().
  let fs = require('fs'), gutil = require('gulp-util');
  fs.access(pathFileNameToDELETE, fs.constants.R_OK | fs.constants.W_OK, (err) => {
    if (err){
      console.info(gutil.colors.red("O arquivo informado não está acessível."))
    }
    else{
      fs.stat(pathFileNameToDELETE, async function (err, stats) {
        console.log(gutil.colors.pink(stats));//here we got all information of file in stats variable
        if(err && err.code === 'ENOENT') { // file doens't exist
          console.info(gutil.colors.red("O arquivo informado não foi localizado."));
        }
        else if (err) { // other errors, e.g. maybe we don't have enough permission
          console.error(gutil.colors.red("Ocorreu um erro ao remover o arquivo informado."));
        }
        else {
          console.log(gutil.colors.green('Arquivo encontrado. Removendo...'));
          await fs
            .unlink(pathFileNameToDELETE)
            .then( ()=>{
            });
        }
      });
    }
  });
}

async function fncFolder(folderPath){
  return fncFS_Exist(folderPath);
}

async function fncFS_Exist(filePath){
  return(require('fs').existsSync(filePath));
}

async function uploadFile(req, res){
  let destFOLDER = '', destFileName = '', fileName = '', nERR = 88000;
  
  // Get the file(s) thats was set to our field named "image"
  const { image } = req.files;
  
  // If no image submitted, exit
  if (!image) {
    return res.status(400).json({ error: true, message: 'Nenhuma imagem selecionada!!!', errno: -(nERR + 101) });
  }
  
  const upFiles = [];
  const errors  = [];
  
  const processFile = async (file) => {
    let ext = file.name.split('.').slice(-1).join('.');
    switch (true) {
      case /^image/.test(file.mimetype):
        destFOLDER = path.join(__dirname, `../../public${req.query?.destFOLDER ?? 'image'}`).replaceAll('\\', '/');
        break;
      case /^application\/pdf/.test(file.mimetype):
        destFOLDER = path.join(__dirname, `../../public${req.query?.destFOLDER ?? 'pdf'}`).replaceAll('\\', '/');
        break;
      case '7zipxlsxdocx'.indexOf(ext)>-1 || /^application\/octet-stream/.test(file.mimetype):
        destFOLDER = path.join(__dirname, `../../public${req.query?.destFOLDER ?? 'compressed'}`).replaceAll('\\', '/');
        break;
      default:
        errors.push({ name: file.name, message: `Tipo de arquivo não permitido: ${file.mimetype}`, errno: -(nERR + 102) });
        return;
    }
  
    if (!(await fncFS_Exist(destFOLDER))) {
      return res.status(500).json({ error: true, message: `A Pasta destino não foi localizada!!!\n${destFOLDER}`, errno: -(nERR + 103) });
    }
    
    fileName = file.md5 + '.' + file.name.split('.').slice(-1).join('.');
    destFileName = path.join(destFOLDER, fileName);
    
    if (!(await fncFS_Exist(destFileName))) {
      try {
        await file.mv(destFileName);
        upFiles.push({
          name: file.name, fileName: fileName, mimetype: file.mimetype, size: file.size,
        });
      }
      catch (err) {
        console.log('err 201: ', err)
        errors.push({
          name: file.name, fileName: `${destFOLDER.split('/public')[1]}${fileName}`, mimetype: file.mimetype, size: file.size,
          errno: -(nERR + 201), message: `Erro ao gravar o arquivo no servidor.`
        });
      }
    }
    else                                    {
      errors.push({
        name: file.name, fileName: `${destFOLDER.split('/public')[1]}${fileName}`, mimetype: file.mimetype, size: file.size,
        errno: -(nERR + 202), message: `O arquivo [${file.name}] já se encontra no servidor!!!`
      });
    }
  };
  
  if (Array.isArray(image)) {
    for (const file of image) {
      await processFile(file);
    }
  }
  else                      {
    await processFile(image);
  }
  
  if (errors.length > 0) {
    return res.status(400).json({error: true, message: 'Alguns arquivos não foram processados.', details: errors, errno: - (nERR + 104)});
  }
  
  return res.json({ success: true, message: 'Arquivo(s) enviado(s) com sucesso.', files: upFiles });
}

module.exports = {
  fncDeleteFile,
  uploadFile,
  fncFS_Exist,
  fncFolder,
  fncFile: fncFS_Exist
}