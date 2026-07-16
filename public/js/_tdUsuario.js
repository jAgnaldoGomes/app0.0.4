/**
 * Códigos de erros no uso do DataTable
 * "k is undefined"  => Erro na definição do DATA para a tabela, que deve ser: {data:[data]} no retorno do XYZ.model.js;
 * "m"               => falta definição da coluna em _tbDfs.columns
 * "f is null"       => definição das colunas para a criação da tabela em admin.route.js::::incs.columnsTitle
 * c[g] is undefined => qtd cols definidas no datatable !== colunas retornada com os dados, ver tDef.struct.tblHdr
 */

// <editor-fold defaultstate="collapsed" desc="... Variáveis do form"> //GEN-BEGIN:Variáveis do form
'use strict'
let
  // <editor-fold defaultstate="collapsed" desc="... Variáveis a alterar"> //GEN-BEGIN:Variáveis a alterar
  fl      = '_tdUsuario.js',
  ioTitle = 'Usuario',
  tblHdr  = {},
  arrCt   = {},
  arrRq   = {},
  cfg     = {},
  // </editor-fold>//GEN-END:Variáveis a alterar
  // <editor-fold defaultstate="collapsed" desc="... Tiny-PopUp-Menu"> //GEN-BEGIN:Tiny-PopUp-Menu
  // TODO: seguir exemplo em _tdPrevCtaDEB
  cMenu = null,
  _pop  = {
    contextMenu: async function(td, cellData, rowData, row, col, event){
      let m0=[], pX=(event.layerX-((window.innerWidth-310)/2));
      m0[m0.length] = {content: `Filtrar por: '${cellData}'`, callback: ()=> { $('input.form-control.form-control-sm').val(cellData).focus().click() }};
      switch(col){
        case 1:
          break
        case 2:
          m0[m0.length] = '-';
          let m1 = [];
          m1.push({content: `Fazer alguma coisa com '${cellData}'`, callback: ()=> { this.popMenuFnc.alert1(td, 'particularidade da célula...') }});
          m1.push({content: `Filtrar MENOR QUE: '${cellData}'`, callback: ()=> { $('input.form-control.form-control-sm').val(cellData).focus().click() }});
          m0[m0.length] = {content: `Submenu XYZ`, items: m1};
          break
        case 3:
          break
      }
      m0[m0.length] = '-';
      m0[m0.length] = {content: `Remover filtro`, callback: (e)=> { $('input.form-control.form-control-sm').val('').focus().click() }};
      cMenu = new TinyPopupMenu({
        autoclose: true,
        position : TinyPopupMenu.Position.Top,
        margin   : 5,
        offset   : {x: pX, y: 0},
        // className: '',
        // arrow    : true,
        stopClick: true,
        menuItems: m0
      })
      cMenu.open({ event });
    },
    popMenuFnc: {
      alert1: async function( td, msg){
        alert(`Esta função é particular deste formulário/tabela.\n\n${msg+'\n\n'+td.innerText}`)
      }
    }
  },
  // </editor-fold>//GEN-END:Tiny-PopUp-Menu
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
      console.log(await _l.parseEvent(e, 'lst_RightClick'))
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
      data_url  : `${HOST_URL}/user?arrDT=1&id=`,
      title     : `Usuários do Sistema`,
      style     : 'width:100%;',
      dataKey   : ['cod_usu'],
      dataDsc   : 'nom_usu',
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
        Nobuttons         : { colvis:true,csv:true,excel:true,pdf:true,print:true }
      },
      // <editor-fold defaultstate="collapsed" desc="... tbType types..."> //GEN-BEGIN:... tbType types...
      tbType    : 'childNONE', // não cria o botão de abertura da linha de detalhe
      // tbType    : 'childINFO', // usa as definições de _tblSt[tLevel].childObj[0].data_url, tem que habilitar .columns
      // tbType    : 'child_TBL', // usa as definições de _tblSt[tLevel].childObj[0].data_url........ DEFINIR .childObj
      // tbType    : 'child_TAB', // exibe uma tab para cada childObj definida / TESTADO SOMENTE NO NÍVEL 0
      // tbType    : 'childDtTB', // usa as definições de _tblSt[idx_tbLst(logo abaixo)], não deve ser invocado em TABs
      // esta definição refere-se ao objeto atual, e não ao (CHILD) que será construído.
      // </editor-fold>//GEN-END:... tbType types...
      columns   : [
        {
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
          1: {src: {data: "nom_usu", title: "Nome do usuário",    filterable:true},          req:  true, dtTblCol:  true,
            formCtl:{row:1,colClass:"col-sm-11", ctl:{type:'text',  arrFNC:{'change':async ()=>{ await _l.habDes(null, 'btSave')}}}}},
          2: {src: {data: "msg_usu", title: "Mensagem ao usuário"},                          req: false, dtTblCol: false,
            formCtl:{row:2,colClass:"col-sm-12", ctl:{type:'text',  arrFNC:{'change':async ()=>{ await _l.habDes(null, 'btSave')}}}}},
          3: {src: {data: "email_usu", title: "eMail do usuário", filterable:true},          req: false, dtTblCol:  true,
            formCtl:{row:3,colClass:"col-sm-12", ctl:{type:'text',  arrFNC:{'change':async ()=>{ await _l.habDes(null, 'btSave')}}}}},
          4: {
            src: {
              data: "idt_usrativo",
              title: "Usr Ativo",
              render: function (data, type) {
                if (type === 'display') {
                  return `${(data??0)===1?'A':'Ina'}tivo`;
                }
                return data;
              }
            },                                                  req: false, dtTblCol:  true,
            formCtl:{row:1,colClass:"col-sm-1", ctl:{type:'select', arrFNC:{'change':async ()=>{ await _l.habDes(null, 'btSave')}},
                fetch:{url:cboSimNao, colID:'id',colDSC:'dsc'}}}
          },
          5: {src: {data: "avatar", title: "Avatar do Usuário", type:'text'},                  req:false, dtTblCol: false, //type: 'hidden',
            formCtl : {row : 8, colClass: "col-sm-12", ctl: {type: 'img', arrFNC: {'change': async() => { alert('ALTERAR AQUI')}}}}},
          Z: {
            src : {
              data     : null,
              orderable: false,
              width    : '102px',
              render   : function(data, type){
                //              ( type,                   dtKey,  img,                                     btnTXT=null,tLVL=0)
                return _l.fmtBTN("edt", data[_tblSt[0].dataKey[0]], null,'<i class="fa fa-edit" aria-hidden="true"> </i>') +
                       _l.fmtBTN("del", data[_tblSt[0].dataKey[0]], null,'<i class="fa fa-trash" aria-hidden="true"> </i>') +
                       _l.fmtBTN("pwd", data[_tblSt[0].dataKey[0]], null,'<i class="fa fa-key" aria-hidden="true"> </i>')
              },
            },
            type: 'BtnACTIONS', dtTblCol: true,
          },
        },
      ],
      //childObj  : [],
    },
  };
