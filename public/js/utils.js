
let
  __test={
  
    abreForm: async function(){
      
      await _db
        .fetchData(`http://notebookx50:3200/cliente?arrDT=1&ALL_COLS=true&id=4762`)
        .then(async data    => { console.log('data:', data); return data.data??data })
        .then(async cboDATA => {
          // await __test.FormIO.makeFormFORMIO('divModal', 1002, true, cboDATA.data[0])
          await __test.showForm(1002)
        })
      
    },
  
    FormIO  : {
      form : null,
      Schema:{
        schema:{},
        get   : async function( schemaID ){
          fetch(`${HOST_URL}/api/formioSCHEMA_JSON?id=${schemaID}`)
            .then(response => response.json())
            .then(json     => {
              console.error(`fl: ${_f.fl}.__test.FormIO.Schema.get::json:`, json)
              return json.sSCHEMA;
            })
            .catch(err     => {
              console.error(`fl: ${_f.fl}.__test.FormIO.Schema.get::fetch.catch(err):`,err)
            })
        },
      },
    
      formComponents: async function( schema, nvl=1 ){
        let oPRP = {}, schITN, schO = schema.components, divFRM = $(`<div/>`);
        for(const itn in schO){
          if(!schO.hasOwnProperty(itn)) continue;
          schITN = schO[itn];
          switch (schITN.type) {
            case 'columns':
            case 'panel':
            case 'components':
              // console.log(`   ${'#'.repeat(nvl)} COMPONENTS --> ${schITN.type}: ${itn}: `, schITN)
              await this
                .formComponents( schITN, nvl++ )
              nvl--;
              break
            case 'textfield':
              // console.log(`   ${'#'.repeat(nvl)}  TEXTFIELD --> ${schITN.type}: ${itn}: `, schITN)
              break
            default:
            // console.log(`   ${'#'.repeat(nvl)}    ??????? --> ${schITN.type}: ${itn}: `, schITN)
          }
        }
        return divFRM;
      },
    
      makeFormFORMIO: async (idElement, schema, openForm=false, data) =>{
        // if (data) console.log('data para o formulário:', data)
        if(!schema){ alert('Defina a estrutura do formulário¹'); return; }
        fetch(`${HOST_URL}/api/formioSCHEMA_JSON?id=${schema}`)
          .then(response => response.json())
          .then(json =>     {
            return (!json ? {"display":"form","components":[]} : json.sSCHEMA);
          })
          .then((schema) => {
            // console.log('schema de criação do formulário:\n',schema)
            const form = Formio || null
              .createForm(document.getElementById(idElement), schema)
              //.then( (form)=>{ return form })
              .then( async form => {
                // console.log('alteração dos botões. Iniciando...')
                // altero o background do formulário que estava ficando transparente
                //$('.formio-form').addClass('bg-primary')
                $('.formio-form').attr('style',`background:${grColors[nmColors[4]]}`)
                // seleciono o(s) botão/ões do form            btn btn-primary btn-md
                var btn, nod, new_btn, old_btn = document.querySelectorAll('.btn.btn-primary.btn-md');
                // clono o primeiro
                if( old_btn ){
                
                  nod = old_btn[0].parentNode;
                  new_btn = old_btn[0].cloneNode(true); old_btn[0].remove();
                
                  new_btn.disabled=false
                  new_btn.id='btnCancel';
                  new_btn.textContent='X - CANCELAR - X';
                  new_btn.addEventListener('click', function(){_f.modalClose(idElement)})
                  nod.append(new_btn)
                
                  old_btn = document.querySelectorAll('#btnCancel');
                  new_btn = old_btn[0].cloneNode(true);
                  new_btn.disabled=true
                  new_btn.id='btnSubmit';
                  new_btn.textContent='X - SUBMIT - X';
                  new_btn.addEventListener('click', function(){alert('substituir função do submit...')})
                  nod.append('  |  ')
                  nod.append(new_btn)
                
                }
                // console.log('alteração dos botões. Finalizado...')
                return form;
              } )
              .then( form=>{
                if(data){
                  Object
                    .keys(data)
                    .forEach( (key,idx) => {
                      console.log(`key: ${key}, idx: ${idx}`, data[key])
                      //$(`[id$='${key}']`).val(data[key])
                    })
                }
                return form;
              } )
            return form;
          })
      },
  
      showForm      : async function( schemaID ){
        await
          __test
            .FormIO.Schema
            .get(schemaID)
            .then(
              SCHEMA => {
                __test.FormIO.form = new Formio(SCHEMA);
                __test
                  .FormIO.form.loadForm()
                  .then(function(form){
                    // // Log the form schema.
                    // console.log(form);
                    form
                      .saveSubmission({
                        data: {
                          firstName: 'Joe',
                          lastName: 'Smith',
                          email: 'joe@example.com'
                        }
                      }).then(function(submission){
                      // Log the full submission object.
                      console.log(submission);
                    });
                  });
              })
            .catch(err => {
              console.error(`fl: ${_f.fl}.__test.FormIO.showForm::fetch.catch(err):`, err)
            })
      },
    
    },
  
  },
  
  _db = {
  
    fetchData: async function(url) {
      // console.log(`fl: ${_f.fl}.fetchData url1: ${url}`)
      try {
        const [json1] = await Promise.all([fetch(url)]);
  
        if (!json1.ok) {
          return json1
          // throw new Error(`Erro HTTP! Status: ${json1.status} ==> ${url}`)
        }
      
        const [dat1] = await Promise.all([json1.json()]);
      
        return dat1;
      }
      catch (error) {
        return {error}
        // console.error('Houve um problema com a operação de busca:', error);
        // throw error;
      }
    },
    
  },
  
  _f  = {
  
    fl        : 'mod:utils',
    
    make      : {
      
      DtTable : {
  
        _struct_get : async function(tDef){
          if (!(tDef.columns??null)){
            await Object
              .keys(tDef).forEach(key => { _f.make.DtTable._struct_get(tDef[key]) })
          }
          // console.log(`tDef.id: ${tDef.id}, title: ${tDef.title}`)
          let oCols = tDef.columns[0], i = - 1, k = 0;
          tDef.struct = {}
          tDef.struct.tblHdr = []
          tDef.struct.arrCtl = []
          tDef.struct.arrReq = {}
          /** monta o array de colunas da tabela solicitada */
          // <editor-fold defaultstate="collapsed" desc="... monta Colunas do dataTable"> //GEN-BEGIN:monta Colunas do dataTable
          for (const k0 in oCols) {
            if(!oCols.hasOwnProperty(k0)) continue;
            if((k0 === 'event')) continue;
            // console.log(`json(oCols[k]):`, JSON.stringify(oCols[k0]))
            if( oCols[k0].src??false ){
              if(oCols[k0].dtTblCol ?? false) tDef.struct.tblHdr.push(Object.assign({a: 0}, oCols[k0].src))
            }
            else                      {
              for (const k1 in oCols[k0]) {
                if(!oCols[k0].hasOwnProperty(k1)) continue;
                if((k1 === 'event')) continue;
                // console.log(`json(oCols[${k0}][${k1}]):`, JSON.stringify(oCols[k0][k1]))
                if(oCols[k0][k1].dtTblCol ?? false) tDef.struct.tblHdr.push(Object.assign({a: 0.1, row: k0}, oCols[k0][k1].src))
              }
            }
          }
          // console.log(`json(tDef.tblHdr):`, JSON.stringify(tDef.struct.tblHdr))
          // </editor-fold>//GEN-END:monta Colunas do dataTable
    
          /** monta o array de colunas p/ criação do form de edição */
          // <editor-fold defaultstate="collapsed" desc="... monta Controles do formulário de edição"> //GEN-BEGIN:monta Controles do formulário de edição
          for(const k0 in oCols){
            if(!oCols.hasOwnProperty(k0)) continue;
            if((k0 === 'event'))                         {console.log(`continue para event,          oCols[${k0}]:`, oCols[k0]); continue}
            if(i !== oCols[k0].formCtl?.row??1) { i = oCols[k0].formCtl?.row??1; k=0; } else k++;
            if( oCols[k0].src??false ){
              // console.log(`\n===> json(oCols[${k0}]):`, JSON.stringify(oCols[k0]))
              tDef.struct.arrCtl.push(Object.assign({a:1, row: (oCols[k0].formCtl?.row??1) * 10000 + k}, oCols[k0]));
            }
            else {
              // console.log(`\n---> json(oCols[${k0}]):`, JSON.stringify(oCols[k0]))
              for (const k1 in oCols[k0]) {
                if(!oCols[k0].hasOwnProperty(k1)) continue;
                if((oCols[k0]?.type ?? '' === 'BtnDETAIL'))  {console.log(`continue para BtnDETAIL,      oCols[${k0}]:`, oCols[k0]); continue}
                if((oCols[k0]?.type ?? '' === 'BtnACTIONS')) {console.log(`continue para BtnACTIONS,     oCols[${k0}]`,  oCols[k0]); continue}
                //if(!(oCols[k0]?.formCtl ?? null))            {console.log(`continue para formCtl = NULL, oCols[${k0}]`,  oCols[k0]); continue}
                if((k1 === 'event')) continue;
                if((oCols[k0][k1].type??'' === 'BtnACTIONS')) continue;
                // console.log(`json(oCols[${k0}][${k1}]):`, JSON.stringify(oCols[k0][k1]))
                if(oCols[k0][k1].src??false)
                  tDef.struct.arrCtl.push(Object.assign({a:1.1, row: (oCols[k0][k1].formCtl?.row??1) * 10000 + k}, oCols[k0][k1]))
              }
            }
            // console.log(`json(oCols[${k0}]) <===`)
          }
          // console.log(`json(tDef.arrCtl):`, JSON.stringify(tDef.struct.arrCtl))
          // </editor-fold>//GEN-END:monta Controles do formulário de edição
    
          /** monta o array de colunas exigidas p/ validação da edição */
          // <editor-fold defaultstate="collapsed" desc="... monta Colunas exigidas para validação"> //GEN-BEGIN:monta Colunas exigidas para validação
          for ( const k0 in oCols ){
            if(!oCols.hasOwnProperty(k0)) continue;
            if(k0==='event') continue;
            if( oCols[k0].src??false ){
              if( (oCols[k0].req??false) ){
                tDef.struct.arrReq[oCols[k0].src.data] = { req: oCols[k0].req, dsc: oCols[k0].src.title ?? 'NoTitle' };
              }
            }
            else{
              for (const k1 in oCols[k0]) {
                if(!oCols[k0].hasOwnProperty(k1)) continue;
                if((k1 === 'event')) continue;
                if((oCols[k0]?.type ?? '' === 'BtnDETAIL'))  {console.log(`continue para BtnDETAIL,      oCols[${k0}]:`, oCols[k0]); continue}
                if((oCols[k0]?.type ?? '' === 'BtnACTIONS')) {console.log(`continue para BtnACTIONS,     oCols[${k0}]`,  oCols[k0]); continue}
                if(oCols[k0][k1].src??false){
                  if( (oCols[k0][k1].req??false) )
                    tDef.struct.arrReq[oCols[k0][k1].src.data] = {req: oCols[k0][k1].req, dsc: oCols[k0][k1].src.title ?? 'NoTitle'};
                }
              }
            }
          }
          // console.log(`tDef.arrReq:`, tDef.struct.arrReq )
          // </editor-fold>//GEN-END:monta Colunas exigidas para validação
        },
  
        showChildDtTable: async function(e){
          
          let _oEvt = await _l.parseEvent( e, 'SHOWCHILDDTTABLE' );
          console.log(`SHOWCHILDDTTABLE _oEvt: `, _oEvt)
          
          switch( _oEvt.srcTbType ){
            case "child_TAB":
              console.log(`${_oEvt.srcTbType} solicitando a exibição com base no objeto: `, _oEvt.trgDef??'trgDef : NoDEF')
              break;
            case "childDtTB":
              console.log(`${_oEvt.srcTbType} solicitando a exibição com base no objeto: `, _oEvt.trgDef??'trgDef : NoDEF')
              break;
            case "child_TBL":
              console.log(`${_oEvt.srcTbType} solicitando a exibição com base no objeto: `, _oEvt.trgDef??'trgDef : NoDEF')
              break;
            case "childINFO":
              console.log(`${_oEvt.srcTbType} solicitando a exibição com base no objeto: `, _oEvt.trgDef??'trgDef : NoDEF')
              break;
            case "tMaster"  :
              console.log(`${_oEvt.srcTbType} solicitando a exibição com base no objeto: `, _oEvt.trgDef??'trgDef : NoDEF')
              break;
            case "childNONE":
              break;
            default:
              _l.swall.addSwallMessage(
                `Definição inconsistente.<hr>
              <div style="background:red">
                <hr>
                fl: ${_f.fl}::OPENDETAIL Inconsistência na configuração de childObj em arrPar.srcTbType: ${_oEvt.srcTbType??'OOPPSS!!!!!!'}.\n\nInforme ao desenvolvedor!!!
                <hr>
              </div>`,
                'error',
                null,
                null,
                900,
                'center'
              );
          }
          
          // console.log(`showChildTable STOP arrPar:`, _oEvt)
        },
        
        /** abre uma childDataTable com a tabela de dados */
        openDetail: async function(tr, e){
          // console.log(`call OPENDETAIL time[${new Date().getTime()}]`)
          // await this.showChildDtTable( e )
          
          let oIDX, rID = tr.attr('id');
          // console.log(`rID: ${rID}`);
          oIDX = rID.split('_')[0];
          if (oIDX.substr(0,3)==='row') oIDX = '0';
          
          let tbLV = parseInt(oIDX.indexOf('-')>-1?oIDX.split('-')[0].replace('tLvl',''):0)
      
          if ( _tblSt[tbLV].tbType.indexOf('childNONE')>-1 ) return;
  
          let rowData, chLV, rtVal=null, idREG=null, childUrl=null,
            objDef = {},
            tdi    = tr.find("i.fa"),
            row    = _tbDfs[oIDX].row(tr),
            flxNv0 = (( _tblSt[tbLV].idx_tbLst??0 )>tbLV);
          
          /** chLV indica o índice do objeto base para a abertura do detail... */
          rowData = row.data();
          chLV = flxNv0 ? _tblSt[tbLV].idx_tbLst : 0; // ... isso porque pode ser um idx de nível 0...
          // trabalhando para deixar os filhos dentro de childObj
          // se tem um idx de nível 0, será ele, senão será o conteúdo de childObj
          // console.log(`fl: ${_f.fl} rID: ${rID}, oIDX: ${oIDX},\nflxNv0: ${flxNv0}, tbLV: ${tbLV}, chLV: ${chLV},\nrowData:`, rowData)
          
          //** todo: objDef depende do tipo a ser construído...
          if ( flxNv0  )         {
            objDef = _tblSt[chLV]??null;
          }
          else                   {
            if ('child_TAB' === ( _tblSt[tbLV].tbType??'' )){
              objDef = _tblSt[tbLV]
            }
            else {
              if (chLV === 0)    {
                objDef = (( _tblSt[tbLV]?.childObj??null) ? (_tblSt[tbLV]?.childObj[chLV] ?? null) : null);
              }
              else if(chLV > 0)  {
                objDef = _tblSt[chLV] ?? null;
              }
              else{
                objDef = _tblSt[tbLV] ?? null;
              }
            }
          }
          // console.log(`flxNv0: ${flxNv0}, chLV: ${chLV}, _tblSt[${tbLV}].tbType: ${_tblSt[tbLV].tbType}\nobjDef:`, objDef)
          
          if (!(objDef??null))   {
            
            _l.swall.addSwallMessage(
              `Definição inconsistente.<hr>
              <div style="background:red">
                <hr>
                fl: ${_f.fl}::OPENDETAIL Inconsistência na configuração de childObj no nível: ${chLV}, em: ${_tblSt[tbLV].title}.\n\nInforme ao desenvolvedor!!!
                <hr>
              </div>`,
              'error',
              null,
              null,
              900,
              'center'
            );
            rtVal = ''
            
          }
          else                   {
  
            await _f.make.DtTable._struct_get(objDef)
  
            if (row.child.isShown()) {
    
              // This row is already open - close it
              row.child.hide();
              tr.removeClass('shown').removeClass('childINFO').removeClass('child_TAB').removeClass('childDtTB')
                .attr('_info_',null)
              tdi.first().removeClass('fa-minus-square').addClass('fa-plus-square');
              // Destroy the Child Datatable
              $('#' + rowData[objDef.dataKey[0]]).DataTable().destroy();
              console.log(`deletar a posição "tLvl${chLV}-${idREG}"`)
              if(_tbDfs[`tLvl${chLV}-${idREG}`]) delete _tbDfs[`tLvl${chLV}-${idREG}`];
    
            }
            else                     {
  
              // console.log(`fl: ${_f.fl}.fnDtTbl.OPENDETAIL;.......... objDef:`, objDef.tbType)
              tr.addClass(objDef.tbType)
              switch(objDef.tbType){
                // <editor-fold defaultstate="collapsed" desc="... childINFO/_TBL"> //GEN-BEGIN:childINFO/_TBL
                case 'childINFO':
                case 'child_TBL':
                  idREG = rowData[(objDef?.parentKey[1]??null)??_tblSt[tbLV].dataKey[0]]??-1;
                  // console.log(`fl: ${_f.fl}.fnDtTbl.OPENDETAIL;..........child_XYZ: ${objDef.tbType}, tbLV:${tbLV}, qCHILDs: ${Object.keys(objDef).length}, idREG: ${idREG}`)
                  await
                    _f.make.Table
                      .getINFO_Tbl(chLV, idREG, objDef )
                      .then( async obj => {
                        rtVal = (parseInt(obj.attr('_info_')??0));
                        tr.attr('_info_', rtVal)
                        row.child(obj).show();
                        if (objDef.event??null){
  
                          await _f.make.Tags.setTagEvents(obj, objDef.event)
                          // <editor-fold defaultstate="collapsed" desc="... REMOVER..."> //GEN-BEGIN:REMOVER...
                          // console.log(`getINFO_Tbl typeof obj:`, typeof obj)
                          // for(const evt in objDef.event){
                          //   if(!(objDef.event.hasOwnProperty(evt))) continue;
                          //   $(`#${obj.attr('id')}`).on(evt, objDef.event[evt]);
                          // }
                          // </editor-fold>//GEN-END:REMOVER...
                        
                        }
                      })
                  break;
                // </editor-fold>//GEN-END:childINFO/_TBL,
                // <editor-fold defaultstate="collapsed" desc="... childDtTB"> //GEN-BEGIN:childDtTB
                case 'childDtTB':
                  console.log(`fl: ${_f.fl}.DtTable.OPENDETAIL;..........tbType: ${objDef.tbType}, tbLV:${tbLV}, idREG: ${idREG}`)
                  // todo: a coluna chave da linha atual deve ser a FK da linha filha, caso contrário não funciona
                  idREG    = rowData[(objDef?.parentKey[1]??null)??_tblSt[tbLV].dataKey[0]]??-1;
                  childUrl = `${objDef.data_url.split('?')[0]}?arrDT=1&pID=${idREG}&ALL_COLS=true`;
                  console.log(`fl: ${_f.fl}.DtTable.OPENDETAIL;..........childDtTB cLVL: ${chLV}, _tblSt[${tbLV}].dataKey[0]: ${objDef.dataKey[0]} childUrl: ${childUrl}`)
        
                  rtVal = await this
                    .makeDtTableNoCARD(objDef, null, chLV, idREG, childUrl, row)
                    .then( ()=>{ return '' })
                  break;
                // </editor-fold>//GEN-END:childDtTB
                // <editor-fold defaultstate="collapsed" desc="... child_TAB"> //GEN-BEGIN:child_TAB
                case 'child_TAB':
                  idREG = rowData[_tblSt[tbLV].dataKey[0]]??-1;
                  console.log(`fl: ${_f.fl}.DtTable.OPENDETAIL;..........child_TAB: ${objDef.tbType}, tbLV:${tbLV}, qCHILDs: ${Object.keys(objDef).length}, idREG: ${idREG}`)
                  await
                    _f.make.Tags
                      .makeTagTABsCard(tbLV, idREG)
                      .then( obj => {
                        rtVal = (parseInt(obj.attr('_info_')??0));
                        tr.attr('_info_', rtVal)
                        row.child(obj).show();
                        return true
                      } )
                  break;
                // </editor-fold>//GEN-END:child_TAB
                default:
                  //title, msgType, body, image, icon, autohide, delay, fncClick, fncCloseClick
                  _l.toast.addToastBaloonMessage(
                    `Definição inconsistente.<hr>
                      <div style="background:yellow">
                        <hr>
                        fl: ${_f.fl}::OPENDETAIL Inconsistência na configuração da rowDetail em ${_tblSt[tbLV].title}.
                        <hr>
                      </div>`,
                    'error'
                  )
              }
    
              if (row.child.isShown()){
                tr.addClass('shown');
                tdi.first().removeClass('fa-plus-square').addClass('fa-minus-square');
              }
    
            }
            
          }
      
          return rtVal;
        },
  
        makeDtTableNoCARD: async function(objDef, tID=null, tLVL, idREG=null, tLvlUrl=null, row=null){
          if (!tID) tID = `${tLVL}-${idREG}` // `${objDef.id}-${idREG}` // colocando objDef.id como identificador do dataTable e _tbDfs[objDef.id]
          if (!tLvlUrl) tLvlUrl = objDef.data_url
          // console.log(`MAKEDTTABLENOCARD..., tID: `, tID)
          // <editor-fold defaultstate="collapsed" desc="... DataTable SEM divCARDs"> //GEN-BEGIN:DataTable SEM divCARDs
          await _f
            .make.Tags
            .makeTagTABLE(objDef.columns, tID, idREG)
            .then( async tblTAG => {
              if(row){row.child(tblTAG).show();}
              tID = `tLvl${tID}`;
              console.log(`Chamando MAKEDtTbl em makeDtTableNoCARD.makeTagTABLE tID: ${tID}, mudar para objDef.id: ${objDef.id}`)
              await this
                .makeDtTbl(objDef, tID, tLVL, idREG, tLvlUrl)
                .then(async oTBL => {
                  console.log(`Adicionar _tbDfs[${tID}]...`)
                  _tbDfs[tID] = oTBL;
                  return true;
                })
              return tblTAG
            });
          // </editor-fold>//GEN-END:DataTable SEM divCARDs
        },
    
        /** constrói a tabela de dados */
        makeDtTbl: async function(objDef, dtTblID, tLVL, idREG, childUrl=null){
      
          let sAJAX = childUrl ?? (objDef.data_url + ((tLVL === 0) ? '' : '&pID=' + idREG));
          
          console.log(`fl: ${fl}.makeDtTbl, objDef.id: ${objDef.id}, dtTblID: ${dtTblID}, tLVL: ${tLVL}, idREG: ${idREG}, childUrl: ${childUrl}`)
          // console.log(`fl: ${fl}.makeDtTbl, sAJAX: ${sAJAX}`)
      
          await _f.make.DtTable._struct_get(objDef)
      
          // Configuração base
          let
            $tbl = $(`#${dtTblID}`),
            dtOptions = {
              ajax        : sAJAX,
              language    : objLang,
              pageLength  : 8,
              lengthMenu  : lengthMenu,
              lengthChange: true,
              paging      : true,
              select      : "single",
              createdRow  : async (row, data, index) => {
                row.id = `${tLVL?dtTblID:'row'}_${data[objDef.dataKey[0]]}`;
                if ( (objDef.event ?? null) ){
                  await _f.make.Tags.setTagEvents(row, objDef.event)
                }
              },
              createdCell: async (td, cellData, rowData, row, col) => {
                // if (cellData === 'Planned') {
                //   var rowIndex = row+1;
                //   $($(`#${dtTblID} tbody tr:nth-child(${rowIndex})`)).addClass('greenStriped');
                // }
                
                
                // if ( (objDef.arrFNC ?? null) ){
                //   console.log(`adicionando evento na coluna ${col}`)
                //   await _f.make.Tags.setTagEvents(td, objDef.arrFNC)
                // }
              },
              responsive  : true,
              // autoWidth: true está provocando um erro: "m[v] is undefined" na criação da tabela
              // logo... deixa com false, pelo menos até identificar isso.
              autoWidth   : false,
              // autoWidth: true,
              columns     : objDef.struct.tblHdr,
            };
      
          if (objDef.dtOptions?.footerCallback??null){
            if ($tbl.find('tfoot').length === 0) {
              // Adicionamos um estilo inline para destaque, mas você pode usar uma classe CSS
              let cells = '<th/>'.repeat(objDef.struct.tblHdr.length);
              $tbl.append(`<tfoot style="background-color: #2c8585; font-weight: bold; border-top: 2px solid #ff0000;white-space: nowrap;"><tr>${cells}</tr></tfoot>`);
            }
            dtOptions.footerCallback = objDef.dtOptions.footerCallback;
          }
  
          if((typeof objDef.dtOptions?.buttons??'undefined')!=='undefined'){
            // console.log(`objDef.dtOptions.buttons:`, objDef.dtOptions.buttons)
  
            let colVisCols = [], colExport = ':visible';
            Object.keys(objDef.columns[0])
              .forEach((key, index) => {
                let colDef = objDef.columns[0][key];
                // Se req for false ou não existir, o usuário pode ocultar/exibir
                if ((key!=='Z')&&(colDef.dtTblCol??false)&&(colDef.req===false)) {
                  colVisCols.push(index);
                  colExport += `:not(:eq(${index}))`;
                }
              });
            
            let oBtns = objDef.dtOptions.buttons??null;
            if (oBtns){
              dtOptions.dom    = '<"dt-buttons"Bf><"clear">lirtp';
              // Define o layout para os botões aparecerem (no DataTables v2+)
              dtOptions.layout = {topStart: 'buttons'};
              // Se estiver usando uma versão anterior ao DataTables 2.0, substitua dtOptions.layout por dtOptions.dom = 'Bfrtip';.
              // dtOptions.dom = 'Bfrtip';
          
              dtOptions.buttons = [];
              if (oBtns.colvis && colVisCols.length){
                // console.log(`colVisCols: ${colVisCols}`)
                dtOptions.buttons.push({
                  extend    : 'colvis',
                  text      : '<i class="fa fa-columns"/> Exibir/Ocultar Colunas',
                  titleAttr : 'Exibir/Ocultar colunas',
                  className : 'colvis-button', // Define quais colunas aparecem no seletor (ex: pula a 0 e a 1)
                  // [2, 3, 4, 5] // ìndice fixo de colunas,
                  // ':gt(N)',    // Mostra somente cols com indice > N
                  columns   : colVisCols,
                  /*columnText: function(dt, idx, title){
                   return (idx + 1) + ': ' + title; // Opcional: numera as colunas no menu
                   }*/
                })
              }
          
              if (oBtns.csv){
                dtOptions.buttons.push({
                  extend:'csvHtml5',
                  titleAttr:'Gerar Csv da Relação de Fornecedores',
                  text:'<i class="fas fa-file-csv"/> Exportar CSV',
                  footer:true,
                  className:'btn btn-info'
                })
              }
          
              if (oBtns.excel){
                dtOptions.buttons.push({
                  extend       : 'excelHtml5',
                  titleAttr    : 'Exportar Xls da Relação de Fornecedores',
                  text         : '<i class="fas fa-file-excel"/> Exportar Excel',
                  footer       : true, // Garante que a linha "Total: R$ ..." vá para o Excel
                  className    : 'btn btn-success',
                  exportOptions: {
                    columns: colExport
                  },
                  customize    : function(xlsx){
                    const source = xlsx.xl['workbook.xml'].getElementsByTagName('sheet')[0];
                    // todo: Ver a possibilidade de gerar um nome para a aba
                    source.setAttribute('name','New Name');
                  },
                })
              }
          
              if (oBtns.pdf){
                dtOptions.buttons.push({
                  extend       : 'pdfHtml5',
                  titleAttr    : 'Gerar PDF da Relação de Fornecedores',
                  text         : '<i class="fas fa-file-pdf"/> Exportar PDF',
                  footer       : true, // Garante que a linha "Total: R$ ..." vá para o PDF
                  className    : 'btn btn-danger',
                  exportOptions: {
                    columns: colExport
                  },
                  customize    : function(doc){
                    // Alinha o texto do rodapé à direita no PDF
                    if(doc.content[1].table.footer){
                      doc.styles.tableFooter = {
                        alignment: 'right',
                        bold: true,
                        fillColor: '#f1f3f5'
                      };
                    }
                  }
                })
              }
          
              if (oBtns.print){
                dtOptions.buttons.push({
                  extend   : 'print',
                  titleAttr: 'Imprimir a Relação de Fornecedores',
                  text     : '<i class="fas fa-print"/> Imprimir',
                  footer   : true,
                  className: 'btn btn-info',
                  exportOptions: {
                    columns: colExport
                  },
                })
              }
          
            }
          }
  
          // <editor-fold defaultstate="collapsed" desc="... DataTablesEVENTS"> //GEN-BEGIN:DataTablesEVENTS
          /** DataTable EVENTS
           AutoFill
           autoFill             - Uma ação de preenchimento automático foi concluída
           preAutoFill          - Uma ação de preenchimento automático está prestes a ser aplicada à tabela
   
           Buttons
           buttons-action       - O método de ação de um botão foi acionado
           buttons-processing   - O estado de processamento de um botão mudou
   
           ColReorder
           column-reorder       - As colunas foram reordenadas pelo usuário final ou pela API
           columns-reordered    - A reordenação das colunas foi concluída e a tabela atualizada
   
           DataTables
           childRow             - Uma linha secundária foi adicionada ou removida da tabela
           column-sizing        - Evento de dimensionamento de coluna - disparado quando as larguras das colunas são recalculadas.
           column-visibility    - Evento de visibilidade de coluna – disparado quando a visibilidade de uma coluna muda.
           destroy              - Evento de destruição de tabela - disparado quando uma tabela é destruída.
           draw                 - Evento de empate - disparado quando a mesa completa um empate.
           dt-error             - Evento de erro - Ocorreu um erro durante o processamento de dados do DataTables.
           info                 - A exibição de informações da tabela foi atualizada.
           init                 - Evento de inicialização completa - disparado quando DataTables foi totalmente inicializado e os dados carregados.
           length               - Evento de alteração do comprimento da página - disparado quando o comprimento da página é alterado.
           options              - Inicialização de um DataTable - opções passadas.
           order                - evento order - disparado quando os dados contidos na tabela são ordenados.
           page                 - Evento de mudança de página - disparado quando a paginação da tabela é atualizada.
           preDraw              - Evento pré-sorteio - acionado quando a mesa está prestes a ser redesenhada.
           preInit              - Evento de inicialização iniciada - acionado imediatamente antes do carregamento dos dados.
           preXhr               - Evento Ajax - disparado antes de uma solicitação Ajax ser feita
           processing           - Evento de processamento - disparado quando DataTables está processando dados
           requestChild         - DataTables deseja exibir uma linha filha
           search               - Evento de pesquisa - disparado quando a tabela é filtrada.
           stateLoaded          - Evento carregado de estado - disparado assim que o estado for carregado e aplicado.
           stateLoadParams      - Evento de carregamento de estado - disparado ao carregar o estado do armazenamento.
           stateSaveParams      - Evento de salvamento de estado - disparado ao salvar informações de estado da tabela.
           xhr                  - Evento Ajax – disparado quando uma solicitação Ajax é concluída
   
           FixedHeader
           fixedheader-mode     - O modo de exibição do rodapé do cabeçalho fixo mudou
   
           KeyTable
           key                  - Um evento chave foi detectado na tabela e não é tratado pelo KeyTable
           key-blur             - KeyTable desfocou o foco de uma célula
           key-focus            - KeyTable concentrou uma célula
           key-prefocus         -
           key-refocus          - KeyTable reorientou uma célula
           key-return-submit    - A tecla Return foi usada para enviar uma edição in-line do Editor
   
           Responsive
           responsive-display   - The details for a row have been displayed, updated or hidden
           responsive-resize    - The columns displayed by Responsive has changed due to a resize
   
           RowGroup
           rowgroup-datasrc     - A propriedade de agrupamento de dados foi alterada
   
           RowReorder
           pre-row-reorder      - Uma ação de reordenação de linha foi iniciada pelo usuário final.
           row-reorder          - As linhas foram reordenadas pelo usuário final
           row-reorder-canceled - Reordenamento cancelado pelo usuário final
           row-reorder-changed  - Linha movida para uma nova posição pelo usuário final
           row-reordered        - Depois que as linhas forem reordenadas pelo usuário final
   
           SearchBuilder
           dtsb-inserted        - Um elemento da função init foi inserido no dom
   
           Select
           deselect             - Itens (linhas, colunas ou células) foram desmarcados
           select               - Itens (linhas, colunas ou células) foram selecionados
           select-blur          - Antes de desfocar a seleção de itens no DataTable (cancelável)
           selectItems          - Selecione o tipo de item, evento de alteração.
           selectStyle          - Selecione o evento de mudança de estilo.
           user-select          - Uma ação do usuário fará com que os itens sejam selecionados na tabela
   
           StateRestore
           stateRestore-change  - Acionado quando um estado dentro do StateRestore foi adicionado, removido ou alterado
   
           with this:
           $('#myTable').on( 'draw.dt', function () {
                // actions here
            } );
           */
            // </editor-fold>//GEN-END:DataTablesEVENTS
          let tmpDtTbl = new DataTable(`#${dtTblID}`, dtOptions)
            .on("user-select", async (e, dt, type, cell, originalEvent) => {
              if ( cell.index().column === 0 ){
                // console.log(`originalEvent:`, originalEvent)
                if( originalEvent.currentTarget.classList.contains('tbTypes-control') ){
                  let tr = $(cell.node()).closest('tr');
                  // console.log(`call OPENDETAIL .on("user-select",...) DataTable detail time:[${new Date().getTime()}]`)
                  await _f
                    .make.DtTable
                    .openDetail(tr, originalEvent)
                    .then(rtVal => {
                      $(cell.node()).attr(`style: background-color: ${fbgCOR[rtVal]}`)
                    })
                }
              }
            });
  
          if ($($tbl)[0].firstElementChild.lastElementChild.lastElementChild){
            ($($tbl)[0].firstElementChild.lastElementChild.lastElementChild).innerHTML =
              `<button id="btnNew" class="btn btn-sm btn-secondary" onclick="showDATA('new', -1, 0)">Novo</button>`
          }
          else if($($tbl)[0].firstElementChild.lastElementChild){
            ($($tbl)[0].firstElementChild.lastElementChild).innerHTML =
              `<button id="btnNew" class="btn btn-sm btn-secondary" onclick="showDATA('new', -1, 0)">Novo</button>`;
          }
          else {
            console.log('$tbl:', $tbl)
          }
          
          //_tbDfs[dtTblID] = tmpDtTbl
          return tmpDtTbl
        },
  
        // <editor-fold defaultstate="collapsed" desc="... DataTable COM divCARDs"> //GEN-BEGIN:DataTable COM divCARDs
        makeDtTableWithCARD: async function(objDef, chLV, idREG, childUrl, row=null){
          // console.log(`makeDtTableWithCARD...`)
          await _f
            .make.Tags
            .makeTagCARD( objDef, chLV, idREG, 'green' )
            .then(async objCARD => {
              if(row) row.child(objCARD).show();
              return [objCARD,`tLvl${chLV}-${idREG}`];
            })
            .then(async(objCARD, tID) => {
              console.log(`Chamando MAKEDtTbl em makeDtTableWithCARD.makeTagCARD tID: ${tID}, mudar para objDef.id: ${objDef.id}`)
              await this
                .makeDtTbl( objDef, tID, chLV, idREG, childUrl )
                .then(oTBL => { _tbDfs[tID] = oTBL })
              // console.log(`fl: ${_f.fl}.DtTable.MakeDtTbl; typeof _fnc: ${typeof _fnc}`)
              if ( typeof _fnc !== 'undefined' ){
                // console.log(`fl: ${_f.fl}.DtTable.MakeDtTbl; typeof _fnc.makeFilter: ${typeof _fnc.makeFilter}`)
                if((typeof _fnc.makeFilter === 'function')) await _fnc.makeFilter(tID)
              }
              return objCARD
            })
        },
        // </editor-fold>//GEN-END:DataTable COM divCARDs
    
      },
  
      Form    : {
        controls : {
          
          makeSelect: async function(elID,elData,colID,colDSC,selectedId,className,arrFNC=null,disabled=false){
            if (typeof elData === 'string') {
              elData = await _db.fetchData(elData).then(dt=>{return dt.data??dt});
              // console.log(elData.length)
            }
            var $tag = $('<select />', {id: elID, name: elID})
            var $default = $('<option />', { value:"-1", text: '--> Selecione <--' })
        
            if ((selectedId??-1)===-1) { $tag.append($default.attr('selected','selected')) }
        
            for (let k0 in elData)       {
              if (!elData.hasOwnProperty(k0)) continue;
              if (k0==='success') continue;
              let opt = $('<option/>', {value:+(elData[k0][colID]), text:elData[k0][colDSC]});
              if ((parseInt(k0)===0) || (parseInt(k0)===(elData.length-1)))
                // console.log(`k0:${k0}, colID:${colID}, colDSC:${colDSC}, elData[${k0}]`, elData[k0])
                if ((selectedId??-1)===(elData[k0][colID]??-2)) opt.attr('selected', 'selected')
              $tag.append( opt )
            }
        
            if (className)             { $tag.addClass(className) }
        
            if (arrFNC)                {
              for (const k in arrFNC) {
                if (!arrFNC.hasOwnProperty(k)) continue;
                $tag.on(k, arrFNC[k])
              }
            }
        
            if (disabled)              { $tag.attr('disabled','') }
        
            return $tag
          },
      
          makeLabel: async function(ctlID,textLabel, arrFNC={}){
            let ctl = $(`<label/>`,{for:ctlID, text:textLabel})//.innerHTML=textLabel
            if (arrFNC){
              for (const k in arrFNC) { if (arrFNC.hasOwnProperty(k)){ ctl.on(k, arrFNC[k]) } }
            }
            return ctl
          },
      
          makeInputText: async function(ctlID,ctlName,strplaceHolder,className,arrFNC={},disabled=false){
            let ctl = $(`<input/>`,{type:"text", placeholder:strplaceHolder??'', class:className??'', id:ctlID, name:ctlName, value:''})
            ctl.autocomplete = 'off';
            if (disabled) { ctl.attr('disabled','') }
            if (arrFNC){
              for (const k in arrFNC) { if (arrFNC.hasOwnProperty(k)){ ctl.on(k, arrFNC[k]) } }
            }
            return ctl
          },
      
          makeInputHidden: async function(ctlID,ctlName){
            return $(`<input/>`,{type:"hidden", id:ctlID, name:ctlName, value:''})
          },
         
          makeInputRadioChkBox: async function(ctlID,ctlName){
            return $('<input/>', {type:'checkbox', id:ctlID, name:ctlID});//$(`<input/>`,{type:"hidden", id:ctlID, name:ctlName, value:''})
          },
      
        },
        
        /**
         * valida os dados no formulário conforme definições em _tblSt[NNN]
         * @returns {boolean}
         */
        validateForm: async function(){
          let
            status = true,
            tLvl = parseInt($('#tLevel').val()),
            arrCt=[], tmpAr={}, f = $(`#divModalForm`)[0];
          // console.log("divModalForm:", f?.id??'!!!.UNDEF.!!!');
          if (!f) return true;
          ($(f)
            .serializeArray())
            .forEach(ctl => {
              if('.tLevel.type'.indexOf(`.${ctl.name}.`) < 0)
                arrCt = Object.assign(arrCt, {[ctl.name]: ctl.value})
            })
          // console.log("Dados arrCt:", arrCt);
      
          tmpAr = _tblSt[tLvl].struct.arrReq??{};
          // console.log("Dados tmpAr:", tmpAr);
          if (arrCt.length > 1){
            for(const ctl in arrCt){
              if( !arrCt.hasOwnProperty(ctl)) continue;
              
              if(ctl !== 'id'){
                // console.log(`(tmpAr[${ctl}]?.ctl?.type??'NONE'):`, (tmpAr[ctl]?.ctl?.type??'NONE'))
                if(((tmpAr[ctl]?.ctl?.type ?? 'NONE') !== 'checkbox') &&
                   ((tmpAr[ctl]?.req ?? false) && ( !arrCt[ctl]))){
                  await _l.toast.addToastBaloonMessage(
                    `fl: ${_f.fl}.saveData()`, 'warning', `--->   O campo {${tmpAr[ctl].dsc}} não pode estar vazio. [${arrCt[ctl]}]    <---`,
                    null, null, null, false, 300000)
                  status = false;
                  return
                }
              }
              
            }
          }
      
          return status;
        },
    
        makeHeaderFGrp: async function(hdrFRrp){
          return hdrFRrp
            .append(await _f.make.Form.controls.makeInputText('id','id',null,null,null,true))
            .append(await _f.make.Form.controls.makeInputText('tLevel','tLevel',null,null,null,true))
            .append(await _f.make.Form.controls.makeInputText('iTAB','iTAB',null,null,null,true))
            .append(await _f.make.Form.controls.makeInputText('iTBL','iTBL',null,null,null,true))
            .append(await _f.make.Form.controls.makeInputText('type','type',null,null,null,true))
        },
        /**
         * constrói o corpo do formulário para exibição dos dados
         * @param type      - typo do formulário a ser criado
         * @param tLevel    - nível da estrutura a ser considerada
         * @param oCols     - estrutura de dados para a criação
         * @returns {Promise<jQuery>}
         */
        makeBodyForm: async function(type, tLevel, oCols=[]){
          arrCt.id = "";
          let
            fRow=-1, divRow=$(),
            $f = $('<div class="form-group"/>');
          await _f.make.Form.makeHeaderFGrp($f);
          oCols = await _l.objectSort(oCols,'row');
          // console.log(`${_f.fl}.makeBodyForm; type: ${type}, objeto _Cols:`, oCols);
      
          // <editor-fold defaultstate="collapsed" desc="... Funções para a criação dos controles"> //GEN-BEGIN:Funções para a criação dos controles
          async function mkCol(fCtl, obj, div){
            return div
              .append(
                (fCtl.ctl.type!=='hidden')?await mkControl('label', obj.src.data, null, obj.src.title):`<!-- Label ${obj.src.data} -->`
              )
              .append(
                fCtl.ctl.type==='select'
                ? await mkControl(fCtl.ctl.type, obj.src.data,         null, null,             'form-control',                            null, fCtl.ctl.arrFNC??{}, fCtl.ctl.fetch, fCtl.ctl.disabled??(type==='del'))
                : await mkControl(fCtl.ctl.type, obj.src.data, obj.src.data, null, fCtl.class??"form-control", fCtl.placeholder??obj.src.title, fCtl.ctl.arrFNC??{}, {}            , fCtl.ctl.disabled??(type==='del'))
              )
          }
          async function mkControl(type,ctlID,ctlName,sLabel=null,className='form-control',sPlaceHolder=null,arrFNC={},oFetch={},disabled=false){
            switch( type ){
              case 'label':
                return await _f.make.Form.controls.makeLabel(ctlID,sLabel,arrFNC)
              case 'hidden':
                return await _f.make.Form.controls.makeInputHidden(ctlID,ctlName)
              case 'text':
                return await _f.make.Form.controls.makeInputText(ctlID,ctlName,sPlaceHolder,className,arrFNC,disabled)
              case 'select':
                return await _f.make.Form.controls.makeSelect(ctlID,oFetch.url,oFetch.colID,oFetch.colDSC,-1,className,arrFNC,disabled)
            }
          }
          // </editor-fold>//GEN-END:Funções para a criação dos controles
      
          // <editor-fold defaultstate="collapsed" desc="... Criação dinâmica do Formulário"> //GEN-BEGIN:Criação dinâmica do Formulário
          for (const k in oCols){
            if (!oCols.hasOwnProperty(k)) continue;
            if (!(oCols[k].formCtl??null)) continue;
            let obj = oCols[k], fCtl = oCols[k].formCtl;
            
            if (fRow !== fCtl.row){
              fRow = fCtl.row;
              divRow = $(`<div class="row"/>`);
            }
            await divRow.append( await mkCol(fCtl, obj, $(`<div class="${fCtl.colClass}"/>`) ) )
            
            if (fRow !== (oCols[k+1]?.formCtl.row??-1)) await $f.append(divRow)
          }
          // </editor-fold>//GEN-END:Criação dinâmica do Formulário
      
          return $f;
        },
    
        /**
         * @param tagElFormId - id do Formulário
         * @param url - url de execução do formulário
         * @param method - método para o formulário
         * @param bgColor - cor de fundo do formulário. (bgColor[0]==='#')?bgColor:('bg-'+(bgColor??'default'))
         * @param modalTitle - título do formulário
         * @param bodyForm - campos pre-formatados para o formulário
         * @param jsonSchema - schema json(FormIO) para a criação do formulário... ainda não implementdo
         * @param modalSize - tamanho do formulário ('sm'/'lg'/'xl')
         * @returns {Promise<*>}
         */
        makeModal: async function(tagElFormId, url, method, bgColor, modalTitle, bodyForm, jsonSchema, modalSize='xl'){
          let dv01, dv02, dv03, form, dv04, h405, dv10, dv13, bt14, bt15;
          dv01 = $(`<div id=${tagElFormId} class="modal fade" tabindex= "-1">`)
          dv02 = $('<div/>', {id:'divModalWindow', class:`modal-dialog modal-${modalSize??'xl'}`})
          dv03 = $('<div/>', {class:`modal-content`});
          if (bgColor[0]==='#') dv03.attr('style',`background:${grColors[nmColors[4]]}`)
          else                  dv03.addClass('bg-'+(bgColor??'default'))
          form = $(`<form/>`,{id:'divModalForm', enctype:"multipart/form-data"})
          if (url){ form.attr('action', url); form.attr('method', method); }
          dv04 = $('<div/>',{id:'divModalHeader', class:'modal-header'})
          h405 = $(`<h4 class="modal-title">${ ( modalTitle ?? (jsonSchema?.title??'ModalTitle') ) }</h4>`)
          dv10 = $('<div/>',{id:'divModalBody', class:'modal-body'})
      
          if (!bodyForm){
            bodyForm = $('<div id="bodyModal"/>')
            await
              _f.make.FormIO
                .formComponents( jsonSchema )
                .then( tagsModal=>{ bodyForm.append(tagsModal); } )
                .catch( err=>{
                  bodyForm.append( $('<p/>').innerHTML = JSON.stringify(err))
                } );
          }
      
          dv13 = $('<div/>', {id:'divModalFooter', class:"modal-footer justify-content-center"})
          bt14 = $('<button id="btCancel" type="button" class="btn btn-sm btn-outline-light bg-gradient-primary">Cancelar</button>')
          bt15 = $(`<button id="btSave" type="button" class="btn btn-sm btn-outline-light bg-gradient-primary">${method==='delete'?'Remover':'Salvar'}</button>`)
      
          dv01.append(dv02.append(
            dv03.append(
              form
                .append(dv04.append(h405))
                .append(dv10.append(bodyForm))
                .append(dv13.append(bt14).append(bt15))
            )
          ))
          return dv01;
        },
    
        /**
         * exibe o modal pronto para receber as informações
         * @param urlDATAEDIT
         * @param type
         * @param modalTitle
         * @param modalBody
         * @param modalSize
         * @param urlFORM
         * @param fnBTN_SAVE
         * @returns {Promise<{}>}
         */
        showModal: async function(urlDATAEDIT, type, modalTitle, modalBody, modalSize='xl', urlFORM='', fnBTN_SAVE=null){
          let data=false, typ = type.substr(0,3), method='';
          method = (typ === 'del' ? 'delete' : (typ === 'edt' ? 'put' : (typ=== 'new' ? 'post' : typ)))
          // console.log(`fl: ${_f.fl}\nshowModal\nurlDATAEDIT:${urlDATAEDIT}\ntype:${type}\\nmethod:${method}\nurlFORM:${urlFORM}`)
          await
            _f.make.Form
              .makeModal(modalID, urlFORM, method, fbgCOR[1], modalTitle, modalBody, null, modalSize)
              .then((modal) => {
                $('#divModal').empty().append(modal);
                $('#btCancel').on('click', () => { _f.modalClose(modalID) })
                if(fnBTN_SAVE) $('#btSave').on('click', () => { saveData() })//fnBTN_SAVE ) ;//
                // return true
              })
          if (urlDATAEDIT){
            await _db
              .fetchData(urlDATAEDIT)
              .then(async datSHOW => {
                return datSHOW.data?datSHOW.data[0]:datSHOW[0]
              })
              .then(async datSHOW => {
                data = datSHOW; cESC = 0;
                //   return data
                // })
                // .then(async(data)=>{
                return await _f.fillData(data).then( ()=>{ return data } )
              })
          }
          await
            _f.modalOpen(modalID)
              .then( ()=>{
                $('#type').val(type); // form type
                return true
              } )
      
          return data
        },
    
        /**
         * salva os dados no banco de dados
         * @param arrCt               - dados para salvar
         * @param method              - método para a execução
         * @param url                 - url para a execução
         * @returns {Promise<boolean>}
         */
        saveData : async function(arrCt=null, method=null, url=null){
          let pvSTR='saveDATA',
            tLvl    = parseInt(($('#tLevel').val()+'')??-999),
            iTAB    = parseInt(($('#iTAB').val()+'')??($('#iTBL').val()+'')??-999);
          let
            type    = method??($('#type').val().substr(0,3)),
            arrUrl  = (url??_tblSt[tLvl].data_url).split('?'),
            urlSave = '', colDef = [];
          // console.log(`pvSTR:${pvSTR} ==>  type:(${type})tLvl:(${tLvl}) iTAB:(${iTAB}) method:(${method}) url:(${url}) arrCt:`, arrCt)
      
          if(type??null){
            
            let p = arrUrl[1].split(/[&=]/), i=0;
            for(i=0; i<p.length; i++){ if(p[i]==='id') break }
            if((p[i]??'')==='id'){ if (i===p.length) i=0 }
            console.log(`fl: ${fl}::saveData... tLvl: ${tLvl}, type: ${type} <==> method: ${method??"NULL"}, p: `, p)
            
            if(((type==='del')||(type==='DEL'))&&(p[i]??'')==='id'){
              
              if (!(p[i+1]??null)) p[i+1] = (($('#id').val())??-1)
              // console.log(`${p[i]}[${p[i+1]}] informado para a ação de ${type}, dados:`, p);
              arrCt = { id: p[i+1] }
          
            }
            else                            {
              /** TODO: Verificar se esta comparação causa problema em alguma situação */
              if(iTAB>-1 || type.endsWith('CHILD'))    {
    
                console.log(` .........  if       (${iTAB})`)
                await _f.make.DtTable._struct_get(_tblSt[tLvl].childObj[iTAB])
                arrRq  = _tblSt[tLvl].childObj[iTAB].struct.arrReq;
                colDef = _tblSt[tLvl].childObj[iTAB].struct.arrCtl;
                arrUrl = (url ?? _tblSt[tLvl].childObj[iTAB].data_url).split('?');
    
              }
              else        {
    
                console.log(` .........  if...else(${iTAB})`)
                await _f.make.DtTable._struct_get(_tblSt[tLvl])
                arrRq  = _tblSt[tLvl].struct.arrReq;
                colDef = _tblSt[tLvl].struct.arrCtl;
                arrUrl = (url ?? _tblSt[tLvl].data_url).split('?');
    
              }
          
              arrCt = await _f.getModalData()
              Object.keys(colDef).forEach( (key,idx) => {
                if((colDef[key].mask ?? '') !== ''){
    
                  if(('intdoublefloat'.indexOf(colDef[key].mask) > - 1)){
                    arrCt[colDef[key].src.data] = arrCt[colDef[key].src.data].replaceAll('.', '').replaceAll(',', '.')
                  }
                  else if(colDef[key].mask === 'lower'){ arrCt[colDef[key].src.data] = arrCt[colDef[key].src.data].toLowerCase(); }
                  else if(colDef[key].mask === 'upper'){ arrCt[colDef[key].src.data] = arrCt[colDef[key].src.data].toUpperCase(); }
                  else if(colDef[key].mask === 'shortdate'){
                    arrCt[colDef[key].src.data] = (arrCt[colDef[key].src.data])
                                                  ? new Date(arrCt[colDef[key].src.data]).toLocaleDateString().split(",")[0]
                                                  : '';
                  }
                  else if(colDef[key].mask === 'longdate'){
                    arrCt[colDef[key].src.data] = (arrCt[colDef[key].src.data])
                                                  ? new Date(arrCt[colDef[key].src.data]).toLocaleDateString().replace(',','')
                                                  : '';
                  }
    
                }
                if((colDef[key].formCtl?.ctl?.type ?? null) === 'img'){
                  console.log( `\ncolDef[${key}].formCtl ?.ctl ?.type ?? :`, (colDef[key].formCtl?.ctl?.type ?? null), `\narrCt[colDef[key].src.data]: `, arrCt[colDef[key].src.data] )
                  arrCt[colDef[key].src.data] = arrCt[colDef[key].src.data].replaceAll('/admin/','')
                }
              })
          
              if (!this.validateForm()){
                _l.toast.addToastBaloonMessage(
                  `Erro em: ${_f.fl}.saveData`,
                  'error',
                  `Dados inválidos<br><br><strong>Confira!!!</strong><br><br>`,
                  null, null, null, false, 300000
                )
                return
              }
            
              arrCt.id = $('#id').val()??-1;
              
            }
        
            urlSave = arrUrl[0];
            console.log(`${_f.fl}.${pvSTR}; urlSave: ${urlSave}, Dados arrCt:`, arrCt);
            return _l.tasks.ajaxSave(type, urlSave, arrCt)
            
          }
          else          {
            
            _l.toast.addToastBaloonMessage(
              `Erro em: ${_f.fl}.saveData`,
              'error',
              `Não foi possível concluir a operação.<br><br><strong>Parâmetro TYPE não informado!!!<br><br>Informe ao desenvolvedor.</strong>`,
              null, null, null, false, 300000
            )
            
            return {error: true, message:'Parâmetro TYPE não informado!!!\n\nInforme ao desenvolvedor.'}
            
          }
        },
        
      },
      
      Table   : {
        
        /** tabela com informações para exibição no detail da linha */
        getINFO_Tbl: async function(tLVL, idREG, obj, oID){
          // console.log(`fl: ${_f.fl}.DtTable.GetINFO_Tbl; tLVL: ${tLVL}, idREG: ${idREG}, oID: ${oID},\nobj: `, obj)
          let url='', $tb = $(`<table/>`, {id:`chTBL_${idREG}_${oID?oID:'oID'}`}), flxR=0;
          if (obj.style) $tb.attr('style', obj.style);
          
          let flxTH =  (!(obj.columns[0][1]!==undefined))
          if (flxTH) flxTH = ((obj.columns[0][0][0].src?.title??undefined)!==undefined)
          
          if (flxTH){
            await
              _f.make.Tags
                .makeTagTABLETH( obj.columns[0], tLVL, idREG )
                .then( async tHeader => {
                  // console.log(`fl: ${_f.fl} _f.make.Table.getINFO_Tbl, tHeader:`, tHeader)
                  if (obj.class) tHeader.addClass(obj.class);
                  $tb.append( tHeader )
                  return true;
                })
          }
          
          url = obj.data_url//.split('?')[0]
          
          url += `${idREG}&ALL_COLS=true${obj.dataLimit?'&limit='+obj.dataLimit:''}`
          // console.log(`fl: ${_f.fl}.GetINFO_Tbl, url::: ${url}`)
          await _db
            .fetchData(url)
            .then(async(data)  => {
              return data.data ?? data;
            })
            .then(async rsData => {
              // console.log(`fl: ${_f.fl}.rsData:`, rsData??'rsDATA_NONE')
              if(rsData.length){
                $tb.attr('_info_', 1)
                for(const iRow in rsData){
                  if(!(rsData.hasOwnProperty(iRow))) continue;
                  let rowData = rsData[iRow]
                  // console.log(`fl: ${_f.fl} criar tr: chTbl${tLVL}_${rowData[obj.dataKey[0]]}, obj.dataKey[0]: ${obj.dataKey[0]}, rowData:`, rowData)
                  flxR = (flxR === 0 ? 1 : 0);
                  await _f.make.Table
                    .getINFO_Content($tb, obj, rowData, flxTH, (flxR ? '#666666' : '#444444'), `chTbl${tLVL}_${rowData[obj.dataKey[0]]}`)
                    .catch(err=>{
                      console.log(err);
                    })
                }
              }
              else             {
                $tb.attr('_info_', 0)
                $tb.append(
                  $('<tr style="background-color: darkorange"/>')
                    .append($('<td style="width: 100%" colspan="25"/>')
                      .append(`<h5><strong>Nenhuma informação que atenda ao critério...</strong></h5>`))
                )
              }
              // return $tb;
            })
            .catch(err =>         {
              // console.log(`fl: ${_f.fl}.DtTable.GetINFO_Tbl; fetchData.catch(err): `, err)
              $tb.append(`<textarea rows="10" cols="100">Erro na criação da jTB(Tabela Filha)</textarea>`)
            })
    
          return $tb
        },
  
        getINFO_Content: async function($tb, mapObj, rowData, flxTH, bgColor, trID){
          // todo: verificar a existência de .columns em todas as chamadas de GetINFO
          let sK1 = $tb.attr('id').split('_tb')[1]
          // console.log(`GetINFO_Content; trID:(${trID}); $tb.id:(${$tb.attr('id')}); sK1:(${sK1})`)
          if (mapObj.columns[0].src??null){
            await _f
              .make.Table
              .getINFO_line(mapObj, rowData, flxTH, trID)
              .then( async tr =>{
                // definição do ID da linha na tabela
                tr.attr('id', trID)
                if (bgColor) tr.attr('style', `background:${bgColor}`)
                $tb.append( tr );
              })
          }
          else{
            for(const k0 in mapObj.columns){
    
              if( !(mapObj.columns.hasOwnProperty(k0))) continue;
              // console.log(`GetINFO_Content k0: ${k0}`)
              // if( k0==='dataKey'                      ) continue;
              let ik0 = mapObj.columns[k0]
    
              if (!trID) trID=`chTbl${rowData[mapObj.dataKey[0]]}`;
              // ik1 é o nível de definição do agrupamento de colunas para criar uma linha de exibição
              // lembrar que uma linha do objRS pode ser dividida em várias linhas de exibição
              // console.log(`GetINFO_Content mapObj.dataKey[0]: ${mapObj.dataKey[0]??'OPS!!'}, rowData[${mapObj.dataKey[0]??'OoPS!!'}]: ${rowData[mapObj.dataKey[0]??'OooPS!!']??'OoooPpppSsss!!!!!!'}`)
    
              for(const k1 in ik0){
                if( !(ik0.hasOwnProperty(k1))) continue;
                let ik1 = ik0[k1], tID = `${trID}${sK1?"_"+sK1:''}_${k1}`;
                // console.log(`GetINFO_Content tID:${tID}, ik1:`, ik1)
                await _f
                  .make.Table
                  .getINFO_line(ik1, rowData, flxTH, trID)
                  .then( async tr =>{
                    // definição do ID da linha na tabela
                    tr.attr('id', tID)
                    if (bgColor) tr.attr('style', `background:${bgColor}`)
                    $tb.append( tr );
                  })
              }
            }
          }
        },
  
        getINFO_line: async function(ik1, objRow, flxTH, trID){
          // console.log(`fl: ${_f.fl} _f.make.Table.GETINFO_LINE\nik1: `,ik1,`\nflxTH: ${flxTH}, trID: ${trID},\nobjRow:`, objRow)
          let $tr = $('<tr/>'), sbTrID='';
          
          for(const k2 in ik1){
      
            if( !(ik1.hasOwnProperty(k2)) ) continue;
            if( k2==="event") continue;
            let ik2 = ik1[k2]
            let $tag = $(`<td/>`), ctl='';
            
            sbTrID = `sb${trID?trID:'chTbl'}_${k2}`
            // console.log(`trID: ${trID}, sbTrID: ${sbTrID}, [k0][k1][${k2}] (ik2) : `, ik2)
            
            if (ik2.tDef ?? null){ // modelo de tDef está em _tProduto.js
  
              // console.log(`criar sub-table, [k0][k1][${k2}] (ik2) : `, ik2)
              // criar uma nova chamada para a table definida
              let jTB = $(`<table/>`, { id: trID, style: "width:100%; border:1px" })
        
              for(const k3 in ik2.tDef){
                if( !(ik2.tDef.hasOwnProperty(k3)) ) continue;
                if( k3==='dataKey'                 ) continue;
          
                let ik3 = ik2.tDef;
                await _f.make.Table
                  .getINFO_Content(jTB, ik3, objRow, false, null, sbTrID)
                  .then( jTR => { jTB.append(jTR) } )
              }
              $tag.append(jTB)
        
            }
            else                {
              if ( ik2.src??null ){
                $tag.attr('id', `td_${ik2.src?.data??'OPS'}`)
                if (ik2.src && (ik2.type ?? '')===''){
                  switch((ik2.src?.mask ?? '')){
                    case "currency":
                      ctl = (objRow[ik2.src.data]
                             ? objRow[ik2.src.data].toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
                             : '')
                      break;
                    case "fixed":
                      ctl = (objRow[ik2.src.data] ? ((objRow[ik2.src.data]).toFixed(2)) : '')
                      break;
                    default:
                      ctl = (objRow[ik2.src.data] ?? '')
                  }
                  $tag.append(`${( !flxTH && ((ik2.src.caption || ik2.src.title) ?? '' !== ''))
                                 ? (ik2.src.caption || ik2.src.title) + ': ' : ''}${ctl}`)
                }
                else {
                  switch(ik2.type ?? '!@#$'){
                    case 'BtnDETAIL' :
                      ctl = `<i class="fa fa-plus-square" aria-hidden="true"/>`
                      break;
                    case 'BtnACTIONS':
                      ctl =
                        `<button id="btn_EDT" onclick="showDATA('edt',-1,-1,event)"><i class="fa fa-edit" aria-hidden="true"> </i></button>` +
                        `<button id="btn_DEL" onclick="showDATA('del',-1,-1,event)"><i class="fa fa-trash-alt" aria-hidden="true"> </i></button>`
                      break;
                    case 'checkbox'  :
                      ctl = `<input id="${ik2.src.data}"
                                   type="checkbox"${(objRow[ik2.src.data] ?? 0) ? ' checked' : ''}
                                   onclick="return false"/> ${ik2.src.caption || ik2.src.title}`
                      break;
                    case 'hidden'    :
                      $tag = $(`<input id="${ik2.src.data}" type="hidden" value="${objRow[ik2.src.data]}"/>`)
                      break;
                    case 'img'       :
                      ctl = `<img src="${objRow[ik2.src.data] ?? ''}" alt="" style="${ik2.style ?? ''}">`
                      break;
                    default          :
                      ctl = `<h3>Tipo de exibição não tratado: <stong>${ik2.type}</stong></h3>`
                      break;
                  }
                  await _f.make.Tags.setTagEvents(ctl, ik2.formCtl?.ctl?.arrFNC??null)
                  $tag.append(`${ctl}`)
                }
              }
              else{
                console.log(`VERIFICAR estrutura ik2.src:`, ik2)
                $tag.append(`<h3>VERIFICAR ONDE MUDOU... ik2.src === UNDEFINED!!!: <stong>${JSON.stringify(ik2)}</stong></h3>`)
              }
              
            }
    
            if(ik2.class ?? ''  ) $tag.addClass(ik2.class)
            if(ik2.style ?? ''  ) $tag.attr('style', ik2.style)
            if(ik2.colspan ?? '') $tag.attr('colspan', ik2.colspan)
            
            await _f.make.Tags.setTagEvents($tag, ik2.event)
            
            $tr.append($tag)
            
          }
  
          
          if((ik1.event ?? null)){
  
            await _f.make.Tags.setTagEvents($tr, ik1.event)
            
          }
          return $tr
        },
  
      },
      
      Tags    : {
        
        setTagEvents: async function($tag, events){
          // console.log(`setTagEvents:`, events);
          if(events && events!=='undefined'){
            Object.keys(events).forEach((ev, idx) => {
              // console.log(`Adicionar evento ${ev} => ${events[ev]}`);
              if(typeof $tag === 'string'){
                $($tag).addEventListener(ev, events[ev])
              }
              else if(typeof $tag === 'object'){
                $($tag).on(ev, events[ev])
              }
            });
          }
        },
        
        /** constrói uma tag CARD. para conter o DataTable */
        makeTagCARD: async function (objDef, tLVL, idREG, bgColor, flxTools=true){
          // console.log(`fl: ${_f.fl}.DtTable.GETcARDtag, tLEVEL: ${tLVL}, idREG: ${idREG}`)
          let
            dvC  = $('<div/>', {id:`dvC__${tLVL}-${idREG}`, class:`card`, style:`background:${fbgCOR[tLVL+1]}`}),
            dvCH = $('<div/>', {id:`dvCH_${tLVL}-${idREG}`, class:`card-header ${bgColor??''}`, style:`border-radius:8px`}),
            // h3   = $(`<h3 class="card-title">${cardTitle??'Título não informado'}</h3>`),
            dvCB = $('<div/>', {id:`dvCB_${tLVL}-${idREG}`, class:`card-body`, style:`border-radius:8px`})
          ;
    
          if (flxTools){
            dvCH.append($(`<div class='card-tools'/>`)
              .append(
                $(`<button type='button' class='btn btn-tool' data-card-widget='collapse'/>`)
                  .append($(`<i class='fas fa-minus'/>`))
              )
            )
          }
  
          // console.log('.....................columns aqui')
          await _f.make.Tags
            .makeTagTABLE( objDef.columns, `${tLVL}-${idREG}`, idREG )
            .then( tblTAG => {
              dvC/*.append(dvCH.append( h3 ))*/.append(dvCB.append( $(tblTAG) ))
            } );
          return dvC
        },
  
        /** constrói uma tag TABLE com tHead */
        makeTagTABLE: async function (oColumns, tID='0', idREG=-1){
          let tLVL = parseInt(tID.split('-')[0]),
            oTBL = $(`<table/>`,{id:`tLvl${tID}`, class:"table table-bordered table-striped", style:`width:100%; background:${fbgCOR[tLVL]};`});
          console.log(`Construindo tabela tID: ${tID}`)
          oTBL.append(await _f.make.Tags.makeTagTABLETH(oColumns, tLVL, idREG));
          return oTBL;
        },
  
        makeTagTABLETH: async function(oCols, tLVL, idREG){
          let oTHD = $(`<thead/>`);
          for(const k0 in oCols){
            if(!oCols.hasOwnProperty(k0)) continue
            let iK0 = oCols[k0];
            // console.log('passando por iK0[${k0}]:', iK0)
            for (const k1 in iK0){
              if(!iK0.hasOwnProperty(k1)) continue
              if( k1 === 'event' ) continue
              let iK1 = iK0[k1];
              // Verifica se a coluna é para ser exibida no DtTbl
              let flx = ( (iK1.type === 'BtnDETAIL') || ((!!(iK1.src?.data??null)) && (iK1.dtTblCol??false)) );
              if( flx ){
                oTHD.append($(`<th>${iK1.src.title??''}</th>`))
              }
              else     {
                if(iK1.type === 'BtnACTIONS'){
                  // coluna para os botões de comando que no HEADER da tabela vai conter o botão de 'Novo Registro'
                  oTHD.append(
                    $(`<th/>`)
                      .append(
                        $(`<button id="btnNew" class="btn btn-sm btn-secondary"
                            onclick="showDATA('addCHILD', ${tLVL === 0 ? null : idREG}, ${tLVL}, event)">Novo</button>`)
                      )
                  )
                }
              }
            }
          }
          // console.log('oTHD.childNodes.length:', oTHD.childNodes?.length??'VAZIO')
          return oTHD
        },
  
        // <editor-fold defaultstate="collapsed" desc="... Criação de TABs"> //GEN-BEGIN:Criação de TABs
        /** constrói uma tag CARD montada para exibição de TABs. */
        makeTagTABsCard: async function(tLVL, tKey, groupTitle=null){
          // console.log(`fl: ${_f.fl}.DtTable.MakeTAGtabScARD`)
          let
            $tDIV0  = $('<div class="card card-primary card-outline"/>'),
            $tDIVCH = $('<div class="card-header"/>')
              .append($(`<h4 class="card-title">${groupTitle}</h4>`)),
            $tDIVCB = $('<div class="card-body"/>'),
            $tagUL  = $(`<ul class="nav nav-tabs" id="t${tKey}-tab" role="tablist"/>`),
            $tDIVTC = $(`<div class="tab-content" id="t${tKey}-tabContent"/>`),
            tOrd=-1;
    
          if (groupTitle) $tDIV0.append($tDIVCH);
    
          for(const itn in _tblSt[tLVL].childObj){
            tOrd++;
            if (!(_tblSt[tLVL].childObj.hasOwnProperty(itn))) continue;
            await _f.make.Tags
              .makeLI_TAB( _tblSt[tLVL].childObj[itn], tKey, tOrd )
              .then( obj => {$tagUL.append(obj)})
            await _f.make.Tags
              .makeDIV_TAB( tLVL, _tblSt[tLVL].childObj[itn], tKey, tOrd )
              .then( obj => {
                $tDIV0.attr('_info_', parseInt($tDIV0.attr('_info_')??0)+parseInt(obj.attr('_info_')??0))
                $tDIVTC.append(obj)
              })
          }
    
          $tDIV0.append($tDIVCB.append($tagUL).append($tDIVTC))
    
          return $tDIV0;
        },
  
        /** constrói uma tag LI montada para exibição de TABs. */
        makeLI_TAB: async function(tabRef, tKey, order){
          // console.log(`fl: ${_f.fl}.DtTable.makeLI_TAB`)
          return $('<li class="nav-item"/>')
            .append(
              $(`<a class="nav-link${(tabRef.active??false)?' active':''}" `+
                `id="t${tKey}-${order}-tab" data-toggle="pill" ` +
                `href="#t${tKey}-${order}" role="tab" `+
                `aria-controls="t${tKey}-${order}" aria-selected="true"> ` +
                tabRef.title +
                '</a>')
            )
        },
  
        /** constrói uma tag DIV montada para exibição de TABs. */
        makeDIV_TAB: async function(tLVL, objDef, idREG, order=null){
          // console.log(`fl: ${_f.fl} _f.make.Tags.makeDIV_TAB`)
          let
            $dv = $(`<div class="tab-pane fade show${(objDef.active??false)?' active':''}" `+
                    `id="t${idREG}-${order}" role="tabpanel" `+
                    `aria-labelledby="t${idREG}-${order}-tab"/>`);
          switch(objDef.tbType??''){
            case "childINFO":
            case "child_TBL":
              // console.log(`fl: ${_f.fl} _f.make.Tags.makeDIV_TAB objDef.tbType: ${objDef.tbType}, .title: ${objDef.title}`)
              await
                _f.make.Table
                  .getINFO_Tbl( tLVL, idREG, objDef, (order!==null?`tb${order}`:null) )
                  .then(async tb=>{
                    if (objDef.style) tb.attr('style', objDef.style)
                    $dv.attr('_info_', parseInt($dv.attr('_info_')??0)+parseInt(tb.attr('_info_')??0))
                    $dv.append( tb )
                    return true;
                  } )
              break;
            case "childDtTB":
              // console.log(`fl: ${_f.fl} _f.make.Tags.makeDIV_TAB objDef.tbType: ${objDef.tbType}`)
              $dv.append(`<h3>Finalizar exibição do DataTable em: ${objDef.tbType} / ${objDef.title}</h3>`);
              // TODO: dataTable dentro de uma TAB não se apresentou de forma correta
              let childUrl, tID = `${tLVL}-${idREG}`;
              childUrl = `${objDef.data_url}${idREG}&ALL_COLS=true`;
              await _f.make.Tags
                .makeTagTABLE( objDef, tID, idREG )
                .then( async tblTAG => {
                  $dv.append(tblTAG);
                  tID = `tLvl${tID}`;
                  console.log(`Chamando MAKEDtTbl em makeDIV_TAB switch(objDef.tblType=childDtTB tID: ${tID}, mudar para objDef.id: ${objDef.id}`)
                  await this
                    .makeDtTbl(objDef, tID, tLVL, idREG, childUrl)
                    .then(oTBL => { _tbDfs[tID] = oTBL })
                });
              break;
            default:
              // console.log(`fl: ${_f.fl} _f.make.Tags.makeDIV_TAB objDef.tbType: ${objDef.tbType}`)
              $dv.append(`<h3>Tipo não tratado: ${objDef.tbType} / ${objDef.title}</h3>`);
          }
          return $dv;
        },
        // </editor-fold>//GEN-END:Criação de TABs
        
      },
      
    },
    
    modalClose: async function(modalId){
      $('#'+modalId)
        .removeClass('show')
        .attr('style', 'display: none')
        .empty()
    },
    
    modalOpen : async function(modalId){
      $('#'+modalId)
        .addClass('show')
        .attr('style', 'display: block');
      return true;
    },
    
    fillData  : async function(data)   {
      // console.log(`fl: ${fl}.fillData; data:`, data)
      for(const key in data){
        if(!data.hasOwnProperty(key)) continue;
        let t = $(`#${key}`)
        // console.log(`exibir: ${key} ${data[key]} numa tag `+t.attr('type'))
        if (t.attr('type')==='file')  {
          // não pode colocar valor em controles do tipo FILE
        }
        else if (t.attr('type')==='checkbox') { t.prop('checked', !!data[key] ) }
        else if (t.attr('type')==='image')    {
          // console.log(` ============ imagem para exibir: ${key} ${data[key]} ======================`)
          t.attr('src', data[key] )
          $(`[name=${key}]`).val(data[key] )
        }
        else if (t.attr('mask')==='currency') {
          t.val( data[key].toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) )
        }
        else if ('.int.double.float.'.indexOf(`.${t.attr('mask')}.`)>-1){
          t.val( new Intl.NumberFormat('pt-BR').format(data[key]) )
        }
        else                                  {
          t.val( data[key] )
        }
      }
      return data;
    },
    
    getModalData: async function(e)    {
      let tmpCt={};
      if(e){
        await _l.parseEvent(e,'getModalData')
      }
      else {
        ($($('#divModalForm')[0])
          .serializeArray())
          .forEach(ctl => {
            // console.log(`${ctl.name}.attr('type'):`, $(`#${ctl.name}`).attr('type'))
            if('.tLevel.type.iTAB.iTBL.'.indexOf(`.${ctl.name}.`) < 0){
              // console.log(`adicionando: {[${ctl.name}]: ${ctl.value}}`);
              switch(true){
                case 'checkbox' === $(`#${ctl.name}`).attr('type'):
                  tmpCt = Object.assign(tmpCt, {[ctl.name]: (ctl.value?1:0)})
                  break
                // case ctl.name === 'avatarImg':
                // case ctl.name === 'imgfile':
                //   tmpCt = Object.assign(tmpCt, {[ctl.name]: `${ctl.value.split('/').slice(-1)}`})
                //   console.log(`avatar/image: {[${ctl.name}]: '${ctl.value}'} ==> '${tmpCt[tmpCt.length-1]}'`);
                //   break
                default:
                  // todo: verificar se a coluna aceita null
                  tmpCt = Object.assign(tmpCt, {[ctl.name]: ctl.value??null})
              }
            }
          })
      }
      // console.log(`getModalData tmpCt:`, tmpCt)
      return tmpCt;
    },
    
  },
  
  // <editor-fold defaultstate="collapsed" desc="... _l"> //GEN-BEGIN:_l
  _l  = {
  
    capitalizeFirstLetter: function(string) {
      return string.charAt(0).toUpperCase() + string.slice(1)
    },
  
    /*!
     *	Gerador e Validador de CPF v1.0.0
     *	https://github.com/tiagoporto/gerador-validador-cpf
     *	Copyright (c) 2014-2015 Tiago Porto (http://www.tiagoporto.com)
     *	Released under the MIT license
     var CPF = new CPF();
     document.write(CPF.valida("123.456.789-00"));
     document.write("<br> Utilizando o próprio gerador da lib<br><br><br>");
     for(var i =0;i<40;i++) { var temp_cpf = CPF.gera(); document.write(temp_cpf+" = "+CPF.valida(temp_cpf)+"<br>"); }
     $("#input").keypress(function(){ $("#resposta").html(CPF.valida($(this).val())); });
     $("#input").blur(function(){ $("#resposta").html(CPF.valida($(this).val())); });
     *
     * (new _l.CPF).valida( (new _l.CPF).gera() ) ==> true
     */
    CPF: function(){
      "user_strict";
      function r(r){ for(var t = null, n = 0; 9 > n; ++ n){  t += r.toString().charAt(n) * (10 - n); } var i = t % 11; return i = 2 > i ? 0 : 11 - i }
      function t(r){ for(var t = null, n = 0; 10 > n; ++ n){ t += r.toString().charAt(n) * (11 - n); } var i = t % 11; return i = 2 > i ? 0 : 11 - i }
      var i = true, n = false;
      this.gera = function(){for(var n = "", i = 0; 9 > i; ++ i){n += Math.floor(9 * Math.random()) + "";}var o = r(n), a = n + "-" + o + t(n + "" + o);return a}
      this.valida = function(o){
        for(var a = o.replace(/\D/g, ""), u = a.substring(0, 9), f = a.substring(9, 11), v = 0; 10 > v; v ++)
        {if(""+u+f===""+v+v+v+v+v+v+v+v+v+v+v) return n;}
        var c = r(u), e = t(u + "" + c);
        return f.toString() === c.toString() + e.toString() ? i : n
      }
    },
  
    /** cria os botões para a coluna Actions no DataTable */
    fmtBTNnew: function(type,dtKey,img,btnTXT=null,tLVL=0){ //  onclick="async ()=> {await parseEvent(e)}
      return `<button id="${type}-${tLVL}"
               onclick="_l.parseEvent(event,'click');showDATA('${type}',-1,-1,event);"
               oncontextmenu="_l.parseEvent(event,'rightclick');">
                ${img?'<img src="'+img+'" height="16px" alt="" ' +
                      'onclick="_l.parseEvent(event,\'click\');" ' +
                      'oncontextmenu="_l.parseEvent(event,\'rightclick\');"/>':btnTXT}
              </button>`
    },
    
    fmtBTN: function(type,dtKey,img,btnTXT=null,tLVL=0){
      return `<button id="${type}-${tLVL}"
               onclick="showDATA('${type}',-1,-1,event)">
                ${img?'<img src="'+img+'" height="16px" alt=""/>':btnTXT}
              </button>`
    },
  
    /**
     * Recupera configurações do aplicativo para utilização
     * @returns {Promise<{fldrProdutoImg: string, fldrUserAvatar: string, oldFOLDER: string}>}
     */
    getConfig: async function(){
      return {
        fldrUserAvatar: '/admin/dist/img/',
        fldrProdutoImg: '/uploadFiles/image/',
        oldFOLDER: '/admin/imgs/FERRAGENS/',
      }
    },
  
    getDataFromCEP: async function(el){
      // console.log(`el:`,el)
      //alert('Recuperar os dados do CEP no portal BRASILAPI.')
      //https://brasilapi.com.br/api/cep/v1/${cep}
      //{"cep":"30130001","state":"MG","city":"Belo Horizonte","neighborhood":"Centro","street":"Avenida Afonso Pena","service":"open-cep"}
      let apiVAL;
      if(typeof el === 'string') el = $(`#${el}`);
      if (el.val()){
        apiVAL = await fetch(`https://brasilapi.com.br/api/cep/v1/${el.val()}`);
        if(apiVAL.service){
          if ($(el).attr('id')==='cep_cliente'){
            // console.log(`cep_fornecedor apiVAL:`,apiVAL)
            $('#bai_cliente').val(`${apiVAL.neighborhood}`);
            $('#end_cliente').val(`${apiVAL.street}`);
            $('#cod_cid_cliente option').filter(function() {
              return $(this).text() === `${apiVAL.city.toUpperCase()}-${apiVAL.state.toUpperCase()}`;
              //return $(this).text().toUpperCase().indexOf(`${apiVAL.municipio.toUpperCase()}-${apiVAL.uf.toUpperCase()}`) > -1;
            }).prop('selected', true)//.trigger('change');
            $('#num_end_cliente').focus();
          }
          else if ($(el).attr('id')==='cep_fornecedor'){
            // console.log(`cep_cliente apiVAL:`,apiVAL)
            // TODO: acertar a atribuição do valor no combo-box
            $('#bai_fornecedor').val(`${apiVAL.neighborhood}`);
            $('#end_fornecedor').val(`${apiVAL.street}`);
            $('#cod_cid_fornecedor option').filter(function() {
              return $(this).text() === `${apiVAL.city.toUpperCase()}-${apiVAL.state.toUpperCase()}`;
              //return $(this).text().toUpperCase().indexOf(`${apiVAL.municipio.toUpperCase()}-${apiVAL.uf.toUpperCase()}`) > -1;
            }).prop('selected', true)//.trigger('change');
            $('#num_end_fornecedor').focus();
          }
          else{ console.log(`el não tratado em getDataFromCEP: ${$(el).attr('id')}`)}
        }
        else{
          alert(`O CEP ${el.val()} não foi localizado no portal BRASIL-API. Verifique atentamente.`)
          el.val('')
        }
      }
      else         {
        alert('Informe o CEP.')
      }
    },
  
    /** Habilita/Desabilita o botão salvar de acordo com os campos definidos como req=true */
    habDes: async function (elSRC, elTRG){
      let el = $(`#${elTRG}`), flx=true, sID;
      // TODO WARNING ALERT: passar pelos controles definidos em arrRq, e validar pela propriedade req.
      // as colunas 'cod_' que não forem foreignKey devem estar com a propriedade arrRq[XYZ].fk definidas
      // como false, para serem ignoradas na validação, já que TODAS as que começam com 'cod_' serão
      // validadas, partindo do pressuposto que são foreignKey.
    
      if (elSRC){
        el.attr('disabled', !($(`#${elSRC}`).val()!==''))
      }
      else{
        let ctls = document.querySelector('.modal')
        ctls
          .querySelectorAll('[name]')
          .forEach( ctl => {
            // console.log('arrRq:', arrRq)
            sID = ctl.id
            if( arrRq[sID]?.req ){
              if (arrRq[sID].mask??false){
                // console.log(`sID: ${sID} ===> ${arrRq[sID].mask}`)
                switch(arrRq[sID].mask){
                  case 'CNPJ':
                    if (!(/*regexCNPJ.test($(ctl).val())||*/rgxCNPJ.test($(ctl).val()))){
                      el.attr('disabled', true);
                      Swal.fire({
                        icon  : "error",
                        width : 800,
                        title : ` Oops... Validação de dados para ${arrRq[sID].dsc}.<br>`,
                        footer: `<div style="display: flex"><a href="#"><h4>O CNPJ informado é inválido!!!</h4></a></div>`
                      });
                      return;
                    }
                    break;
                  case 'CPF' :
                    if (!(/*regexCPF.test($(ctl).val())||*/rgxCPF.test($(ctl).val()))){
                      el.attr('disabled', true);
                      Swal.fire({
                        icon  : "error",
                        width : 800,
                        title : ` Oops... Validação de dados para ${arrRq[sID].dsc}.<br>`,
                        footer: `<div style="display: flex"><a href="#"><h4>O CPF informado é inválido!!!</h4></a></div>`
                      });
                      return;
                    }
                    else
                    if(!(new _l.CPF).valida($(ctl).val())){
                      el.attr('disabled', true);
                      Swal.fire({
                        icon  : "error",
                        width : 800,
                        title : ` Oops... Validação de dados para ${arrRq[sID].dsc}.<br>`,
                        footer: `<div style="display: flex"><a href="#"><h4>Dígito Verificador do CPF informado é inválido!!!</h4></a></div>`
                      });
                      return;
                    }
                    break;
                  case 'NCM' :
                    if (!(/*regexNCM.test($(ctl).val())&&*/rgxNCM.test($(ctl).val()))){
                      el.attr('disabled', true);
                      Swal.fire({
                        icon  : "error",
                        width : 800,
                        title : ` Oops... Validação de dados para ${arrRq[sID].dsc}.<br>`,
                        footer: `<div style="display: flex"><a href="#"><h4>O NCM informado é inválido!!!</h4></a></div>`
                      });
                      return;
                    }
                    break;
                  case 'NOME':
                    if (!regexNOME.test($(ctl).val())){
                      el.attr('disabled', true);
                      Swal.fire({
                        icon  : "error",
                        width : 800,
                        title : ` Oops... Validação de dados para ${arrRq[sID].dsc}.<br>`,
                        footer: `<div style="display: flex"><a href="#"><h4>O NOME informado é inválido!!!</h4></a></div>`
                      });
                      return;
                    }
                }
              }
              if (sID.substr(0,4)==='cod_' && (arrRq[sID].fk??false)){flx = flx && ($(ctl).val() > 0)}
              else                                                   {flx = flx && ($(ctl).val() !== '')}
            }
          })
      }
      el.attr('disabled', !flx)
    },
  
    objectSort: async function(arr,sortVar){
      // console.log(`arr:`, JSON.stringify(arr))
      let n = arr.length;
      // console.log(`arr tem ${arr.length} entradas.`)
      for (let i=0; i<n-1; i++){
        // console.log(`passando por : ${arr[i][sortVar]}`)
        for (let j=0; j<n-i-1; j++){
          // console.log(` ... comparando com: ${arr[j][sortVar]}`)
          if(arr[j][sortVar]>arr[j+1][sortVar]){
            let temp = arr[j];
            arr[j] = arr[j+1];
            arr[j+1] = temp;
          }
        }
      }
      return arr;
    },
  
    parseEvtFindClass: async function(e, sClassFind = 'form-control'){
      let trgNv0 = {obj: e.target ?? null, nodeName: e.target?.nodeName ?? null};
      // console.log(`trgNv0:`, trgNv0)
      // console.log(`trgNv0.obj.classList.contains(sClassFind):`, trgNv0.obj.classList.contains(sClassFind))
      let trgNv1 = ( !(trgNv0.obj?.classList??[]).contains(sClassFind) )
                   ? {obj: trgNv0.obj?.parentNode ?? null, nodeName: trgNv0.obj?.parentNode?.nodeName ?? null} : null;
      // console.log(`trgNv1:`, trgNv1)
      let trgNv2 = !(trgNv1??null)
                   ? null : ( !(trgNv1.obj?.classList??[]).contains(sClassFind) )
                   ? {obj: trgNv1.obj?.parentNode ?? null, nodeName: trgNv1.obj?.parentNode?.nodeName ?? null} : null;
      // console.log(`trgNv2:`, trgNv2)
      let trgNv3 = !(trgNv2??null)
                   ? null : ( !(trgNv2.obj?.classList??[]).contains(sClassFind) )
                            ? {obj: trgNv2.obj?.parentNode ?? null, nodeName: trgNv2.obj?.parentNode?.nodeName ?? null} : null;
      // console.log(`trgNv3:`, trgNv3)
      let trgNv4 = !(trgNv3??null)
                   ? null : ( !(trgNv3.obj?.classList??[]).contains(sClassFind) )
                            ? {obj: trgNv3.obj?.parentNode ?? null, nodeName: trgNv3.obj?.parentNode?.nodeName ?? null} : null;
      // console.log(`trgNv4:`, trgNv4)
  
      return {
        keys    : {
          altK : e?.originalEvent?.altKey ?? e.altKey,
          ctrK : e?.originalEvent?.ctrlKey ?? e.ctrlKey,
          shfK : e?.originalEvent?.shiftKey ?? e.shiftKey,
        },
        _X_Y    : {
          origEvt_x: e?.originalEvent?.x ?? -1,
          origEvt_y: e?.originalEvent?.y ?? -1,
          layerX   : e.layerX ?? -1,
          leyerY   : e.layerY ?? -1,
          clientX  : e.clientX ?? -1,
          clientY  : e.clientY ?? -1,
          pageX    : e.pageX ?? -1,
          pageY    : e.pageY ?? -1,
          x        : e.x ?? -1,
          y        : e.y ?? -1,
        },
        trgCUT  : (trgNv0 ? trgNv0 : (trgNv1 ? trgNv1 : (trgNv2 ? trgNv2 : (trgNv3 ? trgNv4 : null)))),
        trgNv0  : trgNv0,
        trgNv1  : trgNv1,
        trgNv2  : trgNv2,
        trgNv3  : trgNv3,
        trgNv4  : trgNv4,
      }
    },
    
    parseEPoints: async function(e, findTAG='TR'){
      let trgNv0 = {obj: e.target ?? null, nodeName: e.target?.nodeName ?? null};
      let trgNv1 = (trgNv0.nodeName === findTAG) ? null : {obj: trgNv0.parentNode ?? null, nodeName: trgNv0.parentNode?.nodeName ?? null} ;
      // let trgNv2 = (!trgNv1 || trgNv2.nodeName === findTAG) ? null : {obj: trgNv1.parentNode ?? null, nodeName: trgNv1.parentNode?.nodeName ?? null} ;
      // let trgNv3 = (!trgNv2 || trgNv2.nodeName === findTAG) ? null : {obj: trgNv2.parentNode ?? null, nodeName: trgNv2.parentNode?.nodeName ?? null} ;
      // let trgNv4 = (!trgNv3 || trgNv3.nodeName === findTAG) ? null : {obj: trgNv3.parentNode ?? null, nodeName: trgNv3.parentNode?.nodeName ?? null} ;
      let trgNv2 = (!trgNv1) ? null : (trgNv1.nodeName === findTAG) ? {obj: trgNv1.parentNode ?? null, nodeName: trgNv1.parentNode?.nodeName ?? null}: null ;
      let trgNv3 = (!trgNv2) ? null : (trgNv2.nodeName === findTAG) ? {obj: trgNv2.parentNode ?? null, nodeName: trgNv2.parentNode?.nodeName ?? null}: null ;
      let trgNv4 = (!trgNv3) ? null : (trgNv3.nodeName === findTAG) ? {obj: trgNv3.parentNode ?? null, nodeName: trgNv3.parentNode?.nodeName ?? null}: null ;
      
      return {
        keys    : {
          altK : e?.originalEvent?.altKey ?? e.altKey,
          ctrK : e?.originalEvent?.ctrlKey ?? e.ctrlKey,
          shfK : e?.originalEvent?.shiftKey ?? e.shiftKey,
        },
        _X_Y    : {
          offsetX  : e?.originalEvent?.offsetX,
          offsetY  : e?.originalEvent?.offsetY,
          origEvt_x: e?.originalEvent?.x ?? -1,
          origEvt_y: e?.originalEvent?.y ?? -1,
          layerX   : e.layerX ?? -1,
          leyerY   : e.layerY ?? -1,
          clientX  : e.clientX ?? -1,
          clientY  : e.clientY ?? -1,
          pageX    : e.pageX ?? -1,
          pageY    : e.pageY ?? -1,
          x        : e.x ?? -1,
          y        : e.y ?? -1,
        },
        trgNv0  : trgNv0,
        trgNv1  : trgNv1,
        trgNv2  : trgNv2,
        trgNv3  : trgNv3,
        trgNv4  : trgNv4,
      }
    },
    
    parseEvent: async function(e, par='TR'){
      // console.log(`${fl}:parseEvent par: ${par}, e:\n`, e ?? 'NullEvent_PARAM')
      let eTrg = await this.parseEPoints(e);
      
      eTrg.btn     = (e?.originalEvent?.button??(e?.button??-1))
      
      if (e.target) {
        switch(eTrg.trgNv0.obj.nodeName){
          case par       : eTrg.objTRG = e.target;break; // evento numa td
          case ("TD")    : eTrg.objTRG = e.target;break; // evento numa td
          case ("BUTTON"): eTrg.objTRG = e.target.parentNode;break; // evento no botão
          case ("IMG")   : eTrg.objTRG = e.target.parentNode;break; // evento num IMG
          case ("I")     : eTrg.objTRG = e.target.parentNode.parentNode;break; // evento na tag <i>
          default        : console.log(`.nodeName não tratado. Verifique-se: ${eTrg.trgNv0.obj.nodeName}`);
        }
  
        eTrg.RowIndex  = eTrg.objTRG?._DT_RowIndex  ?? - 1;
        eTrg.CellIndex = eTrg.objTRG?._DT_CellIndex ?? - 1;
  
        eTrg.tr = eTrg.trgNv0.nodeName === par
                  ? (eTrg.trgNv0.obj) : eTrg.trgNv1?.nodeName??'' === par
                                        ? (eTrg.trgNv1.obj) : eTrg.trgNv2?.nodeName??'' === par
                                                              ? (eTrg.trgNv2.obj) : eTrg.trgNv3?.nodeName??'' === par
                                                                                    ? (eTrg.trgNv3.obj) : null;
        eTrg.id    = $(eTrg.tr).attr('id')??null
        eTrg.srcLVL  = null
        if (eTrg.id){
          eTrg.arrID   = eTrg.id.split(/[-_]/)
    
          eTrg.idREG   = eTrg.arrID[1]?parseInt(eTrg.arrID[1]):null
          eTrg.srcITAB = eTrg.arrID[2]?parseInt(eTrg.arrID[2]):null
          eTrg.srcITBL = eTrg.arrID[3]?parseInt(eTrg.arrID[3]):null
    
          eTrg.oIDX    = eTrg.arrID[0];
          if (eTrg.oIDX==='row') eTrg.oIDX = 0
          eTrg.srcLVL  = ((eTrg.id).substr(0,3)==='row')
                         ? 0 : ((eTrg.id).substr(0,5)==='chTbl')
                               ? parseInt(eTrg.oIDX.replace('chTbl','')) : 999
    
        }
      }
      
      eTrg.srcTbType    = (((eTrg.RowIndex??-1)>-1)||((eTrg.CellIndex?.row??-1)>-1))
                           ?'childDtTB'
                           :$(eTrg.tr).hasClass('childINFO ')
                            ?'childINFO'
                            :$(eTrg.tr).hasClass('child_TBL ')
                             ?'child_TBL'
                             :$(eTrg.tr).hasClass('child_TAB ')
                              ?'child_TAB'
                              :$(eTrg.tr).hasClass('tMaster ')
                               ?'tMaster'
                              :$(eTrg.tr).hasClass('childNONE ')
                               ?'childNONE':null
      let flx = (typeof _tbDfs !== 'undefined' );
      if (flx) flx = (_tbDfs??null );
      if (flx){
        if (_tbDfs && (_tbDfs[eTrg.srcLVL]??null)){
          eTrg.rowData = _tbDfs[eTrg.srcLVL].row(eTrg.tr).data();
          eTrg.srcDef = _tblSt[eTrg.srcLVL]
          eTrg.trgDef = eTrg.srcDef.idx_tbLst ? _tblSt[eTrg.srcDef.idx_tbLst] : eTrg.srcDef.childObj??null
        }
      }
      // console.log(`eTrg:`, eTrg)
      return eTrg
    },
  
    /**
     *
     * @param type
     * @param idREG
     * @param tLevel
     * @param e
     * @returns {Promise<*[]>}
     */
    parseParam: async function(type, idREG, tLevel, e){
      let tDF = null, trID = '', objTRG = $(''), tr = {id:'__NONE__'},
        rowData = null, p_REG = null, crIndex = null, iTAB = null, iTBL = -1;
    
      // console.log(`fl: ${fl}, type: ${type}, idREG: ${idREG}, tLevel: ${tLevel}, e:\n`, e??'NullEvent_PARAM')
    
      if (e)                 {
      
        // console.log(`e.target..nodeName ...: ${e.target.nodeName}`)
        switch(true){
          case (e.target.nodeName==="TD"):     objTRG = e.target; break; // evento numa td
          case (e.target.nodeName==="BUTTON"): objTRG = e.target.parentNode; break; // evento no botão
          case (e.target.nodeName==="I"):      objTRG = e.target.parentNode.parentNode; break; // evento na tag <i>
          case (e.target.nodeName==="IMG"):    objTRG = e.target.parentNode; break; // evento num IMG
          default: console.log(`.nodeName não tratado. Verifique-se: ${e.target.nodeName}`)
        }
        // console.log(`tLevel: ${tLevel}, type: ${type},
        //              e.target.nodeName       : ${e.target.nodeName},
        //                      .parentNode     : ${e.target.parentNode.id},
        //                      .offsetParent.id: ${e.target.offsetParent.id},
        //              e.currentTarget.nodeName: ${e.currentTarget.nodeName}`);
      
        type    = ((!type)?objTRG.id.split(/[-/_]/)[0]:type);
        tr      = objTRG.parentNode;
        crIndex = objTRG._DT_CellIndex ? objTRG._DT_CellIndex.row : (objTRG._DT_RowIndex||'rwNULL');
        trID    = (tr?.id??'').split(/[-/_]/);
        tDF     = _tbDfs[`${trID[0]}-${trID[1]}`]??_tbDfs[0]
        rowData = (tDF.context[0].json.data[crIndex]);
      
        if     ( trID[0]==='row' )            {
          console.log(`tLvl????:${trID}`)
          tLevel  = 0;
          idREG   = trID[0]==='row'?trID[1]:(trID[0].startsWith('tLvl')?trID[2]:trID[1]);
          iTAB    = null;
        }
        else if( trID[0].startsWith('tLvl') ) {
          console.log(`tLvl ... trID:${trID}`)
          tLevel  = trID[0].replace('tLvl','')
          idREG   = trID[2];
          iTAB    = trID[1];
        }
        else if( trID[0].startsWith('chTbl') ){
          console.log(`chTbl ... trID:${trID}`)
          tLevel  = trID[0].replace('chTbl','')
          idREG   = trID[1];
          iTAB    = trID[2];
        }
        else {
          console.log(`verificar identificação das variáveis... trID:${trID}`)
        }
      
        let aPAR=null;
      
        if(".TR.TD.BUTTON.I.".indexOf(e.currentTarget.nodeName)>-1){
          if (e.currentTarget.nodeName==="TR")                                  {                                                 // evento numa tr
            aPAR = (e.target.offsetParent?.id??'').split(/[-/_]/);
            console.log(`nodeName: ${e.currentTarget.nodeName}; aPAR:`, aPAR)
          }
          else if (e.currentTarget.nodeName==="TD")                             {                                                 // evento numa td
            aPAR = (e.target.parent?.parent?.id??'').split(/[-/_]/);
            console.log(`nodeName: ${e.currentTarget.nodeName}; aPAR:`, aPAR)
          }
          else if (e.currentTarget.nodeName==="BUTTON")                         {                                                 // evento numa td
            aPAR = (e.target.parent?.parent?.parent?.id??'').split(/[-/_]/);
            console.log(`nodeName: ${e.currentTarget.nodeName}; aPAR:`, aPAR)
          }
          else if (e.currentTarget.nodeName==="I")                              {                                                 // evento numa td
            aPAR = (e.target.parent?.parent?.parent?.parent?.id??'').split(/[-/_]/);
            console.log(`nodeName: ${e.currentTarget.nodeName}; aPAR:`, aPAR)
          }
          p_REG = aPAR[1]
          iTAB  = aPAR[2] ? (aPAR && (aPAR[2]??'') !== 'oID') ? aPAR && (aPAR[2]??'').replace('tb','') : null : null;
          iTBL  = aPAR[3] ? ((aPAR[3]??'') !== 'oID') ? (aPAR[3]??'').replace('tb','') : null : null;
          // console.log(`......=>> p_REG:${p_REG}, iTAB:${iTAB}, iTBL:${iTBL}`)
          if(!(iTAB)&&type.endsWith('CHILD')) iTAB = 0; //else  iTAB = null;
  
        }
        else                                                                  {
          console.log(`nodeName: ${e.currentTarget.nodeName}; aPAR:`, aPAR)
          iTAB = 0;
        }
      
        // console.log(`iTAB: ${iTAB??'NULO'}`, ', crIndex:', crIndex,'\ntDF:',tDF)
      
      }
      else if(type!=='new')  {
      
        tr      = $(`#row_${idREG}`);
        trID    = ['row', idREG]
        rowData = _tbDfs[tLevel].context[0].json.data[tr[0]._DT_RowIndex];
      
      }
    
      // console.log(
      //   `type:${type}, tLevel:${tLevel}, idREG:${idREG}, p_REG:${p_REG}, iTAB:${iTAB}, iTBL:${iTBL}`,
      //   '\nCellRowIndex:', crIndex, 'type: ',type, 'trID: ', trID,
      //   '\nobjTRG: ', objTRG,
      //   '\ntr:', tr,
      //   '\ntDF:',tDF,
      //   `\nrowData: `, rowData)
      if (rowData === 'undefined' || rowData === undefined) rowData = null
      if (p_REG === 'undefined' || p_REG === undefined) p_REG = null
      if (iTAB === 'undefined' || iTAB === undefined) iTAB = null
      if (iTBL === 'undefined' || iTBL === undefined) iTBL = null
      return [type, tLevel, idREG, rowData, p_REG, iTAB, iTBL];
    },
  
    /**
     *
     * @param multiFiles ... autoexplicativo
     * @param destFOLDER - pasta onde deve ser gravado o arquivo
     * @param tagIMG - controle onde será exibida a imagem
     * @param tagPathFileName - controle onde sera colocado o caminho e nome do arquivo p/ BD
     * @param flxReuseIMG - flag de verificação de reuso de imagem para o caso de já existir no destino
     * @param maxSize
     * @returns {Promise<void>}
     */
    sendNewImage: async function(multiFiles=false, destFOLDER, tagIMG, tagPathFileName, flxReuseIMG=false, maxSize=3072000) {
      // console.log(`\ncontroles:
      // ctlImg     :[${tagIMG??'???'}],
      // ctlFileName:[${tagPathFileName??'???'}],
      // destFOLDER :[${destFOLDER??'???'}]`)
      
      let $ctlFlNom = tagPathFileName?document.querySelector(`[id=${tagPathFileName}]`):null;
      let $ctlImage = tagIMG?         document.querySelector(`[id=${tagIMG}]`)         :null;
    
      const { value: file } = await Swal
        .fire({
          title: "<strong>Envio arquivo ao servidor</strong>",
          icon: "info",
          html: `
          <div style="width:500px">
            <input type="file" id="uploadFile" name="image"
              accept="image/*, application/pdf, application/x-pdf, application/octet-stream, .7z, .zip, .rar, .xls?, .csv, .txt, _bkp"
              ${multiFiles?'multiple':''}/>&nbsp;&nbsp;
          </div>
        `,
          showCloseButton: true,
          showCancelButton: true,
          focusConfirm: false,
          confirmButtonText: `Enviar!`,
          cancelButtonText: `Cancelar`,
          width: 800,
          preConfirm: () => {
            const fileInput = document.getElementById('uploadFile');
            if (fileInput && fileInput.files.length > 0) {
              return fileInput.files; // Retorna a lista de arquivos selecionados (para 'multiple')
            }
            else                                         {
              Swal.showValidationMessage(`Por favor, selecione pelo menos um arquivo.`);
              return false;
            }
          },
          showClass: {popup: ` animate__animated animate__fadeInLeft animate__slow `},
          hideClass: {popup: ` animate__animated animate__fadeOutRight animate__slow `},
        });
      
      if (file && file[0]) {
        if (file[0].size > maxSize) {
          alert('Tamanho máximo permitido é de 3MB!!!')
          return false
        }
      }
      
      if (file) {
        console.log(`Tamanho do arquivo enviado:`, file[0].size)
        const formData = new FormData();
        for (const f of file) {
          formData.append('image', f); // 'image' deve corresponder ao nome do campo no backend
        }
        try                   {
  
  
          const response = await fetch(
            `${HOST_URL}/api/uploadFiles?destFOLDER=${destFOLDER}`,
            {
              method: 'POST',
              body: formData,
            });
        
          if (response.ok) {
            const data = await response.json();
            console.log(`data: `, data)
            Swal.fire({
              icon: 'success',
              width: 800,
              title: 'Sucesso!',
              text:'',
              footer: `<div style="display: flex"><a href="#"><h4>${data.message??'Arquivo(s) enviado(s) com sucesso.'}</h4></a></div>`
            });
            
            // TODO: colocar o nome do arquivo no controle '#imgfile' para salvar/
            if($ctlFlNom)
              $ctlFlNom.value = `${destFOLDER}${data.files[0].fileName}`
            console.log(`ctlFileName: `, $ctlFlNom)
            
            if($ctlImage)
              $ctlImage.src = `${destFOLDER}${data.files[0].fileName}`
            console.log(`ctlImg: `, $ctlImage)
            
          }
          else             {
            const errorData = await response.json();
            // console.error(`Resposta do servidor (erro):`, errorData, 'errno:', (errorData.details[0]?.errno ?? null));
            if(flxReuseIMG && (errorData.details[0]?.errno??null)===-88202){
              // verificar se deve assumir a imagem já presente no servidor...
              await reuseImage(errorData.details[0].fileName)
            }
            else{
              Swal.fire({
                icon: 'error', width: 800, title: 'Erro!', text:'',
                footer: `<div style="display: flex"><a href="#"><h4>${(errorData?.message??'')+'<br>'+(errorData.details[0]?.message??'')}</h4></a></div>`
              });
            }
          }
        }
        catch (error)         {
          Swal.fire({
            icon: 'error',
            width: 800,
            title: 'Erro ao enviar o arquivo!',
            text:'',
            footer: `<div style="display: flex"><a href="#"><h4>${'Não foi possível conectar ao servidor.<br>Provavelmente o arquivo seja muito grande.'}</h4></a></div>`
          });
          console.error('Erro na requisição:', error);
        }
      }
    },
  
    /** exibe uma imagem em um elemento img */
    setImgEl: async function (el, imgFileName){
      el.attr('src', imgFileName)
    },
  
    validateCNPJCPF: async function(el){
      // alert('Validar o CNPJ/CPF e buscar os dados no portal BRASIL-API.')
      //https://brasilapi.com.br/api/cnpj/v1/{cnpj}
      let apiVAL;
      if(typeof el === 'string') el = $(`#${el}`);
      // <editor-fold defaultstate="collapsed" desc="... apiVAL Retorno exemplo"> //GEN-BEGIN:apiVAL Retorno exemplo
      apiVAL={
        "razao_social":"razao_social",
        "descricao_tipo_de_logradouro":"RUA","logradouro":"logradouro","numero":"999","complemento":"CASA",
        "cep":"30000000","municipio":"BELO HORIZONTE","uf":"MG","bairro":"BAIRRO",
        "cnpj":"12345678000199",
        "ddd_telefone_1":"99999999999","ddd_telefone_2":"","ddd_fax":"","email":null,
        "qsa":[],"codigo_municipio_ibge":3106200,"nome_fantasia":"","capital_social":5000,"codigo_municipio":4123,"pais":null,"porte":"MICRO EMPRESA",
        "opcao_pelo_mei":true,"descricao_porte":"","cnae_fiscal":9511800,"codigo_pais":null,"codigo_porte":1,
        "cnaes_secundarios":[
          {"codigo":6190699,"descricao":"Outras atividades de telecomunicações não especificadas anteriormente"},
        ],
        "natureza_juridica":"Empresário (Individual)","situacao_especial":"",
        "opcao_pelo_simples":true,"situacao_cadastral":2,"data_opcao_pelo_mei":"2001-01-01","data_exclusao_do_mei":null,
        "cnae_fiscal_descricao":"Reparação e manutenção de computadores e de equipamentos periféricos",
        "data_inicio_atividade":"2001-01-01","data_situacao_especial":null,"data_opcao_pelo_simples":"2001-01-01",
        "data_situacao_cadastral":"2001-01-01","nome_cidade_no_exterior":"","codigo_natureza_juridica":2135,"data_exclusao_do_simples":null,"motivo_situacao_cadastral":0,
        "ente_federativo_responsavel":"","identificador_matriz_filial":1,"qualificacao_do_responsavel":50, "descricao_situacao_cadastral":"ATIVA",
        "descricao_motivo_situacao_cadastral":"SEM MOTIVO","descricao_identificador_matriz_filial":"MATRIZ"}
      // </editor-fold>//GEN-END:apiVAL Retorno exemplo
      if (el?.val().length>11){
        apiVAL = await _db.fetchData(`https://brasilapi.com.br/api/cnpj/v1/${el.val()}`);
        if(apiVAL.descricao_situacao_cadastral!=='ATIVA'){
          // console.log(`apiVAL.descricao_situacao_cadastral: ${apiVAL.descricao_situacao_cadastral}`)
          alert(`Atenção!!!\n\nEste CNPJ está com a situação definida como\n\n${apiVAL.descricao_situacao_cadastral}\nEsta informação está no site (https://brasilapi.com.br).`)
        }
        if(apiVAL.cnpj){
          // console.log(`apiVAL:`,apiVAL)
          if ($(el).attr('id')==='cgc_cpf_cliente'){
            // console.log(`cgc_cpf_cliente apiVAL:`,apiVAL)
            $('#nom_cliente').val(apiVAL.razao_social);
            $('#end_cliente').val(`${apiVAL.descricao_tipo_de_logradouro} ${apiVAL.logradouro}`);
            $('#num_end_cliente').val(apiVAL.numero);
            $('#bai_cliente').val(apiVAL.bairro);
            $('#tel_1_cliente').val(apiVAL.ddd_telefone_1);
            $('#tel_2_cliente').val(apiVAL.ddd_telefone_2);
            $('#fax_cliente').val(apiVAL.ddd_fax);
            $('#cep_cliente').val(apiVAL.cep);
            $('#mail_cliente').val(apiVAL.email);
            $('#cod_cid_cliente option').filter(function() {
              return $(this).text() === `${apiVAL.municipio.toUpperCase()}-${apiVAL.uf.toUpperCase()}`;
              //return $(this).text().toUpperCase().indexOf(`${apiVAL.municipio.toUpperCase()}-${apiVAL.uf.toUpperCase()}`) > -1;
            }).prop('selected', true)//.trigger('change');
            $('#cod_ramo_ativ').val(-1);
            $('#Cons_Final').val(-1);
            $('#IE_Destinat').val(-1);
          }
          else if ($(el).attr('id')==='cgc_cpf_fornecedor'){
            // console.log(`cgc_cpf_fornecedor apiVAL:`,apiVAL)
            $('#nom_fornecedor').val(apiVAL.razao_social);
            $('#end_fornecedor').val(`${apiVAL.descricao_tipo_de_logradouro} ${apiVAL.logradouro}`);
            $('#num_end_fornecedor').val(apiVAL.numero);
            $('#bai_fornecedor').val(apiVAL.bairro);
            $('#tel_1_fornecedor').val(apiVAL.ddd_telefone_1);
            $('#tel_2_fornecedor').val(apiVAL.ddd_telefone_2);
            $('#fax_fornecedor').val(apiVAL.ddd_fax);
            $('#cep_fornecedor').val(apiVAL.cep);
            $('#mail_fornecedor').val(apiVAL.email);
            $('#cod_cid_fornecedor option').filter(function() {
              return $(this).text() === `${apiVAL.municipio.toUpperCase()}-${apiVAL.uf.toUpperCase()}`;
              //return $(this).text().toUpperCase().indexOf(`${apiVAL.municipio.toUpperCase()}-${apiVAL.uf.toUpperCase()}`) > -1;
            }).prop('selected', true)//.trigger('change');
            $('#cod_reg_fiscal_fornecedor').val(-1);
            $('#cod_tip_reg_fornecedor').val(-1);
          }
          else if ($(el).attr('id')==='cgc_cpf_transportador'){
            // console.log(`cgc_cpf_transportador apiVAL:`,apiVAL)
            $('#nom_transportador').val(apiVAL.razao_social);
            $('#end_transportador').val(`${apiVAL.descricao_tipo_de_logradouro} ${apiVAL.logradouro} ${apiVAL.numero}`);
          
            // $('#num_end_fornecedor').val(apiVAL.numero);
            // $('#bai_fornecedor').val(apiVAL.bairro);
            $('#tel_1_transportador').val(apiVAL.ddd_telefone_1);
            // $('#tel_2_fornecedor').val(apiVAL.ddd_telefone_2);
            // $('#fax_fornecedor').val(apiVAL.ddd_fax);
            // $('#cep_fornecedor').val(apiVAL.cep);
            // $('#mail_fornecedor').val(apiVAL.email);
            $('#cod_cidade option').filter(function() {
              return $(this).text() === `${apiVAL.municipio.toUpperCase()}-${apiVAL.uf.toUpperCase()}`;
              //return $(this).text().toUpperCase().indexOf(`${apiVAL.municipio.toUpperCase()}-${apiVAL.uf.toUpperCase()}`) > -1;
            }).prop('selected', true)//.trigger('change');
            // $('#cod_reg_fiscal_fornecedor').val(-1);
            // $('#cod_tip_reg_fornecedor').val(-1);
          }
          else{ console.log(`el não tratado em validateCNPJCPF: ${$(el).attr('id')}`)}
        }
        else{
          alert(`O CNPJ ${el.val()} não foi localizado no portal BRASIL-API. Verifique atentamente.`)
          el.val('')
        }
      }
      else if (el?.val().length===11){
        if (!(new _l.CPF).valida(el.val())){
          alert(`O CPF informado é inválido!!\nConfira.`);
          $('#cgc_cpf_fornecedor').focus();
        }
      }
      else {
        alert('Informe o CNPJ / CPF.')
      }
    },
  
    // <editor-fold defaultstate="collapsed" desc="... cookies"> //GEN-BEGIN:cookies
    _jCookie             : {
  
      /**
       * https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/Using_the_Web_Storage_API
       *
       */
      
      storAvailable: async function (type) {
        let storage;
        try {
          storage = window[type];
          const x = "__storage_test__";
          storage.setItem(x, x);
          storage.removeItem(x);
          return true;
        }
        catch (e) {
          return (
            e instanceof DOMException &&
            e.name === "QuotaExceededError" &&
            // acknowledge QuotaExceededError only if there's something already stored
            storage &&
            storage.length !== 0
          );
        }
      },
      storType     : async function(){ return ((typeof(Storage) !== "undefined")); },
      get          : async function(cname){
        let name = cname + "=";
        let ca = document.cookie.split(';');
        for(let i=0; i<ca.length; i++) {
          let c = ca[i];
          while (c.charAt(0)===' ') c = c.substring(1);
          if (c.indexOf(name) === 0) return c.substring(name.length, c.length);
        }
        return "";
      },
      set          : async function(cname, cvalue, exdays){ // exdays é o numero de dias que o cookie terá de validade
        let d = new Date();
        d.setTime(d.getTime() + (exdays*24*60*60*1000));
        let expires = "expires="+d.toUTCString();
        document.cookie = cname + "=" + cvalue + "; " + expires;
      },
      lcGet        : async function(idCHV){
        let lcKEYS;
        if (await _l._jCookie.storType()){
          lcKEYS = localStorage.getItem(idCHV);
        } else {
          lcKEYS = _l._jCookie.get(idCHV);
        }
        return lcKEYS;
      },
      lcStor       : async function(idCHV, strCHVs){
        // console.log(`idCHV: ${idCHV}, strCHVs`, strCHVs)
        if (await _l._jCookie.storType()){
          localStorage.setItem(idCHV, strCHVs);
        } else {
          await _l._jCookie.set(idCHV, strCHVs, 365);
        }
      },
      lcDele       : async function(idCHV){
        if (await _l._jCookie.storType()){
          localStorage.removeItem(idCHV);
        } else {
          await _l._jCookie.set(idCHV, 0);
        }
      }
    },
    // </editor-fold>//GEN-END:cookies
  
    // <editor-fold defaultstate="collapsed" desc="... tasks"> //GEN-BEGIN:tasks
    tasks                : {
      ajaxNULL    : async function( caller='ajaxNULL', fnc=null, tmr=100, qMAX=5 ){
        let ret = null, qATU=0, dfd = new $.Deferred();
        // <editor-fold defaultstate="collapsed" desc="... fncNULL">
        if ( fnc !== null ) {
          ret = fnc;
          setTimeout(
            function Sleep(){
              let xStt = dfd.state();
              if ( ret !== undefined )
                dfd.resolve({success:"true", msg:`ajaxNULL[fnc] Resolvido CALLED by  ${caller}`, fncRET: ret, qEXECs: qATU});
              switch( xStt ) {
                case 'pending':
                  qATU++;
                  if( qATU === qMAX ) {
                    //                  console.log(`${qATU}+ª INTERNAL MESSAGE([CALL BY: ${caller}].END TIMER...)`);
                    dfd.notify(`${qATU}+ª INTERNAL MESSAGE([CALL BY: ${caller}].END TIMER...)`);
                    dfd.reject('ajaxNULL[fnc]1.0 - sinto muito... Número de tentativas esgotado.');
                  } else {
                    //                  console.log(`ajaxNULL[NO fnc] Postergando CALLER  ${caller} - ${qATU} - ( ${((qATU*tmr)/1000)}s )`);
                    dfd.notify(`ajaxNULL[NO fnc] Postergando CALLER  ${caller} - ${qATU} - ( ${((qATU*tmr)/1000)}s )`);
                    setTimeout(Sleep, tmr);
                  }
                  break;
                case 'resolved':
                  //                console.log(qATU+'ª INTERNAL MESSAGE([CALL BY: ${caller}].RESOLVED...)');
                  dfd.resolve({success:"true", msg:`ajaxNULL[fnc] Resolvido CALL by  ${caller}`, value: ret});
                  break;
                case 'rejected':
                  //                console.log(qATU+'ª INTERNAL MESSAGE([CALL BY: ${caller}].REJECTED...)');
                  dfd.reject({success:"false", msg:"ajaxNULL[fnc] Rejeitado. Qtd tentativas estourada!!! CALL by  ${caller}", fncRET: ret, qEXECs: qATU});
                  break;
                default:
                  //                console.log("Verify Message ( ajaxNULL[fnc].Sleep dfd.state=" + dfd.state() + "...["+qATU+"] );");
                  dfd.reject("Verify Message ( ajaxNULL[fnc].Sleep dfd.state=" + dfd.state() + `...[${qATU}] );`);
              }
            }, tmr
          );
        }
          // </editor-fold>
        // <editor-fold defaultstate="collapsed" desc="... fncNOTNULL">
        else {
          setTimeout(
            function Sleep(){
              let xStt = dfd.state();
              switch( xStt ) {
                case 'pending':
                  qATU++;
                  if( qATU === qMAX ) {
                    //                  console.log(`ajaxNULL[NO fnc] Resolvido CALL:  ${caller} ..END TIMER... ${qATU}`);
                    dfd.notify(`ajaxNULL[NO fnc] Resolvido CALL:  ${caller} ..END TIMER... ${qATU}`);
                    dfd.resolve({success:"true", msg:`ajaxNULL[NO fnc] Resolvido CALL  ${caller}`, fncRET: true, qEXECS: qATU});
                  }
                  else {
                    //                  console.log(`ajaxNULL[NO fnc] Postergando CALL:  ${caller} - ${qATU}`);
                    dfd.notify(`ajaxNULL[NO fnc] Postergando CALL:  ${caller} - ${qATU}`);
                    setTimeout(Sleep, tmr);
                  }
                  break;
                case 'resolved':
                  //                console.log(`${qATU}ª INTERNAL MESSAGE([CALL:  ${caller}]..RESOLVED...)`);
                  dfd.resolve({success:"true", msg:`ajaxNULL[fnc] Resolvido CALLED by  ${caller}`, value: ret});
                  break;
                default:
                  //                console.log(`${qATU}ª INTERNAL MESSAGE([CALL:  ${caller}]..REJECTED!!!)`);
                  dfd.reject("Verify Message ( ajaxNULL[NO fnc].Sleep dfd.state=" + dfd.state() + "... );");
              }
            }, tmr
          );
        }
        // </editor-fold>
        return dfd.promise();
      },
      ajaxPromise : async function( caller='NDef', url, method='GET', data, tmrProgress=250, mxProgMsg=50 ) {
        let i = 0, dfd = new $.Deferred();
        // <editor-fold defaultstate="collapsed" desc="... chamadaAJAX">
        $.ajax(
          {url: url, data: data, type: method, dataType: 'json'}
        ).done(
          function( data ){
            // console.log( 'fl: ${_f.fl}fl: ${_f.fl}._l.tasks.ajaxPromise().done():', data );
            dfd.notify(`ajaxPromisse[CALL by ${caller}].done(data.success=${data.success})`);
            // console.log(`ajaxPromisse[CALL by ${caller}].done(data.success=${data.success})`);
            if ( ( "true,TRUE,ok,OK,1" ).indexOf( data.success ) > -1 ) {
              dfd.resolve( data );
            } else {
              dfd.reject( data );
            }
          }
        ).fail(
          function( _XMLHttpRequest, textStatus, errorThrown ) {
            //          console.log('ajaxPromise.fail(data.success=false)');
            dfd.reject( 'ajaxPromise.fail: '+JSON.stringify(textStatus) );
          }
        );
        // </editor-fold>
        // <editor-fold defaultstate="collapsed" desc="... controlaNOTIFICAÇÕES">
        setTimeout(
          function Sleep() {
            let xStt = dfd.state();
            switch (xStt){
              case 'pending':
                i++;
                if ( i === mxProgMsg ){
                  //                console.log(i+'ª ajaxPromise{setTimeout}([CALL BY: ${caller}]..END TIMER...)');
                  dfd.notify(i+'ª ajaxPromise{setTimeout}([CALL BY: ${caller}]..END TIMER...)');
                  dfd.reject( {success: false, msg: 'Sinto muito... Número de tentativas esgotado.'} );
                }
                else {
                  //                console.log(i+'ª ajaxPromise{setTimeout}([CALL BY: ${caller}]..PENDING...)( '+(i*(tmrProgress/1000))+'s )');
                  dfd.notify(i+'ª ajaxPromise{setTimeout}([CALL BY: ${caller}]..PENDING...)( '+(i*(tmrProgress/1000))+'s )');
                  setTimeout( Sleep, tmrProgress );
                }
                break;
              case 'resolved':
                //              console.log(i+'ª ajaxPromise{setTimeout}([CALL BY: ${caller}]..RESOLVED...)');
                dfd.resolve( data );
                break;
              case 'rejected':
                //              console.log(i+'ª ajaxPromise{setTimeout}([CALL BY: ${caller}]..REJECTED...)');
                dfd.reject( "Solicitação rejeitada pelo servidor..." );
                break;
              default:
                //              console.log( "Verify Message ( Sleep dfd.state="+dfd.state()+"... );" );
                dfd.reject( "Verify Message ( Sleep dfd.state="+dfd.state()+"... );" );
            }
          }, tmrProgress );
        // </editor-fold>
        return dfd.promise();
      },
      ajaxSave    : async function( type, urlSave, data ){
        type = ((type === 'del')||(type === 'DEL')
                ? 'DELETE'
                : ((type === 'edt')||(type === 'EDT')
                   ? 'PUT'
                   : ((type === 'add')||(type === 'ADD')||(type === 'new')||(type === 'NEW')
                      ? 'POST'
                      : type ?? 'NONE')))
        // console.log(`saveData... urlSave: ${urlSave}, type: ${type}, data:`, data);
        return $.ajax({ url: urlSave, type: type, data: data, dataType: 'json' })
         .then(data => { return data; })
         .fail(err  => {
           console.log('err...',err)
           return err;
         })
      }
    },
    // </editor-fold>//GEN-END:tasks
    
    // <editor-fold defaultstate="collapsed" desc="... TOAST"> //GEN-BEGIN:TOAST
    toast :{
  
      /**
       * @param title
       * @param msgType - 'success'|'info'|'warning'|'error'
       * @param body
       * @param image          //'image path' / {src: 'imagePath', height: 'NNpx', alt: 'imageAlt'}
       * @param icon           //'icone fa fa
       * @param autohide
       * @param delay
       * @param fncClick
       * @param fncCloseClick
       */
      addToastBaloonMessage: function(title, msgType='success', body, image, icon, autohide=true, delay=10000, fncClick=null, fncCloseClick=null){
        let toastFN = (msgType==='success' ? toastr.success : (msgType==='warning' ? toastr.warning :(msgType==='error' ? toastr.error : toastr.info)))
        toastFN(
          body??`<div><img src="${image??'./dist/img/avanone.png'}" class="img-size-50 mr-3 img-circle" alt=""/></div>`,
          title,
          {
            "autohide"         : autohide,
            "closeButton"      : true,
            "delay"            : delay,
            "fade"             : '',
            "icon"             : image ? `<div><img src="${image ?? '/admin/dist/img/avanone.png'}" class="img-size-50 mr-3 img-circle" alt=""/></div>` : 'fa fa-trash',
            "image"            : 'user.avatar',
            "imageAlt"         : 'user.nom_usu',
            "imageHeight"      : '20',
            "newestOnTop"      : true,
            "onclick"          : fncClick,     //function () {alert('You can perform some custom action after a toast goes away');},
            "onCloseClick"     : fncCloseClick,//function () {alert('You can perform some custom action when the close button is clicked');},
            "progressBar"      : false,
            "rtl"              : false,
            "positionClass"    : "toast-bottom-right",
            "preventDuplicates": false,
            "showDuration"     : 300,
            "hideDuration"     : 1000,
            "timeOut"          : 15000,
            "extendedTimeOut"  : 1000,
            "showEasing"       : "swing",
            "hideEasing"       : "linear",
            "showMethod"       : "fadeIn",
            "hideMethod"       : "fadeOut",
          }
        )
      },
      
    },
    // </editor-fold>//GEN-END:TOAST
    
    // <editor-fold defaultstate="collapsed" desc="... SWALL"> //GEN-BEGIN:SWALL
    swall :{
      addSwallDialog: function(title, body, footer, icon, width, position='center', timer=3000){
        Swal
          .fire({
            title: title,
            text: '',
            html: body??'',
            position: position,
            width: width,
            footer: footer ? `<div style="display: flex"><a href="#"><h4>${footer??''}</h4></a></div>`: null,
            timer: timer,
            timerProgressBar: true,
            showConfirmButton: false
          })
          .then( (result) => {
            if (result.dismiss === Swal.DismissReason.timer) {
              // Insira aqui a função para redirecionar ou atualizar a página
            }
          })
      },
      
      /**
       * @param title  - Título da mensagem
       * @param text
       * @param html
       * @param icon   - Tipo de Ícone da mensagem ['success', 'error', 'warning', 'info', 'question]
       * @param footer - Texto para o rodapé da mensagem
       * @param width
       * @param position
       */
      addSwallMessage      : function(title, text='', html, footer, icon='warning', width=900, position='center'){
        Swal.fire({
          title: title??appKEY,
          text : text,
          html: html??'<div style="background:red;"><br><br>Adicionar Mensagem!<br><br><bold><br><br>Informe ao desenvolvedor.<br><br><br></bold></div>',
          icon,
          width,
          position: position,
          footer: footer ? `<div style="display: flex"><a href="#"><h4>${footer??''}</h4></a></div>`: null,
        });
      },
      
      /**
       * config array{} - configuração da execução da função:
       *{
       *    method         // 'STR' => 'POST','GET','PUT','DEL';
       *    url            // 'STR' => url para execução;
       *    start_question // 'STR' => questionamento inicial;
       *    button_text_OK // 'STR' => texto do botão Ok;
       *    button_text_KO // 'STR' => texto do botão Cancel;
       *    dialog____icon // 'STR' => 'question','warning','danger','','' todo:verificar os demais;
       *    dialog___width // 'num' => largura do dialog: Padrão 800px;
       *    dialog___title // 'STR' => Título para o dialog inicial: Padrão: 'Confirma a execução?';
       *    action_TitleOK // 'STR' => título para a mensagem de retorno OK da confirmação: Padrão: 'A ação foi executada!';
       *    action_Text_OK // 'STR' => mensagem de texto para retorno OK da confirmação;
       *    action_TitleKO // 'STR' => título para a mensagem de retorno KO da confirmação: Padrão: 'Erro interno!';
       *    action_Text_KO // 'STR' => mensagem de texto para retorno KO da confirmação: Padrão: 'Não foi possível executar a solicitação!<br>Informe o desenvolvedor.';
       *    action_TitleKO // 'STR' => título para a mensagem de retorno ERRO da confirmação: Padrão: appKEY;
       *    action_Text_ER // 'STR' => mensagem de texto para retorno ERRO da confirmação: Padrão: 'Mensagem de erro não definida. Informe ao desenvolvedor<br><br>Log gravado.';
       *    action_TitleKO // 'STR' => título para a mensagem de retorno na negação: Padrão: 'Procedimento cancelado!';
       *    action_Text_NO // 'STR' => mensagem de texto para retorno na negação: Padrão: 'As informações permanecem como estavam!';
       *    message_on_end // boolean => exibir mensagem ao finalizar a execução: Padrão: TRUE;
       *}
       * arrData           // array => dados para a execução da ação;
       * timer             // 'num' => tempo de espera: Padrão: 10 segundos;
       * @returns {Promise<void>}
       */
      swallQuestionExecute    : async function(config, arrData){
        let pvSTR = 'swallQuestionExecute', nERR = 987111;
        console.log(`fl:${fl}, config: ${config}, arrData:`, arrData)
        const swalAction = Swal.mixin({
          customClass: {confirmButton: "btn btn-success", cancelButton: "btn btn-danger"},
          buttonsStyling: false
        });
  
        swalAction
          .fire({
            title            : config.dialog___title??`Confirma a execução?`,
            html             : `<a href='#'><h4>${config.start_question}</h4></a>`,
            icon             : config.dialog____icon??'question',
            position         : 'center',
            width            : config.dialog___width??800,
            showCancelButton : true,
            confirmButtonText: `Sim.<br><br>${config.button_text_OK}`,
            cancelButtonText : `Não!!!<br><br>${config.button_text_KO}!`,
            reverseButtons   : true,
            timer            : timer??10000,
            timerProgressBar : true
          })
          .then(async (action) => {
            let actionOK = action.isConfirmed;
            if (!actionOK) actionOK = (action.dismiss === Swal.DismissReason.timer)
            if (actionOK)                                          {
              return await _l
                .tasks.ajaxSave(config.method, config.url, arrData)
                .then( () => {
                  if(config.message_on_end??true){
                    swalAction.fire({
                      title: config.action_TitleOK??"Ação foi executada!",
                      width: 800,
                      html : `<h4><a href='#'>${config.action_Text_OK}</a></h4>`,
                      icon : "success"
                    });
                  }
                  else                           {
                    swalAction.fire({
                      title: config.action_TitleKO??"Erro interno!",
                      width: 800,
                      html : `<h4><a href='#'>${config.action_Text_KO??'Não foi possível executar a solicitação!<br>Informe o desenvolvedor.'}</a></h4>`,
                      icon : "info"
                    });
              
                  }
                })
                .catch( objCatch => {
                  // console.log('objCatch:,', objCatch)
                  swalAction.fire({
                    title: config.action_TitleER??appKEY,
                    html : `<div style="background:red;"><br><br>${config.action_TextER??'Mensagem de erro não definida. Informe ao desenvolvedor<br><br>Log gravado.'}<br><br><br></bold></div>`,
                    text : '',
                    width: 900,
                    icon : "error",
                  });
                  return false;
                })
            }
            else if (action.dismiss === Swal.DismissReason.cancel) {
              swalAction.fire({
                title: config.action_TitleKO??`Procedimento cancelado!`,
                html : `<a href='#'><h4>${config.action_Text_NO??'As informações permanecem como estavam!'}</h4></a>`,
                text : '',
                width: 800,
                icon : "info",
              });
              return false;
            }
          });
        
      },
      swallWizardDeleteRecord : async function(url, arrData, method){
        // console.log(`fl:${fl}, url: ${url}, method: ${method}, tLevel: ${tLevel}, arrData:`, arrData)
        const swalAction = Swal.mixin({
          customClass: {confirmButton: "btn btn-success", cancelButton: "btn btn-danger"},
          buttonsStyling: false
        });
        
        let endMsg = url.indexOf('&endMsg');//endMsg={Ok:0, kO:1};
        if (endMsg>-1) endMsg = eval(url.substr(endMsg+1, url.indexOf('}', endMsg)))
        swalAction
          .fire({
            title            : "Tem certeza disso?",
            html             : "<a href='#'><h4>Você está prestes a remover uma informação na base de dados!</h4></a>",
            text             : "",
            icon             : "warning",
            width            : 800,
            showCancelButton : true,
            confirmButtonText: "Sim.<br><br>Confirmar a REMOÇÃO!",
            cancelButtonText : "Não!!!<br><br>CANCELAR a solicitação!",
            reverseButtons   : true
          })
          .then(async (action) => {
            if (action.isConfirmed) {
              return await _l
                .tasks.ajaxSave(method, url, arrData)
                .then( (objThen) => {
                  console.log(`objThen:`, objThen)
                  if(endMsg?.Ok??true){
                    swalAction.fire({
                      title: "Removido!",
                      width: 800,
                      html : "<h4><a href='#'>As informações foram removidas!!</a></h4>",
                      icon : "success"
                    });
                  }
                  else                {
                    swalAction.fire({
                      title: "Erro interno!",
                      width: 800,
                      html : "<h4><a href='#'>Não foi possível executar a solicitação!<br>Informe ao desenvolvedor.</a></h4>",
                      icon : "info"
                    });
                    
                  }
                })
                .catch( objCatch => {
                  // console.log('objCatch:,', objCatch)
                  swalAction.fire({
                    title: appKEY,
                    text : '',
                    html : '<div style="background:red;"><br><br>Erro!... Rota não localizada!<br><br><bold>Solicitação gravada em log.<br><br>Informe ao desenvolvedor.<br><br><br></bold></div>',
                    width: 900,
                    icon : "error",
                  });
                  return false;
                })
            }
            else if (action.dismiss === Swal.DismissReason.cancel) {
              swalAction.fire({
                title: "Procedimento cancelado!",
                html : "<a href='#'><h4>As informações permanecem como estavam!</h4></a>",
                text : '',
                width: 800,
                icon : "info",
              });
              return false;
            }
          });
        // return;
      },
  
      /**
       * ESTA FUNÇÃO ESTÁ SEM USO
       * @param obj2Config
       * @returns {Promise<void>}
       */
      swallWizardAtribuirScanner : async function(obj2Config){
        console.log(`swallAtribuirScanner:`, obj2Config)
        // PASSO 1: Exibe o aviso do scanner atrelado à máquina
        Swal
          .fire({
            title: 'Scanner Detectado!',
            text: `Deseja autorizar o scanner de SN: ${obj2Config.snu} para uso na máquina "${obj2Config.maquina}"?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sim, autorizar!',
            cancelButtonText: 'Não, recusar',
            allowOutsideClick: false,
            allowEscapeKey: false
          })
          .then((result) => {
            if (result.isConfirmed) {
              solicitarNomeScanner();
            } else if (result.dismiss === Swal.DismissReason.cancel || result.dismiss === Swal.DismissReason.close) {
              notificarNegacao();
            }
          });
  
        // PASSO 2: Pede a descrição do scanner mantendo a estrutura aninhada
        function solicitarNomeScanner() {
          Swal
            .fire({
              title: 'Nome do Scanner',
              input: 'text',
              inputLabel: `Digite uma descrição para o scanner na máquina ${obj2Config.maquina}:`,
              inputValue: 'Scanner01',
              showCancelButton: true,
              cancelButtonText: 'Cancelar',
              allowOutsideClick: false,
              allowEscapeKey: false,
              inputValidator: (value) => {
                if (!value) {
                  return 'Você precisa digitar um nome!';
                }
              },
              showLoaderOnConfirm: true,
              preConfirm: async (nomeDigitado) => {
          
                // Monta o payload final respeitando estritamente a nova estrutura
                const payloadEnvio = {...obj2Config,
                  auth: true,
                  nom: nomeDigitado
                };
    
                /** gravar a autorização na base de dados */
                await
                  fetch(`${HOST_URL}/api/scanner_AUTORIZA/${payloadEnvio.vid}/${payloadEnvio.pid}/${payloadEnvio.snu}/${payloadEnvio.nom}/${payloadEnvio.maquina}`)
                    .then( data => {
                      console.log(`data pós autorização no bd:`, data)
                      if (data.ok) {
                        payloadEnvio.auth = true;
                        return payloadEnvio;
                      } else {
                        Swal.showValidationMessage(`Erro no banco: ${data.error}`);
                        return false;
                      }
                    } )
                    .catch( err => {
                      console.log(`scanner_AUTORIZA com erro:`, err)
                    } )
                /*
                // Envia para o servidor via Socket.io
                socket.emit('solicitar_autorizacao_scanner', payloadEnvio);
          
                // Aguarda confirmação do banco de dados em tempo real
                return new Promise((resolve) => {
                  socket.once('resultado_salvamento', (resposta) => {
                    if (resposta.success) {
                      resolve(resposta);
                    } else {
                      Swal.showValidationMessage(`Erro no banco: ${resposta.error}`);
                      resolve(false);
                    }
                  });
                });
  */
              }
            })
            .then((result) => {
            if (result.dismiss === Swal.DismissReason.cancel) {
              notificarNegacao();
            }
          });
        }
  
        // AÇÃO DE NEGAÇÃO: Envia a estrutura atualizada informando a rejeição
        function notificarNegacao() {
          socket.emit('scanner_recusado', obj2Config);
          Swal.fire({
            title: 'Recusado',
            text: `A autorização do scanner para a máquina ${obj2Config.maquina} foi negada.`,
            icon: 'error'
          });
        }
  
        // OUVINTE GLOBAL: Quando o servidor terminar de processar o banco de dados
        socket.on('scannerAtualizado', (data) => {
          Swal.fire({
            title: 'Sucesso!',
            text: `Scanner "${data.nom}" vinculado à máquina "${data.maquina}" com sucesso!`,
            icon: 'success'
          });
          console.log('Objeto final gravado e recebido do Socket:', data);
        });
  
      },
      
      swallWizardSendMessage: async function(to){
        // Configura o Wizard com SweetAlert2
        console.log(`Enviar mensagem para: ${to}`)
        const swalWizard = Swal.mixin({
          confirmButtonText: 'Avançar &rarr;',
          showCancelButton: true,
          cancelButtonText: 'Cancelar',
          progressSteps: ['1', '2']
        });
        if( !to ){
          console.log(`Informar destinatário: ${to}`)
          // Passo 1: Digitar o ID do destinatário
          let {value: destinatario} = await swalWizard.fire({
            title           : 'Passo 1: Destinatário',
            input           : 'text',
            inputLabel      : 'Digite o ID do usuário que receberá a mensagem:',
            inputPlaceholder: 'Ex: usuario456',
            inputValidator  : (value) => {
              if( !value) return 'Você precisa digitar um ID!';
            }
          });
        }
        else destinatario = to
  
        if (!destinatario) return; // Se cancelou no passo 1
        
        // Passo 2: Digitar a mensagem
        console.log(`Informar a mensagem para: ${destinatario}`)
        const { value: mensagem } = await swalWizard.fire({
          title: 'Passo 2: Mensagem',
          input: 'textarea',
          inputLabel: 'Digite sua mensagem:',
          inputPlaceholder: 'Sua mensagem aqui...',
          inputValidator: (value) => {
            if (!value) return 'A mensagem não pode ser vazia!';
          }
        });
  
        if (mensagem) {
          console.log(`Enviar a mensagem...`)
          // Envia via Socket.io
          destinatario = `sktRoom_USER_${destinatario}`;
          let payload = { remetente: userId, destinatario: destinatario, message: mensagem },
            url = `${HOST_URL}/api/socketMsgToUSER`;
  
          await fetch(url, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(payload)
          })
            .then((ret)=>{console.log(`ret do fetch:`, ret)})
          
          // Feedback de sucesso
          Swal.fire({
            icon: 'success',
            title: 'Mensagem enviada!',
            text: `Sua mensagem foi enviada para ${destinatario}.`
          });
          
        }
        
      },
  
      swallTransferirPecaEntreMontagens: async function(peca){
      
    
      },
    },
    // </editor-fold>//GEN-END:SWALL
    
    registry: {
      
      /*
       gravarConfiguracao('IdUsuario', '12345')
       .then(valor => console.log(`Retorno em gravarConfiguracao:`, valor))
       .catch(err => console.error(`Erro em gravarConfiguracao:`, valor))
       */
      set: function(pathKEY, keyName, valueName) {
        const { exec } = require('child_process');
        return new Promise((resolve, reject) => {
          // Caminho da sua aplicação no registro
          // SAMPLE: pathKEY = 'HKCU\\Software\\MeuAppNode\\Configuracoes';
          const comando = `reg add "${pathKEY}" /v "${keyName}" /t REG_SZ /d "${valueName}" /f`;
          
          exec(comando, (erro) => {
            if (erro) return reject(erro);
            resolve('Configuração salva com sucesso!');
          });
        });
      },
  
      /*
       lerConfiguracao('IdUsuario')
       .then(valor => console.log(`Retorno em lerConfiguracao:`, valor))
       .catch(err => console.error(`Erro em lerConfiguracao:`, valor))
       */
      get: async function(pathKEY, valueName) {
        const { exec } = require('child_process');
        return new Promise((resolve, reject) => {
          // SAMPLE: pathKEY   = "HKCU\\Software\\Microsoft\\Windows\\Shell\\Associations\\UrlAssociations\\http\\UserChoice"
          //       : valueName = "ProgId";
          const comando = `reg query "${pathKEY}" /v ${valueName}`;
          
          exec(comando, (erro, stdout) => {
            if (erro) return reject(erro);
            
            // Filtra o ProgId da resposta
            const match = stdout.match(`/${valueName}\s+REG_SZ\s+(.+)/`);
            if (match && match[1]) {
              resolve(match[1].trim());
            } else {
              reject(new Error('Chave não encontrada.'));
            }
          });
        });
      },
  
    },
  };
// </editor-fold>//GEN-END:_l

/*(function( $ ) {
  /!**
   Based in: http://duckranger.com/2012/06/pretty-file-input-field-in-bootstrap/ <br>
   Version: 0.0.3 - Compatibility with: Bootstrap 3.2.0 and jQuery 2.1.1<br>
   Use: <input class="nice_file_field" type="file"
          data-label="Choose Document"
          data-image="id do controle imagem"
          data-text="id do controle txt"><br>
   <script> $(".nice_file_field").niceFileField(); </script>
   *!/
  $.fn.niceFileField = function() {
    this.each(function(index, file_field) {
      // captura das definições vindas dos tributos do campo...
      var label = file_field.attr("data-label") || "Selecione o arquivo!";
      var img = file_field.attr("data-image") || null;
      var txt = file_field.attr("data-text") || null;
      
      var $iFL = file_field, $iMG, $tXT;
      
      file_field = $(file_field);
      
      $iMG = img?document.querySelector(`[id=${img}]`):null;
      $tXT = txt?document.querySelector(`[id=${txt}]`):null;
      
      file_field.css({"display": "none"});
      
      let nice_file_block_text  = `
      <div class="input-group nice_file_block">
        <input type="text" class="form-control">
        <span class="input-group-btn">
          <button class="btn btn-default nice_file_field_button" type="button">${label}</button>
        </span>
      </div>`;
      
      file_field.before(nice_file_block_text);
      
      var nice_file_field_button = file_field.parent().find(".nice_file_field_button");
      var nice_file_block_element = file_field.parent().find(".nice_file_block");
      
      nice_file_field_button.on("click", function(){ file_field.click(); } );
      
      file_field.on('change', function(){
        if (img){
          var fReader = new FileReader();
          fReader.readAsDataURL($iFL.files[0]);
          fReader.onloadend = function(){ $iMG.src = fReader.result; }
        }
        if (txt) $tXT.value = `${cfg.fldrProdutoImg}${$iFL.files[0].name}`;
        
        nice_file_block_element.find("input").val($iFL.files[0].name);
      });
      
    });
  };
})( jQuery );*/
