/**
 * Códigos de erros no uso do DataTable
 * "k is undefined"  => Erro na definição do DATA para a tabela, que deve ser: {data:[data]} no retorno do XYZ.model.js;
 * "m"               => falta definição da coluna em _tbDfs.columns
 * "f is null"       => definição das colunas para a criação da tabela em admin.route.js::::incs.columnsTitle
 * c[g] is undefined => qtd cols definidas no datatable !== colunas retornada com os dados, ver tDef.struct.tblHdr
 */

'use strict'
let
  // <editor-fold defaultstate="collapsed" desc="... Variáveis a alterar"> //GEN-BEGIN:Variáveis a alterar
  fl      = '_tdPcp.js',
  ioTitle = 'PCP',
  tblHdr  = {},
  arrCt   = {},
  arrRq   = {},
  cfg     = {},
  // </editor-fold>//GEN-END:Variáveis a alterar
  // <editor-fold defaultstate="collapsed" desc="... PopUp-Menu"> //GEN-BEGIN:PopUp-Menu
  // TODO: seguir exemplo em _tdPrevCtaDEB
  cMenu = null,
  _pop  = {
    contextMenu: async function(td, cellData, rowData, row, col, event){
      let m0=[],
        pX=(event.layerX-((window.innerWidth-310)/2)),
        oEvt = await _l.parseEvent(event, 'contextMenu');
      console.log(`oEvt:`, oEvt, oEvt.keys.ctrK?-3:3)
      m0[m0.length] = {content: `<a href="${HOST_URL}/api/mapaCorte/-3/${oEvt.objTRG.parentNode.id.split('_')[1]}/0/0">[-3] Acompanhar Corte de: ${cellData}</a>` };
      m0[m0.length] = {content: `<a href="${HOST_URL}/api/mapaCorte/3/${oEvt.objTRG.parentNode.id.split('_')[1]}/0/0">[3] Exibir Mapa de Corte para: ${cellData}</a>` };
      m0[m0.length] = '-';
      m0[m0.length] = {content: `Filtrar por: '${cellData}'`, callback: ()=> { $('input.form-control.form-control-sm').val(cellData).focus().click() }};
      m0[m0.length] = {content: `Remover filtro`, callback: (e)=> { $('input.form-control.form-control-sm').val('').focus().click() }};
      cMenu = new TinyPopupMenu({
        autoclose: true,
        position : TinyPopupMenu.Position.Top,
        margin   : 5,
        offset   : {x: pX, y: 0},
        stopClick: true,
        menuItems: m0
      })
      cMenu.open({ event });
    },
  },
  // </editor-fold>//GEN-END:PopUp-Menu
  // <editor-fold defaultstate="collapsed" desc="... Funções a alterar"> //GEN-BEGIN:Funções a alterar
  _fnc    = {
    makeFilter: async function(idDIV='divFiltroDtTB'){
      // let divF;
      // divF = $(`<div/>`, {class:'panel'})
      //   .append(
      //     $(`<div/>`, {class:'row'})
      //       .append(
      //         $(`<div/>`, {class:'col-11'})
      //           .append(
      //             $(`<div/>`, {class:'row'})
      //               .append(
      //                 $(`<div/>`, {class:'col-12'})
      //                   .append(
      //                     await _f.make.Form.controls.makeInputText('nomCLI','nomCLI',null,'form-control float-left',{})
      //                   )
      //               )
      //           )
      //           .append(
      //             $(`<div/>`, {class:'row'})
      //               .append(
      //                 $(`<div/>`, {class:'col-12'})
      //                   .append(
      //                     await _f.make.Form.controls.makeInputText('endCLI','endCLI',null,'form-control float-left',{})
      //                   )
      //               )
      //           )
      //       )
      //       .append(
      //         $(`<div/>`, {class:'col-1'})
      //           .append(
      //             _l.fmtBTN('reFillDtTB', 'reFillDtTB', 'imgs/backuppchover.png', 0)
      //           )
      //       )
      //   )
      // $(`#${idDIV}`).empty().append(divF)
    },
  
    lst_DblClick: async function(type, e){
      e.preventDefault();
      console.log(await _l.parseEvent(e, 'lst_DblClick'))
      await showDATA(type, -1, -1, e)
    },
  
    lst_RightClick: async function(e){
      e.preventDefault();
      // console.log(await _l.parseEvent(e, 'lst_RightClick'))
      await _pop.contextMenu(e.target, e.target.innerText, null, null, null, e)
    },
  
    tbl_DblClick: async function(e){
      e.preventDefault();
      console.log(await _l.parseParam('tbl_DblClick', -1, -1, e))
    },
  
    tbl_RightClick: async function(e){
      e.preventDefault();
      console.log(await _l.parseParam('tbl_RightClick', -1, -1, e))
      await _pop.contextMenu(e.target, e.target.innerText, null, null, null, e)
    },
  
    fmtRow: async function (row, data) {
      console.log(`fl:${fl}._fnc.fmtRow()`)
      return `<br>${data}</br>`;
    }
  }
  // </editor-fold>//GEN-END:Funções a alterar