// </editor-fold>//GEN-END:DOM_Vars
// </editor-fold>//GEN-END:Variáveis do form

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
  socket.on(`info_DB_ERROR`, async function(data){
    _l.toast.addToastBaloonMessage(`info_DB_ERROR. Erro de acesso ao Banco de Dados::${_tblSt[0].title}.`, 'warning',
      `Comunique ao administrador.`, null, null, true, 300000)
  });
  
  // <editor-fold defaultstate="collapsed" desc="... Master Table - Nível 0"> //GEN-BEGIN:Master Table - Nível 0
  socket.on(`info_${ioTitle}_ADD_OK`, async function(data){
    // console.log(`fl: ${fl}::socket.on(`info_${ioTitle}_ADD_OK`); data`, data)
    _l.toast.addToastBaloonMessage(
      `Inclusão de ${_tblSt[0].title}.`,
      'success',
      `As informações de:<br><strong>${data.obj[_tblSt[0].dataDsc]}</strong><br>foram adicionadas.`
    )
    await makeRow(data).then( async()=>{ await _f.modalClose(modalID); })
    $(`#row_undefined`).attr('id', `row_${data.obj[_tblSt[0].dataKey[0]]}`)
  });
  socket.on(`info_${ioTitle}_UPD_OK`, async function(data){
    console.log(`fl: ${fl}::socket.on(info_${ioTitle}_UPD_OK); data`, data)
    _l.toast.addToastBaloonMessage(
      `Atualização de  ${_tblSt[0].title}.`,
      'success',
      `As informações de:<br><strong>ID: ${data.obj[_tblSt[0].dataKey[0]]} - ${data.obj[_tblSt[0].dataDsc]}</strong><br>foram atualizadas.`
    )
  
    await _l.setImgEl( $(`#user-img1-${data.obj.cod_usu}`) , data.obj.avatar)
    await _l.setImgEl( $(`#user-img2-${data.obj.cod_usu}`) , data.obj.avatar)
    await _l.setImgEl( $(`#user-img3-${data.obj.cod_usu}`) , data.obj.avatar)
    await makeRow(data).then( async()=>{ await _f.modalClose(modalID); })
  });
  socket.on(`info_${ioTitle}_DEL_OK`, async function(data){
   console.log(`fl: ${fl}::socket.on(info_${ioTitle}_DEL_OK); data`, data)
    _l.toast.addToastBaloonMessage(
      `Remoção de ${_tblSt[0].title}.`,
      'success',
      `As informações de:<br><strong>ID: ${data.obj[_tblSt[0].dataKey[0]]} - ${data.obj[_tblSt[0].dataDsc]}</strong><br>foram removidas.`
    )
    await _f.modalClose(modalID);
    _tbDfs[0].row($(`#row_${data.obj[_tblSt[0].dataKey[0]]}`)).remove().draw(false);
  });
  
  socket.on(`info_${ioTitle}_ADD_KO`, async function(data){
    console.log(`fl: ${fl}::socket.on(info_${ioTitle}_ADD_KO); data`, data)
    await getDscSKEY(data.sKey??'')
      .then( lbl =>{
        if (lbl){data.message = data.message.replace(data.sKey, `"${lbl}"`)}
      }).catch( dataErr =>{
        console.log('dataErr em getDscSKEY:', dataErr)
      });
    Swal.fire({
      icon  : "error",
      width : 800,
      title : ` Oops... Inclusão de ${_tblSt[0].title}.<br>${data.nerr??''}`,
      //text  : `Este registro não pode ser removido...<br>Confira os dados e repita a operação.`,
      footer: `<div style="display: flex"><a href="#"><h4>${data.message??data.sqlMessage}</h4></a></div>`
    });
  });
  socket.on(`info_${ioTitle}_UPD_KO`, async function(data){
    console.log(`fl: ${fl}::socket.on(info_${ioTitle}_UPD_KO); data`, data)
    await getDscSKEY(data.sKey??'')
      .then( lbl =>{
        if (lbl){data.message = data.message.replace(data.sKey, `"${lbl}"`)}
      }).catch( dataErr =>{
        console.log('dataErr em getDscSKEY:', dataErr)
      });
    Swal.fire({
      icon  : "error",
      width : 800,
      title : ` Oops... Atualização de ${_tblSt[0].title}.<br>${data.body[_tblSt[0].dataDsc]}`,
      //text  : `Esta solicitação não pode ser atendida...<br>Confira os dados e repita a operação.`,
      footer: `<div style="display: flex"><a href="#"><h4>${data.errMessage??data.message??data.sqlMessage}</h4></a></div>`
    });
  });
  socket.on(`info_${ioTitle}_DEL_KO`, async function(data){
    // console.log(`fl: ${fl}::socket.on(info_${ioTitle}_DEL_KO); data`, data)
    await getDscSKEY(data.sKey??'').then( lbl =>{
      if (lbl){data.message = data.message.replace(data.sKey, `"${lbl}"`)}
    }).catch( dataErr =>{
      console.log('dataErr em getDscSKEY:', dataErr)
    });
    Swal.fire({
      icon  : "error",
      width : 800,
      title : ` Oops... Remoção de ${_tblSt[0].title}.<br>${data.body[_tblSt[0].dataDsc]}`,
      //text  : `Este registro não pode ser removido...<br>Confira os dados e repita a operação.`,
      footer: `<div style="display: flex"><a href="#"><h4>${data.message??data.sqlMessage}</h4></a></div>`
    });
    
  });
  // </editor-fold>//GEN-END:Master Table - Nível 0
  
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
      
      /** todo: makeBodyForm neste contexto é específico pois sua estrutura de montagem ainda não está nos padrões da função em utils.js */
      // await _f.make.Form.makeBodyForm(type, tLevel, arrCt) // em construção...
      await makeBodyForm(type, tLevel)
        .then( async modalbody => {
          await _f
            .make.Form
            .showModal(urlDATAEDIT, type, modalTitle, modalbody, 'xl', null, async ()=>{/*if(await _f.make.Form.validateForm());*/ await saveData();})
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
  let $f = $('<div class="form-group"/>');
  
  let $cboTpPROD = null, $cboUnMED = null, $cboTpARRED = null, $cboESPESS = null, $cboCorPROD = null;
  
  // <editor-fold defaultstate="collapsed" desc="... Cbo & List Boxes"> //GEN-BEGIN:Cbo & List Boxes
  // cod_tip_produto
  await _db
    .fetchData(`${HOST_URL}/tipproduto?arrDT=1`)
    .then(async data => { return data.data??data })
    .then(async cboDATA => {
      await _f.make.Form.controls
              .makeSelect('cod_tip_produto', cboDATA, 'cod_tip_produto', 'dsc_tip_produto', -1)
              .then(elSelect => {$cboTpPROD = elSelect})
    })
  $cboTpPROD.addClass('form-control')
            .on('change', async()=>{ await _l.habDes(null, 'btSave') })
  // cod_unidade_produto
  await _db
    .fetchData(`${HOST_URL}/unidmed?arrDT=1`)
    .then(async data => { return data.data??data })
    .then(async cboDATA => {
      await _f.make.Form.controls
              .makeSelect('cod_unidade_produto', cboDATA, 'cod_unidade', 'dsc_unidade', -1)
              .then(elSelect => {$cboUnMED = elSelect})
    })
  $cboUnMED.addClass('form-control')
           .on('change', async()=>{ await _l.habDes(null, 'btSave') })
  // cod_arredondamento_produto
  await _db
    .fetchData(`${HOST_URL}/tiparred?arrDT=1`)
    .then(async data => { return data.data??data })
    .then(async cboDATA => {
      await _f.make.Form.controls
              .makeSelect('cod_arredondamento_produto', cboDATA, 'cod_tip_arredondamento', 'dsc_tip_arredondamento', -1)
              .then(elSelect => {$cboTpARRED = elSelect})
    })
  $cboTpARRED.addClass('form-control')
             .on('change', async()=>{ await _l.habDes(null, 'btSave') })
  // cod_espessura
  await _db
    .fetchData(`${HOST_URL}/espessura?arrDT=1`)
    .then(async data => { return data.data??data })
    .then(async cboDATA => {
      await _f.make.Form.controls
              .makeSelect('cod_espessura', cboDATA, 'cod_espessura', 'dsc_espessura', -1)
              .then(elSelect => {$cboESPESS = elSelect})
    })
  $cboESPESS.addClass('form-control')
            .on('change', async()=>{ await _l.habDes(null, 'btSave') })
  // cod_sub_tip_produto ??? no sistema MDB não existe nenhum lugar onde esta informação é inserida na tabela...
  // cod_cor_produto
  await _db
    .fetchData(`${HOST_URL}/corproduto?arrDT=1`)
    .then(async data => { return data.data??data })
    .then(async cboDATA => {
      await _f.make.Form.controls
              .makeSelect('cod_cor_produto', cboDATA, 'cod_cor_produtos', 'dsc_cor_produtos', -1)
              .then(elSelect => {$cboCorPROD = elSelect})
    })
  $cboCorPROD.addClass('form-control')
             .on('change', async()=>{ await _l.habDes(null, 'btSave') })
  // </editor-fold>//GEN-END:Cbo & List Boxes
  
  await _f.make.Form.makeHeaderFGrp($f);
  // injetar os controles no formulário
  if(type==='pwd'){
    $f
      .append(
        $('<div class="row"/>')
          .append( $('<div class="col-4"/>') )
          .append( $('<div class="col-4"/>')
            .append($('<label for="oldPASS">Senha anterior</label>'))
            .append($(`<input type="password" placeholder="Informe a senha anterior" class="form-control" id="oldPASS" name="oldPASS" autocomplete="off" value="">`))
          )
          .append( $('<div class="col-4"/>') )
      )
      .append( $('<hr/>') )
      .append(
        $('<div class="row"/>')
          .append( $('<div class="col-4"/>') )
          .append( $('<div class="col-4"/>')
            .append($('<label for="newPASS">Nova senha</label>'))
            .append($(`<input type="password" placeholder="Informe a nova senha" class="form-control" id="newPASS" name="newPASS" autocomplete="off" value="">`))
          )
          .append( $('<div class="col-4"/>') )
      )
      .append(
        $('<div class="row"/>')
          .append( $('<div class="col-4"/>') )
          .append( $('<div class="col-4"/>')
            .append($('<label for="newPASS2">Confirme a senha</label>'))
            .append($(`<input type="password" placeholder="Digite novamente" class="form-control" id="newPASS2" name="newPASS2" autocomplete="off" value="">`))
          )
          .append( $('<div class="col-4"/>') )
      )
  }
  else            {
    $f
      .append(
        $('<div class="row"/>')
          .append(
            $('<div class="col-8">')
              .append(
                $('<div class="row"/>')
                  .append(// nom_usu,
                    $('<div class="col-12"/>')
                      .append($('<label for="nom_usu">Nome do Usuário</label>'))
                      .append($(`<input type="text" placeholder="Informe o nome do Usuário" class="form-control" id="nom_usu" name="nom_usu" autocomplete="off" value="">`))
                      .on('change', async()=>{ await _l.habDes(null , 'btSave') })
                  )
              )
              .append(
                $('<div class="row"/>')
                  .append(// msg_usu,
                    $('<div class="col-sm-10"/>')
                      .append($('<label for="msg_usu">Mensagem a ser exibida ao efetuar login</label>'))
                      .append($(`<input type="text" placeholder="Informe a mensagem ao Usuário" class="form-control" id="msg_usu" name="msg_usu" autocomplete="off" value="">`))
                      .on('change', async()=>{ await _l.habDes(null , 'btSave') })
                  )
                  .append(// idt_usrativo,
                    $('<div class="col-sm-1"/>')
                      .append($('<label for="idt_usrativo">Ativo</label>'))
                      .append($(`<input type="checkbox" class="form-control" id="idt_usrativo" name="idt_usrativo" autocomplete="off" checked="">`))
                      .on('change', async()=>{ await _l.habDes(null , 'btSave') })
                  )
              )
              .append(
                $('<div class="row"/>')
                  .append(// email_usu,
                    $('<div class="col-12"/>')
                      .append($('<label for="mail_cliente">e-Mail</label>'))
                      .append($(`<input type="text" placeholder="Informe o e-mail do usuário" class="form-control" id="email_usu" name="email_usu" autocomplete="off" value="">`))
                      .on('change', async()=>{ await _l.habDes(null , 'btSave') })
                  )
              )
          )
          .append(
            $('<div class="col-4"/>')
              .append(
                $('<div class="row"/>')
                  .append(// avatarBTN,
                    $(`<input id="btNewIMG" type="button" value="Enviar Nova imagem" style="width:100%;"/>`)
                      .on('click', async ()=>{ await _l.sendNewImage(false, cfg.fldrUserAvatar,'avatar','avatarImg',true) })
                  )
                  .append(// avatarImg,
                    $(`<input type="hidden" id="avatarImg" name="avatar" style="width: 100%"/>`)
                  )
                  .append(// avatar,
                    $(`<img type="image" id="avatar" src="" alt="" style="height: 164px; border-radius: 82px"/>`)
                  )
                  // .append(// btn ClearIMG,
                  //   $(`<input id="btClearIMG" type="button" value="Remover referência à imagem" style="width:100%;"/>`)
                  //     .on('click', ()=>{ removeImage(); })
                  // )
              )
          )
      );
  }
  
  return $f;
  
}
// </editor-fold>//GEN-END:makeBodyFORM

// <editor-fold defaultstate="collapsed" desc="... saveData"> //GEN-BEGIN:saveData
/**
 * chama a função de salvamento dos dados de acordo com o tipo do formulário
 */
async function saveData(type){
  switch(type){
    case "PWD":
    case "pwd":
      if(!$('#oldPASS').val()){
        _l.toast.addToastBaloonMessage(`fl:${fl}.saveData()`, 'warning',
          `O campo 'Senha anterior' não pode estar vazio.`,
          null, null, false, 300000)
        return false
      }
      if(!$('#newPASS').val()||!$('#newPASS2').val()){
        _l.toast.addToastBaloonMessage(`fl:${fl}.saveData()`, 'warning',
          `O campo 'Nova senha' / 'Confirmação' não pode estar vazio.`,
          null, null, false, 300000)
        return false
      }
      if($('#newPASS').val()!==$('#newPASS2').val()){
        _l.toast.addToastBaloonMessage(`fl:${fl}.saveData()`, 'warning',
          `'Nova senha' / 'Confirmação' são divergentes.`,
          null, null, false, 300000)
        return false
      }
      arrCt={"sen_usu": $('#newPASS').val(), "oldPASS": $('#oldPASS').val(), "id": $('#id').val()}
      break
    default:
  }
  await _f.make.Form.saveData(null)
}
// </editor-fold>//GEN-END:saveData

async function reuseImage(destFileName){
  const swalmix = Swal.mixin({
    customClass: {
      confirmButton: "btn btn-success",
      cancelButton: "btn btn-danger"
    },
    buttonsStyling: false
  });
  swalmix
    .fire({
      title: "Tem certeza?",
      text:'',
      footer: `<div style="display: flex"><a href="#"><h4>Reutilização de imagem</h4></a></div>`,
      imageUrl: `..${destFileName}`,
      imageWidth: 300,
      imageHeight: 300,
      imageAlt: "Custom image",
      //icon: "warning",
      width: 800,
      showCancelButton: true,
      confirmButtonText: "Sim, utilizar esta mesma imagem!",
      cancelButtonText: "Não, cancele!",
      reverseButtons: true
    })
    .then((result) => {
      if (result.isConfirmed)                                {
        
        swalmix.fire({
          title: "Utilizando imagem já presente no servidor!",
          text: "",
          icon: "success",
          footer: `<div style="display: flex"><a href="#"><h4>Se não estiver a contento...</h4><hr>Selecione nova imagem e grave a alteração.</a></div>`
        });
        $('#avatar').attr('src',destFileName);$('#avatarimg').val(destFileName);
      }
      else if (result.dismiss === Swal.DismissReason.cancel) {
        swalmix.fire({
          title: "Cancelado",
          text: "",
          footer: `<div style="display: flex"><a href="#"><h4>Ok. Execute novamente e selecione a imagem adequada</h4></a></div>`,
          icon: "error"
        });
      }
    });
}

async function removeImage(){
  const swalmix = Swal.mixin({
    customClass: {
      confirmButton: "btn btn-success",
      cancelButton: "btn btn-danger"
    },
    buttonsStyling: false
  });
  swalmix
    .fire({
      title: "Tem certeza?",
      text:'',
      footer: `<div style="display: flex"><a href="#"><h4>Você não será capaz de reverter isso!</h4></a></div>`,
      imageUrl: `${$('#img').val()}`,
      imageWidth: 300,
      imageHeight: 300,
      imageAlt: "Custom image",
      //icon: "warning",
      width: 800,
      showCancelButton: true,
      confirmButtonText: "Sim, remova!",
      cancelButtonText: "Não, cancele!",
      reverseButtons: true
    })
    .then((result) => {
      if (result.isConfirmed)                                {
        swalmix.fire({
          title: "Removido!",
          text: "",
          icon: "success",
          footer: `<div style="display: flex"><a href="#"><h4>A referência ao arquivo foi removida.</h4><hr>A imagem continua no mesmo local.</a></div>`
        });
        $('#avatar').attr('src','');
        $('#avatarImg').val('');
      }
      else if (result.dismiss === Swal.DismissReason.cancel) {
        swalmix.fire({
          title: "Cancelado",
          text: "",
          footer: `<div style="display: flex"><a href="#"><h4>Tudo continua como estava!</h4></a></div>`,
          icon: "error"
        });
      }
    });
}

