<!-- Notifications Dropdown Menu -->
'use strict'
var
  notesCount0 = $( '#noteCountALL0' )[0],
  noteLst = $( '#lstNotes' ),
  _note = {
    add     : function(oNotes, jKey){
      if( !oNotes) return 0;
      let iType = `fas fa-${(jKey === 'message'
                             ? "envelope"
                             : (jKey === 'request'
                                ? "users"
                                : (jKey === 'report'
                                   ? "file"
                                   : (jKey === 'agenda'
                                      ? 'tasks'//'th-list'//
                                      : 'question'))))} mr-2`;
      noteLst
        .append('<div class="dropdown-divider"></div>')
        .append(
          $('<div/>')
            .append(
              $(`<a/>`,{id:`note_${oNotes.id}_a`, href:"#", class:"dropdown-item"})
                .append(
                  $(`<i/>`,{class: iType, text: `${oNotes.length} ${jKey} ${oNotes.tmr??''}`})
                )
            )
            .on('click', function(){ alert(`alert... ${jKey}`) })
        )
      ;
      return oNotes.length;
    },
    del     : function(noteID)      {
      var el = $('#note_' + noteID);
      if(el.length){
        el.remove();
        notesCount0.innerHTML = parseInt(notesCount0.innerHTML ?? 0) - 1;
        $( '#noteCountALL1' )[0].innerHTML = parseInt(notesCount0.innerHTML ?? 0) - 1;
      }
    },
    makeMenu: function()            {
      fetch(`/api/LstUserNotes_GET?arrDt=0`)
        .then(response => response.json())
        .then(json => {
          noteLst
            .empty()
            .append(`<span class="dropdown-item dropdown-header"><span id="noteCountALL1">0</span> Notificações</span>`)
          for(const jKey in json){
            if(json.hasOwnProperty(jKey)){
              if(jKey!=='success'){
                let nCnt = this.add(json[jKey], jKey),
                  elCount = $( '#noteCountALL1' )[0];
                notesCount0.innerHTML = parseInt(notesCount0.innerHTML ?? 0) + nCnt;
                elCount.innerHTML = parseInt(elCount.innerHTML ?? 0) + nCnt;
              }
            }
          }
          noteLst.append(`<div class="dropdown-divider"></div>`);
        })
    },
    makeList: function(type=null)   {
      alert(`Exibir a lista de notificações do tipo ${(type??'').toUpperCase()}`);
    },
  };

// <editor-fold defaultstate="collapsed" desc="... socketIO"> //GEN-BEGIN:socketIO
socket.on('info_Notification_OK', function(payload){
  _l.toast.addToastBaloonMessage(
    'Notificação ao usuário',
    'success',
    `${payload.user.nom_usu.toUpperCase()}... nova notificação recebida.`,
    payload.user.avatar,
    null,
    true,
    5000
  );
  _note.add(payload);
  _note.makeList();
});
// </editor-fold>//GEN-END:socketIO

_note.makeMenu();
