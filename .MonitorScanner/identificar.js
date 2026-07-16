// <editor-fold defaultstate="collapsed" desc="... mapasAscIICode"> //GEN-BEGIN:mapasAscIICode
/*
 // TABELA UNIVERSAL DE CONVERSÃO DE SINAIS USB PARA CARACTERES
 const mapaTeclado = {
 4: 'a', 5: 'b', 6: 'c', 7: 'd', 8: 'e', 9: 'f', 10: 'g', 11: 'h', 12: 'i',
 13: 'j', 14: 'k', 15: 'l', 16: 'm', 17: 'n', 18: 'o', 19: 'p', 20: 'q',
 21: 'r', 22: 's', 23: 't', 24: 'u', 25: 'v', 26: 'w', 27: 'x', 28: 'y', 29: 'z',
 30: '1', 31: '2', 32: '3', 33: '4', 34: '5', 35: '6', 36: '7', 37: '8', 38: '9', 39: '0',
 40: 'ENTER'
 };
 
 const mapaASCII = {
 // === controle ========================================================================================
 0:'NULL',9:'TAB',10:'LF',13:'ENTER',27:'ESC',32:'SPACE',
 // === leitura numérica ================================================================================
 48:'0', 49:'1', 50:'2', 51:'3', 52:'4', 53:'5', 54:'6', 55:'7', 56:'8', 57: '9',
 // === leitura alfabeto UPPERCASE ======================================================================
 65:'A', 66:'B', 67:'C', 68:'D', 69:'E', 70:'F', 71:'G', 72:'H', 73:'I', 74:'J', 75:'K', 76:'L', 77:'M',
 78:'N', 79:'O', 80:'P', 81:'Q', 82:'R', 83:'S', 84:'T', 85:'U', 86:'V', 87:'W', 88:'X', 89:'Y', 90:'Z',
 // === leitura alfabeto LOWERCASE ======================================================================
 97:'a', 98:'b', 99:'c',100:'d',101:'e',102:'f',103:'g',104:'h',105:'i',106:'j',107:'k',108:'l',109:'m',
 110:'n',111:'o',112:'p',113:'q',114:'r',115:'s',116:'t',117:'u',118:'v',119:'w',120:'x',121:'y',122:'z'
 // =====================================================================================================
 }
 */
// </editor-fold>//GEN-END:mapasAscIICode
const HID = require('node-hid');

function identificarScanner(){
  console.log("=== LISTANDO DISPOSITIVOS HID CONECTADOS NO WINDOWS ===");
  
  try {
    const dispositivos = HID.devices();
    
    if (dispositivos.length === 0) {
      console.log("[!] Nenhum dispositivo USB-HID foi detectado. O leitor está conectado?");
    } else {
      dispositivos.forEach((disp, index) => {
        console.log(`\n[Dispositivo #${index + 1}]`);
        console.log(`- Fabricante:  ${disp.manufacturer || 'Não informado'}`);
        console.log(`- Produto   :  ${disp.product || 'Não informado'}`);
        console.log(`- Vendor ID :  ${disp.vendorId} (Hex: 0x${disp.vendorId.toString(16).toUpperCase()})`);
        console.log(`- Product ID:  ${disp.productId} (Hex: 0x${disp.productId.toString(16).toUpperCase()})`);
        console.log(`- SerialNum :  ${disp.serialNumber}`);
        console.log(`- Interface:   ${disp.interface}`);
        console.log(`- Usage Page:  ${disp.usagePage} / Usage: ${disp.usage}`);
        console.log("--------------------------------------------------");
      });
    }
  } catch (error) {
    console.error("[-] Erro ao listar dispositivos:", error.message);
  }
}

identificarScanner()