;
// <editor-fold defaultstate="collapsed" desc="... DOM_Vars"> //GEN-BEGIN:DOM_Vars
var _tbDfs     = [],
  _tblSt       = {
    // <editor-fold defaultstate="collapsed" desc="... definição da tabela master de exibição de dados"> //GEN-BEGIN:definição da tabela master de exibição de dados
    0: {
      id        : 'tlvl0', // SEGUIR ESTE PADRÃO "tlvlN", onde N é o índice deste objeto
      data_url  : `${HOST_URL}/api/api_pcp?arrDT=1&id=`,
      title     : `Projetos Pcp - v2`,
      style     : 'width:100%;',
      dataKey   : ['cod'],
      dataDsc   : 'descricao',
      parentKey : [],
      event     : { // SE USAR O EVENTO NA LINHA NÃO USE O EVENTO NA CÉLULA, POIS PROVOCA DUPLICIDADE
        'contextmenu': async (e)=>{e.preventDefault();await _fnc.lst_RightClick(e);},
        'dblclick'   : async (e)=>{e.preventDefault();await _fnc.lst_DblClick('edt', e);},
      },
      dtOptions : {
        // todo: ainda não consegui o resultado correto. Verificar os exemplos em .#docs
        NOfooterCallback: ()=>function ( row, data, start, end, display ) {
            var j = 3, api = this.api();
            var nb_cols = api.columns().nodes().length;
            while(j < nb_cols){
              var pageTotal = api
                .column(j, { filter: 'applied' }) // { page: 'current'} pega a página atual; {filter: 'applied'} pega todas as páginas filtradas
                .data()
                .reduce((a, b) => {
                  // Garante que valores vazios ou nulos sejam tratados como 0
                  let val = (typeof a === 'string') ? a.replace(/[^\d.-]/g, '') * 1 : a;
                  let num = (typeof b === 'string') ? b.replace(/[^\d.-]/g, '') * 1 : b;
                  return (val || 0) + (num || 0);
                }, 0);
              $(api.column(j).footer()).html( // Update footer
                pageTotal > 0
                ? `Total: ${pageTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`
                : ""
              );
              j++;
            }
          },
        // ok, botões configuráveis
        Nobuttons         : { colvis:true,csv:true,excel:true,pdf:true,print:true }
      },
      // <editor-fold defaultstate="collapsed" desc="... tbType types..."> //GEN-BEGIN:... tbType types...
      // tbType    : 'childNONE', // não cria o botão de abertura da linha de detalhe
      // tbType    : 'childINFO', // usa as definições de _tblSt[tLevel].childObj[0].data_url, tem que habilitar .columns
      // tbType    : 'child_TBL', // usa as definições de _tblSt[tLevel].childObj[0].data_url........ DEFINIR .childObj
      tbType    : 'child_TAB', // exibe uma tab para cada childObj definida / TESTADO SOMENTE NO NÍVEL 0
      // tbType    : 'childDtTB', // usa as definições de _tblSt[idx_tbLst(logo abaixo)], não deve ser invocado em TABs
      // esta definição refere-se ao objeto atual, e não ao (CHILD) que será construído.
      // </editor-fold>//GEN-END:... tbType types...
      // idx_tbLst : null,
      columns   : [
        {
          // <editor-fold defaultstate="collapsed" desc="... coluna 0"> //GEN-BEGIN:coluna 0
          0: {
            src  : {
              data          : null,
              orderable     : false,
              width         : "16px",
              render        : function(){return '<i class="fa fa-plus-square" aria-hidden="true"/>';},
              className     : 'tbTypes-control tMaster',
              defaultContent: '',
            },
            type: 'BtnDETAIL', dtTblCol: true,
          },
          // </editor-fold>//GEN-END:coluna 0
          // <editor-fold defaultstate="collapsed" desc="... coluna 1"> //GEN-BEGIN:coluna 1
          1: {src: {data: 'cod', title: "*ID*", filterable:true}, req: true, dtTblCol: true,             formCtl:{row:1,XcolClass:"col-sm-2", ctl:{type:'hidden'}}},
          // </editor-fold>//GEN-END:coluna 1
          // <editor-fold defaultstate="collapsed" desc="... coluna 2"> //GEN-BEGIN:coluna 2
          2: {src : {data: 'descricao', title: "Descrição", filterable:true}, req: true, dtTblCol: true, formCtl:{row:1,colClass:"col-sm-12", ctl:{type:'text'}}},
          // </editor-fold>//GEN-END:coluna 2
          
          // <editor-fold defaultstate="collapsed" desc="... coluna 3"> //GEN-BEGIN:coluna 3
          3: {
            src : {
              data: 'm2chp',
              title: "m² Chp.",
              filterable:false,
              render: function (data, type){return (type === 'display')?(data??0).toFixed(2):data;}
            }, req: true, dtTblCol: true,                                         formCtl:{row:2,colClass:"col-sm-4", ctl:{type:'hidden', disabled:true}}
          },
          // </editor-fold>//GEN-END:coluna 3
          // <editor-fold defaultstate="collapsed" desc="... coluna 4"> //GEN-BEGIN:coluna 4
          4: {
            src : {
              data: 'm2Itens',
              title: "m² Ítens",
              filterable:false,
              render: function (data, type){return (type === 'display')?(data??0).toFixed(2):data;}
            }, req: true, dtTblCol: true,                                       formCtl:{row:2,colClass:"col-sm-4", ctl:{type:'hidden', disabled:true}}
          },
          // </editor-fold>//GEN-END:coluna 4
          // <editor-fold defaultstate="collapsed" desc="... coluna 5"> //GEN-BEGIN:coluna 5
          5: {
            src : {
              data: 'perApr',
              title: "% Aproveit.",
              filterable:false,
              render: function (data, type){return (type === 'display')?(data??0).toFixed(2):data;}
            }, req: true, dtTblCol: true,                                        formCtl:{row:2,colClass:"col-sm-4", ctl:{type:'hidden', disabled:true}}
          },
          // </editor-fold>//GEN-END:coluna 5
          
          // <editor-fold defaultstate="collapsed" desc="... coluna 6"> //GEN-BEGIN:coluna 6
          6: {
            src : {
              data: 'DtOtmiz',
              title: "Data Calc.",
              filterable:true,
              render: function (data, type) {
                if (type === 'display') {
                  return `${new Date(data).toLocaleString().split(',')[0]}`;
                }
                return data;
              }
            }, req: true, dtTblCol: true,                                       formCtl:{row:3,colClass:"col-sm-6", ctl:{type:'hidden', disabled:true}}
          },
          // </editor-fold>//GEN-END:coluna 6
          // <editor-fold defaultstate="collapsed" desc="... coluna 7"> //GEN-BEGIN:coluna 7
          7: {
            src : {
              data: 'QtPcs',
              title: "Qtd Pçs",
              filterable:true,
            }, req: true, dtTblCol: true,                                         formCtl:{row:3,colClass:"col-sm-6", ctl:{type:'hidden', disabled:true}}
          },
          // </editor-fold>//GEN-END:coluna 7
          // <editor-fold defaultstate="collapsed" desc="... coluna Z"> //GEN-BEGIN:coluna Z
          Z: {
            src : {
              data     : null,
              orderable: false,
              width    : '102px',
              render   : function(data, type){
                //              ( type,                   dtKey,  img,                                     btnTXT=null,tLVL=0)
                return _l.fmtBTN("edt", data[_tblSt[0].dataKey[0]], null,'<i class="fa fa-edit" aria-hidden="true"> </i>') +
                       _l.fmtBTN("del", data[_tblSt[0].dataKey[0]], null,'<i class="fa fa-trash" aria-hidden="true"> </i>') +
                       _l.fmtBTN("lst", data[_tblSt[0].dataKey[0]], null,'<i class="fa fa-book" aria-hidden="true"> </i>') +
                       _l.fmtBTN("etq", data[_tblSt[0].dataKey[0]], null,'<i class="fa fa-map" aria-hidden="true"> </i>')
              },
            },
            type: 'BtnACTIONS', dtTblCol: true,
          },
          // </editor-fold>//GEN-END:coluna Z
        },
      ],
      childObj  : [
        // <editor-fold defaultstate="collapsed" desc="... definição da tabela de exibição de dados"> //GEN-BEGIN:definição da tabela de exibição de dados
        {
          id        : "tabInfo",
          title     : "Itens do projeto",
          data_url  : `${HOST_URL}/api/pcp_itensprj?arrDT=1&pID=`,
          style     : 'width:100%;',
          dataKey   : ['cod_peditn'],
          dataDsc   : 'descricao',
          parentKey : ['cod', 'cod_ped'],
          // <editor-fold defaultstate="collapsed" desc="... tbType types..."> //GEN-BEGIN:... tbType types...
          // tbType    : 'childNONE', // não cria o botão de abertura da linha de detalhe
          // tbType    : 'childINFO', // usa as definições de _tblSt[tLevel].childObj[0].data_url, tem que habilitar .columns
          tbType    : 'child_TBL', // usa as definições de _tblSt[tLevel].childObj[0].data_url........ DEFINIR .childObj
          // tbType    : 'child_TAB', // exibe uma tab para cada childObj definida / TESTADO SOMENTE NO NÍVEL 0
          // tbType    : 'childDtTB', // usa as definições de _tblSt[idx_tbLst(logo abaixo)], não deve ser invocado em TABs
          // esta definição refere-se ao objeto atual, e não ao (CHILD) que será construído.
          // </editor-fold>//GEN-END:... tbType types...
          columns   : [
            {
              0: { // linha 1, 4 colunas:
                // <editor-fold defaultstate="collapsed" desc="... eventos da linha"> //GEN-BEGIN:eventos da linha
                event:{ // SE USAR O EVENTO NA LINHA NÃO USE O EVENTO NA CÉLULA, POIS PROVOCA DUPLICIDADE
                  'contextmenu': async (e)=>{ await _fnc.lst_RightClick(e); },
                  'dblclick': async (e)=>{ await _fnc.lst_DblClick('edtCHILD', e);},
                },
                // </editor-fold>//GEN-END:eventos da linha
                // <editor-fold defaultstate="collapsed" desc="... coluna 0"> //GEN-BEGIN:coluna 0
                0: {src: {data: "cod_itemCC", title: "O.Itn.CC", filterable:true}, req: true, dtTblCol: true,
                  formCtl:{row:1,colClass:"col-sm-3", ctl:{type:'text', disabled:true, arrFNC:{'change':async ()=>{ await _l.habDes(null, 'btSave')}}}}},
                // </editor-fold>//GEN-END:coluna 0
                // <editor-fold defaultstate="collapsed" desc="... coluna 1"> //GEN-BEGIN:coluna 1
                1: {src: {data: "qtd_item", title: "Qtd.", filterable:true}, req: true, dtTblCol: true,
                formCtl:{row:1,colClass:"col-sm-3", ctl:{type:'text', disabled:true, arrFNC:{'change':async ()=>{ await _l.habDes(null, 'btSave')}}}}},
                // </editor-fold>//GEN-END:coluna 1
                // <editor-fold defaultstate="collapsed" desc="... coluna 2"> //GEN-BEGIN:coluna 2
                2: {src: {data: "w_item", title: "Larg.", filterable:true}, req: true, dtTblCol: true,
                  formCtl:{row:1,colClass:"col-sm-3", ctl:{type:'text', disabled:true, arrFNC:{'change':async ()=>{ await _l.habDes(null, 'btSave')}}}}},
                // </editor-fold>//GEN-END:coluna 2
                // <editor-fold defaultstate="collapsed" desc="... coluna 3"> //GEN-BEGIN:coluna 3
                3: {src: {data: "h_item", title: "Alt.", filterable:true}, req: true, dtTblCol: true,
                  formCtl:{row:1,colClass:"col-sm-3", ctl:{type:'text', disabled:true, arrFNC:{'change':async ()=>{ await _l.habDes(null, 'btSave')}}}}},
                // </editor-fold>//GEN-END:coluna 3
                // <editor-fold defaultstate="collapsed" desc="... coluna 4"> //GEN-BEGIN:coluna 4
                4: {src: {data: "dsc_item", title: "Descrição.", filterable:true}, req: true, dtTblCol: true,
                  formCtl:{row:2,colClass:"col-sm-12", ctl:{type:'text', disabled:true, arrFNC:{'change':async ()=>{ await _l.habDes(null, 'btSave')}}}}},
                // </editor-fold>//GEN-END:coluna 4
                // <editor-fold defaultstate="collapsed" desc="... coluna 5"> //GEN-BEGIN:coluna 5
                5: {src: {data: "n_ap", title: "Apto.", filterable:true}, req: true, dtTblCol: true,
                  formCtl:{row:3,colClass:"col-sm-3", ctl:{type:'text', disabled:true, arrFNC:{'change':async ()=>{ await _l.habDes(null, 'btSave')}}}}},
                // </editor-fold>//GEN-END:coluna 5
                // <editor-fold defaultstate="collapsed" desc="... coluna 6"> //GEN-BEGIN:coluna 6
                6: {src: {data: "OS", title: "OS", filterable:true}, req: true, dtTblCol: true,
                  formCtl:{row:3,colClass:"col-sm-3", ctl:{type:'text', disabled:true, arrFNC:{'change':async ()=>{ await _l.habDes(null, 'btSave')}}}}},
                // </editor-fold>//GEN-END:coluna 6
                // <editor-fold defaultstate="collapsed" desc="... coluna 7"> //GEN-BEGIN:coluna 7
                7: {src: {data: "OSI", title: "OSI", filterable:true}, req: true, dtTblCol: true,
                  formCtl:{row:3,colClass:"col-sm-3", ctl:{type:'text', disabled:true, arrFNC:{'change':async ()=>{ await _l.habDes(null, 'btSave')}}}}},
                // </editor-fold>//GEN-END:coluna 7
                // <editor-fold defaultstate="collapsed" desc="... coluna 8"> //GEN-BEGIN:coluna 8
                8: {src: {data: "Compl", title: "Compl.", filterable:true}, req: true, dtTblCol: true,
                  formCtl:{row:3,colClass:"col-sm-3", ctl:{type:'text', disabled:true, arrFNC:{'change':async ()=>{ await _l.habDes(null, 'btSave')}}}}},
                // </editor-fold>//GEN-END:coluna 8
                // <editor-fold defaultstate="collapsed" desc="... coluna Z"> //GEN-BEGIN:coluna Z
                Z: {src : { data: null, }, type: 'BtnACTIONS',},
                // </editor-fold>//GEN-END:coluna Z
              },
            },
          ],
          active    : true,
        },
      ],
    },
    // </editor-fold>//GEN-END:definição da tabela master de exibição de dados
  };
