<!-- >>> card_Info000.js -->
$(document).ready(async function(){
  await fetch(`/api/INFO_HOME`)
    .then(response => response.json())
    .then(data => {
      // Card 'Colaboradores'
      $('#funcTotal').empty().append(data[0].funcTotal??11)
      $('#funcAusentes').empty().append(data[0].funcAusentes??1)
      $('#funcFerias').empty().append(data[0].funcFerias??2)
      $('#users-total').empty().append(data[0].nrusers??999)
      
      // Card 'Projetos'
      $('#projTotal').empty().append(data[0].nrpcpprojects??0)
      $('#projEmAnd').empty().append(data[0].projEmAnd??0)
      $('#projParados').empty().append(data[0].projParados??0)
      
      // Card 'Estoque'
      $('#estoqTotal').empty().append(data[0].estoqTotal??0)
      $('#estoqFalta').empty().append(data[0].estoqFalta??0)
      $('#estoqCritico').empty().append(data[0].estoqCritico??0)
    })
});
<!-- card_Info000.js <<< -->
