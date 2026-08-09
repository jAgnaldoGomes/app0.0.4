
/* eslint-disable camelcase */
(async function ($) {
  
  'use strict'
  if(!appKEY) return;
  // <editor-fold defaultstate="collapsed" desc="... variáveis"> //GEN-BEGIN:variáveis
  var
    $body        = $('body'),
    $sidebar     = $('.control-sidebar'),
    $container   = $('<div />', {class: 'p-3 control-sidebar-content'}),
    __uzopMpCort = JSON.parse(await _l._jCookie.lcGet(`telaMapaCorte`))
  ;
  console.log(`__uzopMpCort:`, __uzopMpCort)
  if (!(__uzopMpCort??null)) __uzopMpCort = {
    dark_mode:false,
    layout_navbar_fixed:true,
    dropdown_legacy:true,
    border_bottom_0:true,
    sidebar_collapse:false,
    layout_fixed:true,
    sidebar_mini:true,
    sidebar_mini_md:false,
    sidebar_mini_xs:false,
    flat_sidebar:true,
    legacy_sidebar: true,
    compact_sidebar:true,
    child_indent_sidebar:true,
    child_hide_sidebar:true,
    no_expand_sidebar:false,
    footer_fixed:true,
    text_sm_body:true,
    text_sm_header:true,
    text_sm_brand:true,
    text_sm_sidebar:true,
    text_sm_footer:true,
    navbar_variant_color:'bg-success',
    sidebar_dark_color:'bg-secondary',
    accent_color_class:'bg-primary',
    brand_variant:'bg-black',
  }
  // </editor-fold>//GEN-END:variáveis
  
  // <editor-fold defaultstate="collapsed" desc="... capture definitions"> //GEN-BEGIN:capture definitions
  // if(__uzopMpCort.dark_mode??false)                   { $body.addClass('dark-mode') }
  // if(__uzopMpCort.layout_navbar_fixed??true)          { $body.addClass('layout-navbar-fixed') }
  // if(__uzopMpCort.dropdown_legacy??true)              { $mainheader.addClass('dropdown-legacy') }
  // if(__uzopMpCort.border_bottom_0??true)              { $mainheader.addClass('border-bottom-0') }
  // if(__uzopMpCort.sidebar_collapse??false)            { $body.addClass('sidebar-collapse') }
  // if(__uzopMpCort.layout_fixed??true)                 { $body.addClass('layout-fixed') }
  // if(__uzopMpCort.sidebar_mini??true)                 { $body.addClass('sidebar-mini') }
  // if(__uzopMpCort.sidebar_mini_md??false)             { $body.addClass('sidebar-mini-md') }
  // if(__uzopMpCort.sidebar_mini_xs??false)             { $body.addClass('sidebar-mini-xs') }
  // if(__uzopMpCort.flat_sidebar??true)                 { $navsidebar.addClass('nav-flat') }
  // if(__uzopMpCort.legacy_sidebar??true)               { $navsidebar.addClass('nav-legacy') }
  // if(__uzopMpCort.compact_sidebar??true)              { $navsidebar.addClass('nav-compact') }
  // if(__uzopMpCort.child_indent_sidebar??true)         { $navsidebar.addClass('nav-child-indent') }
  // if(__uzopMpCort.child_hide_sidebar??true)           { $navsidebar.addClass('nav-collapse-hide-child')} //*
  // if(__uzopMpCort.no_expand_sidebar??true)            { $mainsidebar.addClass('sidebar-no-expand')} //*
  // if(__uzopMpCort.footer_fixed??true)                 { $body.addClass('layout-footer-fixed')}
  // if(__uzopMpCort.text_sm_body??true)                 { $body.addClass('text-sm')}
  // if(__uzopMpCort.text_sm_header??true)               { $mainheader.addClass('text-sm')}
  // if(__uzopMpCort.text_sm_brand??true)                { $logo.addClass('text-sm')}
  // if(__uzopMpCort.text_sm_sidebar??true)              { $navsidebar.addClass('text-sm')}
  // if(__uzopMpCort.text_sm_footer??true)               { $mainfooter.addClass('text-sm')}
  //
  // if(__uzopMpCort.navbar_variant_color??'bg-success') { $mainheader.addClass('navbar-dark').addClass(__uzopMpCort.navbar_variant_color)}
  //
  // if(__uzopMpCort.sidebar_dark_color??'bg-primary')   { $body.addClass(__uzopMpCort.sidebar_dark_color)}
  // if(__uzopMpCort.accent_color_class??'bg-orange')    { $body.addClass(__uzopMpCort.accent_color_class)}
  // if(__uzopMpCort.brand_variant??'bg-primary')        { $logo.addClass(__uzopMpCort.brand_variant)}
  // </editor-fold>//GEN-END:capture definitions
  
  function createSkinBlock(colors, callback, noneSelected) {
    var $block = $('<select />', {
      class: noneSelected
             ? 'custom-select mb-3 border-0'
             : 'custom-select mb-3 text-light border-0 ' + colors[0].replace(/accent-|navbar-/, 'bg-')
    })
    
    if (noneSelected) {
      var $default = $('<option />', {text: 'None Selected'})
      $block.append($default)
    }
    
    colors.forEach(function (color) {
      var $color = $('<option />', {
        //class: (typeof color === 'object' ? color.join(' ') : color).replace('navbar-', 'bg-').replace('accent-', 'bg-'),
        class: (typeof color === 'object' ? color.join(' ') : color).replace(/navbar-|accent-/, 'bg-'),
        text: _l.capitalizeFirstLetter((typeof color === 'object' ? color.join(' ') : color).replace(/navbar-|accent-|bg-/, '').replace('-', ' '))
      })
      
      $block.append($color)
    })
    if (callback) { $block.on('change', callback) }
    
    return $block
  }
  
  $sidebar.append($container)
  $container.append(`<h5>Customização para MapaCorte</h5><hr class="mb-2"/>`)
  
  // <editor-fold defaultstate="collapsed" desc="... Checkboxes"> //GEN-BEGIN:Checkboxes
  
  $container.append('<h6>App</h6>')
  
  // <editor-fold defaultstate="collapsed" desc="... DISABLED_DARKMODE"> //GEN-BEGIN:DISABLED_DARKMODE
  /*
   let $dark_mode_checkbox = $('<input />', {
   type: 'checkbox',
   value: 1,
   checked: __uzopMpCort.dark_mode??false,
   class: 'mr-1'
   })
   .on('click', function(){
   __uzopMpCort.dark_mode = $(this).is(':checked');
   _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMpCort));
   if(__uzopMpCort.dark_mode){ $body.addClass('dark-mode') }
   else                   { $body.removeClass('dark-mode') }
   })
   let $dark_mode_container = $('<div />', { class: 'mb-4' })
   .append($dark_mode_checkbox)
   .append('<span>Dark Mode</span>')
   $container.append($dark_mode_container)
   */
  // </editor-fold>//GEN-END:DISABLED_DARKMODE
  
  $container.append('<h6>Controle da aplicação</h6>')
  // <editor-fold defaultstate="collapsed" desc="... App.Sidebar"> //GEN-BEGIN:App.Sidebar
  
  // </editor-fold>//GEN-END:App.Sidebar
  
  $container.append('<h6>Footer Options</h6>')
  // <editor-fold defaultstate="collapsed" desc="... App.Footer"> //GEN-BEGIN:App.Footer
  let $footer_fixed_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMpCort.footer_fixed??false,
    class: 'mr-1'
  })
    .on('click', function(){
      __uzopMpCort.footer_fixed = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMpCort));
      if(__uzopMpCort.footer_fixed){$body.addClass('layout-footer-fixed')}
      else{$body.removeClass('layout-footer-fixed')}
    })
  let $footer_fixed_container = $('<div />', { class: 'mb-4' })
    .append($footer_fixed_checkbox)
    .append('<span>Fixed</span>')
  $container.append($footer_fixed_container)
  // </editor-fold>//GEN-END:App.Footer
  
  // </editor-fold>//GEN-END:Checkboxes
  
  // <editor-fold defaultstate="collapsed" desc="... ComboBoxes"> //GEN-BEGIN:ComboBoxes
  
  // </editor-fold>//GEN-END:ComboBoxes
  
  $(document).on('click', '[data-widget="control-sidebar"]', function (event) {
    event.preventDefault()
    console.log(`click::: control-sidebar`)
    //_elements.$tagCtlSideBar._jQueryInterface.call($(this), 'toggle')
    //SELECTOR_DATA_TOGGLE$4._jQueryInterface.call($(this), 'toggle')
  })
  
  $(document).ready(() => {
    console.log(`document.ready::: control-sidebar`)
    //_elements.$tagCtlSideBar._jQueryInterface.call($('[data-widget="control-sidebar"]'), '_init')
    //SELECTOR_DATA_TOGGLE$4._jQueryInterface.call($('[data-widget="control-sidebar"]'), '_init')
  })

})(jQuery)