// </editor-fold>//GEN-END:DOM_Vars

// <editor-fold defaultstate="collapsed" desc="... Criação do DataTable"> //GEN-BEGIN:Criação do DataTable

$(document).ready(async function(){
  cfg=await _l.getConfig();
  
  _tbDfs[0] = await _f
    .make.DtTable
    .makeDtTbl(_tblSt[0], 'dtTb0', 0, null, null);
  
  await _fnc.makeFilter();
  
  // <editor-fold defaultstate="collapsed" desc="... Gráfico HighCharts"> //GEN-BEGIN:Gráfico HighCharts
  /*if((oGRHC ?? false)){
    // Create chart
    var myChart = Highcharts.chart("hChart", {
      credits: {enabled: false,},
      chart  : {type: oGRHC.type},
      title  : {text: oGRHC.grTitle ?? 'Highchart Title'},
      series : [{data: chartData(_tbDfs[0])}]
    });
    // Set the data for the first series to be the map returned from the chartData function
    _tbDfs[0].on("draw", function(){
      myChart.series[0].setData(chartData(_tbDfs[0]));
    });
    
    function chartData(_tbDfs){
      var counts = {}, dt;
      // Count the number of entries for each office
      _tbDfs
        .column(oGRHC.filterColumn, {search: 'applied'})
        .data()
        .each(function(colK, colV){
          if(counts[colK]){counts[colK] ++;}
          else{counts[colK] = 1;}
        });
      dt = $.map(counts, function(val, key){
        return {name: key, y: val, };
      });
      return dt;
    }
  }*/
  // </editor-fold>//GEN-END:Gráfico HighCharts
  
});

