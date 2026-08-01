<!-- Messages Dropdown Menu -->
'use strict'
let usrCount = $( '#usersCount' )[0],
  usrLst = $( '#lstUsers' ),
  _usr={
    add     : function(oUsr)   {
      if( !oUsr) return;
      if($('#usr_' + oUsr.cod_usu).length === 0){
        usrLst
          .append(
            $('<a/>', {id: `usr_${oUsr.cod_usu}`, href: "#", class: "dropdown-item"})
              .on('click', async ()=> { await _l.swall.swallWizardSendMessage(oUsr.cod_usu) })
              .append($('<div/>', {class: "media"})
                .append($('<img/>', {
                  id   : `user-img3-${oUsr.cod_usu}`,
                  class: "img-size-50 mr-3 img-circle",
                  alt: `${oUsr.nom_usu}`,
                  src: `./${oUsr.avatar}`
                }))
                .append($('<div/>', {class: "media-body"})
                  .append($(`<h3 class="dropdown-item-title">${oUsr.nom_usu}</h3>`)
                    .append($('<span/>', {class: "float-right text-sm text-danger"})
                      .append($('<i/>', {class: "fas fa-star"}))
                    ).append($('<span/>', {class: "float-right text-sm text-warning"})
                      .append($('<i/>', {class: "fas fa-star"}))
                    ))
                  .append($('<p/>', {class: "text-sm"}).innerHTML = oUsr.msg_usr ?? "On-Line agora...")
                  .append($('<p>', {class: "text-sm text-muted"})
                    .append($('<i/>', {class: "far fa-clock mr-1"}))
                    .append(`Login em: ${oUsr.dt}`))))
              .append($('<div/>', {class: "dropdown-divider"})));
        usrCount.innerHTML = parseInt(usrCount.innerHTML ?? 0) + 1;
      }
    },
    del     : function(userID) {
      let el = $('#usr_' + userID);
      if(el.length){
        el.remove();
        usrCount.innerHTML = parseInt(usrCount.innerHTML ?? 0) - 1;
      }
    },
    makeList: function()       {
      fetch(`/api/LstUsersSESS_GET?arrDt=0`)
        .then(response => response.json())
        .then(json => {
          for(const jKey in json){
            if(json.hasOwnProperty(jKey)){
              if(jKey!=='success') _usr.add(json[jKey]);
            }
          }
        })
    },
    showMessageLogon: function(title,type,msg,avatar){
      _l.toast.addToastBaloonMessage(title,type,msg,avatar,null,true,5000);
    }
  };

// <editor-fold defaultstate="collapsed" desc="... socketIO"> //GEN-BEGIN:socketIO
socket.on('info_Connect_OK', function(user){
  _usr.showMessageLogon(
    'Acesso de usuário - [info_Connect_OK]',
    'success',
    `${user.nom_usu.toUpperCase()} efetuou logon no sistema.`,
    user.avatar
  );
  _usr.add(user);
  _usr.makeList();
});

socket.on('info_Connect_KO', function(user){
  _usr.showMessageLogon(
    'Tentativa de logon',
    'error',
    `O usuário:${user.email.toUpperCase()}<br>IP:${user.ip}<br><br>\n\nefetuou tentativa de logon no sistema.`,
    './admin/dist/img/avanone.png'
  )
});

socket.on('info_Disconnect', function(user){
  _usr.showMessageLogon(
    'Saída de usuário',
    'warning',
    `${user.nom_usu.toUpperCase()} efetuou logoff.`,
    user.avatar
  )
  _usr.del(user.cod_usu);
});

socket.on('socketMsgToUSER', (data) => {
  _l.swall.addSwallDialog(
    `Nova mensagem de ${data.remetente}`,
    `<div style="background-color: #babaca">${data.message}</div>`,
    `<a href="#" onclick="_l.swall.swallWizardSendMessage(${data.remetente});"> Responder </a>`,
    'info', 900, 'top-end', 30000);
});
// </editor-fold>//GEN-END:socketIO

_usr.makeList();
