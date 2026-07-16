/* eslint-disable camelcase */

// <editor-fold defaultstate="collapsed" desc="... global variables"> //GEN-BEGIN:global variables
let
  nmColors   = [
    "Black",             "Blue",            "BlueViolet",
    "Brown",             "CadetBlue",       "Chocolate",
    "Coral",             "Crimson",         "DarkBlue",
    "DarkCyan",          "DarkGoldenRod",   "DarkGray",
    "DarkGreen",         "DarkKhaki",       "DarkMagenta",
    "DarkOliveGreen",    "DarkOrange",      "DarkOrchid",
    "DarkRed",           "DarkSalmon",      "DarkSeaGreen",
    "DarkSlateBlue",     "DarkSlateGray",   "DarkTurquoise",
    "DarkViolet",        "DeepPink",        "DeepSkyBlue",
    "DimGray",           "DodgerBlue",      "FireBrick",
    "ForestGreen",       "Indigo",          "Maroon",
    "MediumAquaMarine",  "MediumBlue",      "MediumOrchid",
    "MediumPurple",      "MediumSeaGreen",  "MediumSlateBlue",
    "MediumSpringGreen", "MediumTurquoise", "MediumVioletRed",
    "MidnightBlue",      "Navy",            "Orange",
    "OrangeRed",         "Purple",          "RebeccaPurple",
    "Red",               "RosyBrown",       "RoyalBlue",
    "SaddleBrown",       "Salmon",          "SandyBrown",
    "SeaGreen",          "SpringGreen",     "SteelBlue",
    "Tan",               "Teal",            "Thistle",
    "Tomato",            "Turquoise",       "Violet",
    "Yellow",            "YellowGreen"
  ],
  grColors   = {
    "Black"            : "#000000", "Blue"           : "#0000FF", "BlueViolet"     : "#8A2BE2",
    "Brown"            : "#A52A2A", "CadetBlue"      : "#5F9EA0", "Chocolate"      : "#D2691E",
    "Coral"            : "#FF7F50", "Crimson"        : "#DC143C", "DarkBlue"       : "#00008B",
    "DarkCyan"         : "#008B8B", "DarkGoldenRod"  : "#B8860B", "DarkGray"       : "#A9A9A9",
    "DarkGreen"        : "#006400", "DarkKhaki"      : "#BDB76B", "DarkMagenta"    : "#8B008B",
    "DarkOliveGreen"   : "#556B2F", "DarkOrange"     : "#FF8C00", "DarkOrchid"     : "#9932CC",
    "DarkRed"          : "#8B0000", "DarkSalmon"     : "#E9967A", "DarkSeaGreen"   : "#8FBC8F",
    "DarkSlateBlue"    : "#483D8B", "DarkSlateGray"  : "#2F4F4F", "DarkTurquoise"  : "#00CED1",
    "DarkViolet"       : "#9400D3", "DeepPink"       : "#FF1493", "DeepSkyBlue"    : "#00BFFF",
    "DimGray"          : "#696969", "DodgerBlue"     : "#1E90FF", "FireBrick"      : "#B22222",
    "ForestGreen"      : "#228B22", "Indigo"         : "#4B0082", "Maroon"         : "#800000",
    "MediumAquaMarine" : "#66CDAA", "MediumBlue"     : "#0000CD", "MediumOrchid"   : "#BA55D3",
    "MediumPurple"     : "#9370DB", "MediumSeaGreen" : "#3CB371", "MediumSlateBlue": "#7B68EE",
    "MediumSpringGreen": "#00FA9A", "MediumTurquoise": "#48D1CC", "MediumVioletRed": "#C71585",
    "MidnightBlue"     : "#191970", "Navy"           : "#000080", "Orange"         : "#FFA500",
    "OrangeRed"        : "#FF4500", "Purple"         : "#800080", "RebeccaPurple"  : "#663399",
    "Red"              : "#FF0000", "RosyBrown"      : "#BC8F8F", "RoyalBlue"      : "#4169E1",
    "SaddleBrown"      : "#8B4513", "Salmon"         : "#FA8072", "SandyBrown"     : "#F4A460",
    "SeaGreen"         : "#2E8B57", "SpringGreen"    : "#00FF7F", "SteelBlue"      : "#4682B4",
    "Tan"              : "#D2B48C", "Teal"           : "#008080", "Thistle"        : "#D8BFD8",
    "Tomato"           : "#FF6347", "Turquoise"      : "#40E0D0", "Violet"         : "#EE82EE",
    "Yellow"           : "#FFFF00", "YellowGreen"    : "#9ACD32"
  },
  fbgCOR     = ['#696969','#556B2F','#006400','#2F4F4F','#008080'],
  cboIEDest  = [
    {id:"1", dsc:"Contrib. ICMS (informar a I.E.)"},
    {id:"2", dsc:"Isento de Insc. no cad. de Contrib. ICMS"},
    {id:"9", dsc:"Não Contrib., que pode ou não possuir I.Est."}
  ],
  cboPG      = [{id:"1", dsc:"Em Aberto"}, {id:"2", dsc:"Quitado"}, {id:"-1", dsc:"Todos"}],
  cboSimNao  = [{id:"0", dsc:"Não"}, {id:"1", dsc:"Sim"}],
  cboIdtProd = [{id:"0", dsc:"Prod./Serv. p/ Venda"}, {id:"1", dsc:"Consumo Interno"}],
  cboTpPesJF = [{id:"0", dsc:"Jurídica"}, {id:"1", dsc:"Física"}],
  dtTpReg    = [{id:2,dsc:"Gera Crédito ICMS"}, {id:1,dsc:"Não Gera Crédito ICMS"}],
  cboTpArred = [{id:"1", dsc:"0,25"}, {id:"2", dsc:"0,05"}, {id:"3", dsc:"Não-Especificado"}],
  lengthMenu = [[8, 15, 25, 50, -1],[8, 15, 25, 50, 'All']],
  objLang    = {
    decimal       : ",",
    emptyTable    : "Nenhum dado a ser exibido neste contexto",
    info          : "Exibindo _START_ a _END_ de _TOTAL_ registros",
    infoEmpty     : "Exibindo 0 a 0 de 0 registros",
    infoFiltered  : "(filtrado do total de _MAX_ entradas)",
    infoPostFix   : "",
    thousands     : ".",
    lengthMenu    : "Registros a Exibir:_MENU_",
    loadingRecords: "Carregando...",
    processing    : "Processando",
    search        : "Localizar:",
    zeroRecords   : "Nenhum registro correspondente encontrado",
    paginate      : {
      first   : "Primeiro",
      last    : "Último",
      next    : "Próximo",
      previous: "Anterior"
    },
    aria          : {
      orderable       : "Ordenar por esta coluna",
      orderableReverse: "Reverter a ordem"
    }
  },
  regexNOME  = /^([A-Za-zéúíóáÉÚÍÓÁèùìòàçÇÈÙÌÒÀõãñÕÃÑêûîôâÊÛÎÔÂëÿüïöäËYÜÏÖÄ]+([\-'][A-Za-zéúíóáÉÚÍÓÁèùìòàçÇÈÙÌÒÀõãñÕÃÑêûîôâÊÛÎÔÂëÿüïöäËYÜÏÖÄ]+)?)( [A-Za-zéúíóáÉÚÍÓÁèùìòàçÇÈÙÌÒÀõãñÕÃÑêûîôâÊÛÎÔÂëÿüïöäËYÜÏÖÄ]+([\-'][A-Za-zéúíóáÉÚÍÓÁèùìòàçÇÈÙÌÒÀõãñÕÃÑêûîôâÊÛÎÔÂëÿüïöäËYÜÏÖÄ]+)?)+$/gm,
  regexCNPJ  = /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/,
  regexCPF   = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/,
  //regexCPFCNPJ = /(^\d{3}\.\d{3}\.\d{3}-\d{2}$)|(^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$)/,
  regexNCM   = /^\d{4}\?.\d{2}\?.\d{2}$/,
  regexCEST  = /^\d{7}$/,
  rgxCNPJ    = /^\d{16}$/,
  rgxCPF     = /^\d{11}$/,
  //rgxCPFCNPJ = /(^\d{11}$)|(^\d{16}$)/,
  rgxCEST    = /^\d{7}$/,
  rgxNCM     = /^\d{8}$/,
  regexIMG   = /\.(jpe?g|png|gif)$/i
;

// </editor-fold>//GEN-END:global variables

// <editor-fold defaultstate="collapsed" desc="... globalFunctions"> //GEN-BEGIN:globalFunctions

async function makeRow(data){
  let r = $(`#row_${data.obj[_tblSt[0].dataKey[0]]}`)
  if( r[0] ){
    // busca no servidor os dados com descrições que não fazem parte da tabela
    await _db
      .fetchData(`${_tblSt[0].data_url}${data.obj[_tblSt[0].dataKey[0]]}`)
      .then( async row => {
        let rData = {};
        await Object.keys(row.data[0]).forEach( rK => { Object.assign( rData, { [rK]:row.data[0][rK] } ) });
        _tbDfs[0].row(r).data(rData).draw(false);
      })
  }
  return true
}

async function getDscSKEY(sKey, objErr){
  //divModalBody.querySelectorAll('label').forEach(lbl=>{ console.log( lbl.innerHTML ) })
  let lb=null, lbls = window.document.querySelectorAll('label'),key=sKey.toLowerCase();
  if(lbls) lbls.forEach(lbl=>{ if ($(lbl).attr('for')===key) lb = lbl.innerHTML })
  return lb;
}

// </editor-fold>//GEN-END:globalFunctions