// </editor-fold>//GEN-END:Criação do DataTable

// <editor-fold defaultstate="collapsed" desc="... socket.io"> //GEN-BEGIN:socket.io
$(async function(){
  'use strict'
  /**
   *
   * ESTE FORMULÁRIO NÃO ATIVA O SCANNER...
   *
   * PORTANTO NENHUMA DESTAS MENSAGENS SERÃO PROCESSADAS
   *
   * A MENOS QUE SEJA ADICIONADO O ATIVAMENTO AQUI.
   *
   */
  socket.on(`info_SCANNER_BcNOTFOUND`, async function(data){
    _l.toast
      .addToastBaloonMessage(
        `info_BCode_CodeNOTFOUND. Leitura de barcode efetuada::${JSON.stringify(data)}.`,
        'warning',
        `Informe ao desenvolvedor.`,
        null, null, true, 60000
      )
  });
  
  socket.on(`info_SCANNER_OK`, async function(data){
    console.log(`fl: ${fl}::socket.on('info_SCANNER_OK'); data`, data)
    _l.swall
      .addSwallDialog(
        '',      /* title,               */
        `<div class="card bg-success">
                   <div class="card-header">
                   <strong><h2>Scanner normalizado...</h2></strong>
                   </div>
                   <div class="card-body"><h2>
                     <br>Scanner normalizado em ${data.maquina}</h2>
                   </div>
                   </div>`,/* body,                */
        '',      /* footer,              */
        '',      /* icon,                */
        900,     /* width,               */
        'center',/* position = 'center', */
        5000     /* timer = 3000         */
      )
  });
  
  socket.on(`SCANNER_HOMOLOGAR`, async function(obj2Config){
    console.log(`fl: ${fl}::socket.on('SCANNER_HOMOLOGAR'); data`, obj2Config)
    _l.swall.swallAtribuirScanner(obj2Config).then(
      /* a homologação deve ser informada via socket.io ao agente para finalizar a configuração do scanner */
    )
  });
  
  socket.on(`info_SCANNER_NONE`, async function(data){
    console.log(`fl: ${fl}::socket.on('info_SCANNER_NONE'); data`, data)
    _l.swall
      .addSwallDialog(
        '',      /* title,               */
        `<div class="card bg-success">
                   <div class="card-header">
                   <strong><h2>Aguardando scanner...</h2></strong>
                   </div>
                   <div class="card-body">
                     <br>
                     <a href="${HOST_URL}/admin/scanners">
                       <h2>Atribuir scanner para a máquina: ${data.maquina}</h2>
                     </a>
                   </div>
                   </div>`,/* body,                */
        '',      /* footer,              */
        '',      /* icon,                */
        900,     /* width,               */
        'center',/* position = 'center', */
        60000     /* timer = 3000         */
      )
  });
  
  /**
   * implementação de autoresposta de mensagem no socket.io
   */
  socket.on(`info_SCANNER_KO`, (data, ack)=>{
    try {
      // ... processa os dados do scanner automaticamente ...
    
      console.log(`fl: ${fl}::socket.on('info_SCANNER_KO'); data`, data)
    _l.toast
      .addToastBaloonMessage(
        'Erro no Scanner',       // title,
        'danger', // msgType = 'success',
        `Erro no scanner em: ${data.maquina}`, // body,
        null,     // image,
        null,     // icon,
        true,     // autohide = true,
        1000,     // delay = 10000
        null, null
      )
      // Responde ao servidor imediatamente em segundo plano
      if (typeof ack === 'fn') {
        ack({ status: 'infoOK', timestamp: Date.now() });
      }
      
    } catch (error) {
      console.error("Erro ao processar dados");
    }
    
  });
  
});
// </editor-fold>//GEN-END:socket.io

// <editor-fold defaultstate="collapsed" desc="... ShowDATA"> //GEN-BEGIN:ShowDATA
/** chama a função de salvamento dos dados de acordo com o tipo do formulário */
async function showDATA(type, idREG, tLevel, e){
  let modalTitle = ``, urlDATAEDIT = ``, pidREG = -1, rowData = null, iTAB = -1, iTBL = -1,
    arrCt, arrPar,
    kALT = e?.altKey??false, kCTRL = e?.ctrlKey??false, kSHFT = e?.shiftKey??false;
  // console.log(`fl: ${fl} ==> type: ${type}, idREG: ${idREG}, tLevel: ${tLevel}, e.target:`, e?.target??'NullEvent_PARAM');
  arrPar = await _l.parseEvent( e, 'showDATA' );
  console.log(`showDATA arrPar:`, arrPar)
  if ( type==='reFillDtTB' ){
    /** Atualizar o DataTable ... dtTb0.ajax.url( 'scripts/cb2.php?search='+data.searchTerm ).reload(); */
    _tbDfs[tLevel].ajax.url( `${urlDATAEDIT}` )
    _tbDfs[tLevel].ajax.reload()
  }
  else {
    [type, tLevel, idREG, rowData, pidREG, iTAB, iTBL] = await _l.parseParam(type, idREG, tLevel, e);
    if (tLevel<0) return;
    console.log(`fl: ${fl} ==> type: ${type}, idREG: ${idREG}, tLevel: ${tLevel}, e.target:`, e?.target??'NullEvent_PARAM','\nrowData:',rowData);
    // console.log(`providenciar form para [${_tblSt[tLevel].tbType??'OPS!!'}],\n type:${type}, tLevel:${tLevel},\n idREG:${idREG}, pidREG: ${pidREG},\n iTAB:${iTAB}, iTBL: ${iTBL},\n rowData:`, rowData)
    modalTitle = `${(type.substr(0, 3) === 'add' || type === 'new' ? 'Inclusão' : (type === 'del' ? 'Remoção' : 'Edição'))} de `;
  
    if('.add.new'.indexOf(type.substr(0,3))>0) { pidREG = idREG; idREG = - 1 }
  
    if ( (tLevel??null) > -1 ){
      if((iTAB??0)>0)    {
        console.log(` .........  if       (${iTAB})`)
        modalTitle += `${_tblSt[tLevel].childObj[iTAB].title}`
        urlDATAEDIT = `${_tblSt[tLevel].childObj[iTAB].data_url}${pidREG ?? - 1}&id=${idREG ?? - 1}`;
        await _f.make.DtTable._struct_get(_tblSt[tLevel].childObj[iTAB])
        arrCt = _tblSt[tLevel].childObj[iTAB].struct.arrCtl
      }
      else        {
        console.log(` .........  if...else(${iTAB})`)
        modalTitle += `${_tblSt[tLevel].title}`
        urlDATAEDIT = `${_tblSt[tLevel].data_url}${idREG ?? - 1}`;
        await _f.make.DtTable._struct_get(_tblSt[tLevel])
        arrCt = _tblSt[tLevel].struct.arrCtl
      }
      
      switch(true){
        case (type==='etq')                       :
          urlDATAEDIT = `${HOST_URL}/api/pdfEtiquetas/${idREG}`
          window.location.href = urlDATAEDIT;
          return;
        case (type==='new')                       :
          idREG       = -1
          break;
        case (type.substr(0,3)==='del')           :
          let info    = parseInt($(`#${(tLevel?`tLvl${tLevel}`:'row')}_${idREG}`).attr('_info_')??-1)
          // console.log(` .........  info: ${info}`)
          if(info>-1||kSHFT) {
            if(info===0||kSHFT){
              await _l.swall.swallWizardDeleteRecord(
                /*url    :*/ urlDATAEDIT+'&endMsg={Ok:0, kO:1}',
                /*arrData:*/ Object.assign({ id: idREG}, (await _l.parseEvent(e,'showData')).rowData),
                /*method :*/ type,
              )
            }
            else               {
              _l.swall.addSwallMessage(
                /*title :*/ "Oops...",
                /*body  :*/ "<h4><a href='#'>Este registro não pode ser removido!</a></h4>",
                /*footer:*/ '<h3><a href="#">Verifique as dependências associativas<br>.</a></h3>',
                /*icon  :*/ "warning",
                /*width :*/ 800,
              );
            }
            return;
          }
          break;
        default                                   :
          /*switch(_tblSt[tLevel].tbType){
           case 'childINFO':
           console.log(` .........  default > childINFO`)
           break;
           case 'childDtTB':
           console.log(` .........  default > childDtTB`)
           break;
           case 'child_TAB':
           console.log(` .........  default > child_TAB > iTAB: ${iTAB}`)
           break;
           default:
           console.log(` .........  default >> ${_tblSt[tLevel].tbType}`)
           console.log(`providenciar form _tblSt[${tLevel}].tbType:${_tblSt[tLevel].tbType}, type:${type}`)
           }*/
      }
  
      if (type==='edt') urlDATAEDIT += '&ALL_COLS=true'
      
      console.log(`fl: ${fl}.showDATA urlDATAEDIT: ${urlDATAEDIT},\ntype: ${type} arrCt:`, arrCt )
      
      /** todo: refatorar esta função; para o utils.js */
      await makeBodyForm(type, tLevel, arrCt)
        .then( async modalbody => {
          await _f
            .make.Form
            .showModal(urlDATAEDIT, type, modalTitle, modalbody, 'xl', null, async ()=>{if(await _f.make.Form.validateForm()) await saveData();})
            .then(async (mdData)=>{
              /* todo: conferir aqui... e atualizar as demais utilizações */
              if      (type==='add')      { $(`#${_tblSt[tLevel].dataKey[0]}`).val((tLevel?pidREG:idREG))      }
              else if (type==='addCHILD') { $(`#${_tblSt[tLevel].parentKey[0]}`).val((tLevel?pidREG:idREG)) }
              else if (mdData)            { $('#id').val(idREG)                                             }
              else                        {
                $($('#fmdTableData')[0].children[0]).removeClass("modal-sm").addClass("modal-lg")
              }
            })
          if(type==="del") $('btSave').attr('disabled', true)
          else             await _l.habDes(null, 'btSave')
          //
          $('#iTAB').val(iTAB??'')
          $('#iTBL').val(iTBL??'')
          $('#tLevel').val(tLevel??'')
          return true;
        })
    }
    else {
      console.log(`Conferir chamada de showData com tLevel = ${tLevel}`)
    }
  }
}
// </editor-fold>//GEN-END:ShowDATA

// <editor-fold defaultstate="collapsed" desc="... makeBodyFORM"> //GEN-BEGIN:makeBodyFORM
/**
 * constrói o corpo do formulário para exibição dos dados
 */
async function makeBodyForm(type, tLevel){
  arrCt.id = "";
  let $f = $('<div class="form-group"/>')
 await _f.make.Form.makeHeaderFGrp($f)
  
  switch(type){
    case 'lst':
      _l.swall.addSwallMessage(`Exibir a lista dos itens do projeto!!!`)
      break
    case 'edtItnPED':
      /** SELECT q.cod_otmz, q.cod_peditn AS cod, q.cMT, q.cPR, q.Item, q.Compl, q.Apto, q.Larg, q.Alt, q.Qtd, q.OS, q.OSI, q.binary_proc,
       q.CT, q.LP, q.LM, q.DP, q.CL, q.BS, q.FU, q.JT, q.LQ, q.OP, q.AC, q.TP, q.INS, q.ET                 */
       
      $f.append( /*"cod_otmz":71,*/  $(`<input type="hidden" id="cod_otmz" name="cod_otmz" value="">`))
        .append( /*"cod_mat":null,*/$(`<input type="hidden" id="cMT" name="cMT" value="">`))
        .append( /*"cod_produto":null*/$(`<input type="hidden" id="cPR" name="cPR" value="">`))
        .append( /*"binary_proc":null*/$(`<input type="hidden" id="binary_proc" name="binary_proc" value="">`))
        
        .append($('<div class="row"/>')
          .append(// "item":"Superior - VAO 1",
            $('<div class="col-4"/>')
              .append($('<label for="item">Descrição do item</label>'))
              .append(
                $(`<input type="text" placeholder="Descrição do item" class="form-control" id="item" name="item" autocomplete="off" value="">`)
                  .on('change', async ()=>{await _l.habDes(null, 'btSave')})
              )
          )
          .append(// "Compl":"MM. PIRAPORA",
            $('<div class="col-3"/>')
              .append($('<label for="Compl">Complemento</label>'))
              .append(
                $(`<input type="text" placeholder="Complemento" class="form-control" id="Compl" name="Compl" autocomplete="off" value="">`)
                  .on('change', async ()=>{await _l.habDes(null, 'btSave')})
              )
          )
          .append(// "n_ap":"P01",
            $('<div class="col-1"/>')
              .append($('<label for="n_ap">n_ap</label>'))
              .append(
                $(`<input type="text" placeholder="n_ap." class="form-control" id="n_ap" name="n_ap" autocomplete="off" value="">`)
                  .on('change', async ()=>{await _l.habDes(null, 'btSave')})
              )
          )
          .append(// "w_item":3180,
            $('<div class="col-1"/>')
              .append($('<label for="w_item">Larg.</label>'))
              .append(
                $(`<input type="text" placeholder="Larg." class="form-control" id="w_item" name="w_item" autocomplete="off" value="">`)
                  .on('change', async ()=>{await _l.habDes(null, 'btSave')})
              )
          )
          .append(// "h_item":1213,
            $('<div class="col-1"/>')
              .append($('<label for="h_item">Alt</label>'))
              .append(
                $(`<input type="text" placeholder="Alt." class="form-control" id="h_item" name="h_item" autocomplete="off" value="">`)
                  .on('change', async ()=>{await _l.habDes(null, 'btSave')})
              )
          )
          .append(// "OS":null,
            $('<div class="col-1"/>')
              .append($('<label for="OS">OS</label>'))
              .append(
                $(`<input type="text" placeholder="OS" class="form-control" id="OS" name="OS" autocomplete="off" value="">`)
                  .on('change', async ()=>{await _l.habDes(null, 'btSave')})
              )
          )
          .append(// "OSI":null,
            $('<div class="col-1"/>')
              .append($('<label for="OSI">OSI</label>'))
              .append(
                $(`<input type="text" placeholder="OS" class="form-control" id="OSI" name="OSI" autocomplete="off" value="">`)
                  .on('change', async ()=>{await _l.habDes(null, 'btSave')})
              )
          )
        )
        
        .append($('<div class="row"/>')
          .append($('<table/>',{style:'border:1px; width: 100%'})// "binary_proc":10241,
            .append($('<thead style="font-size: 1.5em"/>')
              .append($('<th style="width=8.33%">CT</th>'))
              .append($('<th style="width=8.33%">LP</th>'))
              .append($('<th style="width=8.33%">LM</th>'))
              .append($('<th style="width=8.33%">DP</th>'))
              .append($('<th style="width=8.33%">CL</th>'))
              .append($('<th style="width=8.33%">BS</th>'))
              .append($('<th style="width=8.33%">FU</th>'))
              .append($('<th style="width=8.33%">JT</th>'))
              .append($('<th style="width=8.33%">LQ</th>'))
              .append($('<th style="width=8.33%">OP</th>'))
              .append($('<th style="width=8.33%">AC</th>'))
              .append($('<th style="width=8.33%">TP</th>'))
              .append($('<th style="width=8.33%">IN</th>'))
              .append($('<th style="width=8.33%">ET</th>'))
            )
            .append($('<tr/>')
              .append($('<td><input type="checkbox" class="form-control" id="CT" name="CT" value=""></td>'))
              .append($('<td><input type="checkbox" class="form-control" id="LP" name="LP" value=""></td>'))
              .append($('<td><input type="checkbox" class="form-control" id="LM" name="LM" value=""></td>'))
              .append($('<td><input type="checkbox" class="form-control" id="DP" name="DP" value=""></td>'))
              .append($('<td><input type="checkbox" class="form-control" id="CL" name="CL" value=""></td>'))
              .append($('<td><input type="checkbox" class="form-control" id="BS" name="BS" value=""></td>'))
              .append($('<td><input type="checkbox" class="form-control" id="FU" name="FU" value=""></td>'))
              .append($('<td><input type="checkbox" class="form-control" id="JT" name="JT" value=""></td>'))
              .append($('<td><input type="checkbox" class="form-control" id="LQ" name="LQ" value=""></td>'))
              .append($('<td><input type="checkbox" class="form-control" id="OP" name="OP" value=""></td>'))
              .append($('<td><input type="checkbox" class="form-control" id="AC" name="AC" value=""></td>'))
              .append($('<td><input type="checkbox" class="form-control" id="TP" name="TP" value=""></td>'))
              .append($('<td><input type="checkbox" class="form-control" id="IN" name="IN" value=""></td>'))
              .append($('<td><input type="checkbox" class="form-control" id="ET" name="ET" value=""></td>'))
            )
          )
        )
      break;
    case 'delCHILD':
    case 'addCHILD':
    case 'edtCHILD':
    break;
    default:
      $f.append($('<div class="row"/>')
        .append(// descricao,
          $('<div class="col-12"/>')
            .append($('<label for="descricao">Descrição>'))
            .append($(`<input type="text" placeholder="Descrição" class="form-control" id="descricao" name="descricao" autocomplete="off" value="">`))
        )
      );
      
  }
  return $f
}
// </editor-fold>//GEN-END:makeBodyFORM

// <editor-fold defaultstate="collapsed" desc="... saveData"> //GEN-BEGIN:saveData
/** chama a função de salvamento dos dados de acordo com o tipo do formulário */
async function saveData(){
  await _f.make.Form.saveData(null)
}
// </editor-fold>//GEN-END:saveData
