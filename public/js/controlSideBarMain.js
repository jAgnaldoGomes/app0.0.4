
/* eslint-disable camelcase */
(async function ($) {
  'use strict'
  if(!appKEY) return;
  // <editor-fold defaultstate="collapsed" desc="... variáveis"> //GEN-BEGIN:variáveis
  var
    $body        = $('body'),
    $mainheader  = $('.main-header'),
    $mainsidebar = $('.main-sidebar'),
    $navsidebar  = $('.nav-sidebar'),
    $sidebar     = $('.control-sidebar'),
    $container   = $('<div />', {class: 'p-3 control-sidebar-content'}),
    $logo        = $('.brand-link'),
    $mainfooter  = $('.main-footer'),
    __uzopMain   = eval('('+await _l._jCookie.lcGet(appKEY)+')')
    ;
  if (!(__uzopMain??null)) __uzopMain = {
      dark_mode:true,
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
  if(__uzopMain.dark_mode??true)                    { $body.addClass('dark-mode') }
  if(__uzopMain.layout_navbar_fixed??true)          { $body.addClass('layout-navbar-fixed') }
  if(__uzopMain.dropdown_legacy??true)              { $mainheader.addClass('dropdown-legacy') }
  if(__uzopMain.border_bottom_0??true)              { $mainheader.addClass('border-bottom-0') }
  if(__uzopMain.sidebar_collapse??false)            { $body.addClass('sidebar-collapse') }
  if(__uzopMain.layout_fixed??true)                 { $body.addClass('layout-fixed') }
  if(__uzopMain.sidebar_mini??true)                 { $body.addClass('sidebar-mini') }
  if(__uzopMain.sidebar_mini_md??false)             { $body.addClass('sidebar-mini-md') }
  if(__uzopMain.sidebar_mini_xs??false)             { $body.addClass('sidebar-mini-xs') }
  if(__uzopMain.flat_sidebar??true)                 { $navsidebar.addClass('nav-flat') }
  if(__uzopMain.legacy_sidebar??true)               { $navsidebar.addClass('nav-legacy') }
  if(__uzopMain.compact_sidebar??true)              { $navsidebar.addClass('nav-compact') }
  if(__uzopMain.child_indent_sidebar??true)         { $navsidebar.addClass('nav-child-indent') }
  if(__uzopMain.child_hide_sidebar??true)           { $navsidebar.addClass('nav-collapse-hide-child')} //*
  if(__uzopMain.no_expand_sidebar??true)            { $mainsidebar.addClass('sidebar-no-expand')} //*
  if(__uzopMain.footer_fixed??true)                 { $body.addClass('layout-footer-fixed')}
  if(__uzopMain.text_sm_body??true)                 { $body.addClass('text-sm')}
  if(__uzopMain.text_sm_header??true)               { $mainheader.addClass('text-sm')}
  if(__uzopMain.text_sm_brand??true)                { $logo.addClass('text-sm')}
  if(__uzopMain.text_sm_sidebar??true)              { $navsidebar.addClass('text-sm')}
  if(__uzopMain.text_sm_footer??true)               { $mainfooter.addClass('text-sm')}
  
  if(__uzopMain.navbar_variant_color??'bg-success') { $mainheader.addClass('navbar-dark').addClass(__uzopMain.navbar_variant_color)}
  
  if(__uzopMain.sidebar_dark_color??'bg-primary')   { $body.addClass(__uzopMain.sidebar_dark_color)}
  if(__uzopMain.accent_color_class??'bg-orange')    { $body.addClass(__uzopMain.accent_color_class)}
  if(__uzopMain.brand_variant??'bg-primary')        { $logo.addClass(__uzopMain.brand_variant)}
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
  $container.append(`<h5>Customizar tela</h5><hr class="mb-2"/>`)
  
  // <editor-fold defaultstate="collapsed" desc="... Checkboxes"> //GEN-BEGIN:Checkboxes
  
  $container.append('<h6>App</h6>')
  // <editor-fold defaultstate="collapsed" desc="... CHK_DarkMode"> //GEN-BEGIN:CHK_DarkMode
  let $dark_mode_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.dark_mode??false,
    class: 'mr-1'
  })
    .on('click', function(){
      __uzopMain.dark_mode = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if(__uzopMain.dark_mode){ $body.addClass('dark-mode') }
      else                   { $body.removeClass('dark-mode') }
    })
  let $dark_mode_container = $('<div />', { class: 'mb-4' })
    .append($dark_mode_checkbox)
    .append('<span>Dark Mode</span>')
  $container.append($dark_mode_container)
  // </editor-fold>//GEN-END:CHK_DarkMode
  
  $container.append('<h6>Header Options</h6>')
  // <editor-fold defaultstate="collapsed" desc="... App.Header"> //GEN-BEGIN:App.Header
  let $header_fixed_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.layout_navbar_fixed??false,
    class: 'mr-1'
  })
    .on('click', function(){
      __uzopMain.layout_navbar_fixed = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if(__uzopMain.layout_navbar_fixed){ $body.addClass('layout-navbar-fixed') }
      else                             { $body.removeClass('layout-navbar-fixed') }
    })
  let $header_fixed_container = $('<div />', { class: 'mb-1' })
    .append($header_fixed_checkbox)
    .append('<span>Fixed</span>')
  $container.append($header_fixed_container)
  
  let $dropdown_legacy_offset_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.dropdown_legacy??false,
    class: 'mr-1'
  })
    .on('click', function () {
      __uzopMain.dropdown_legacy = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if (__uzopMain.dropdown_legacy) { $mainheader.addClass('dropdown-legacy') }
      else                           { $mainheader.removeClass('dropdown-legacy') }
    })
  let $dropdown_legacy_offset_container = $('<div />', { class: 'mb-1' })
    .append($dropdown_legacy_offset_checkbox)
    .append('<span>Dropdown Legacy Offset</span>')
  $container.append($dropdown_legacy_offset_container)
  
  let $no_border_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.border_bottom_0??false,
    class: 'mr-1'
  })
    .on('click', function () {
      __uzopMain.border_bottom_0 = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if (__uzopMain.border_bottom_0) { $mainheader.addClass('border-bottom-0') }
      else                           { $mainheader.removeClass('border-bottom-0') }
    })
  let $no_border_container = $('<div />', { class: 'mb-4' })
    .append($no_border_checkbox)
    .append('<span>No border</span>')
  $container.append($no_border_container)
  // </editor-fold>//GEN-END:App.Header
  
  $container.append('<h6>Sidebar Options</h6>')
  // <editor-fold defaultstate="collapsed" desc="... App.Sidebar"> //GEN-BEGIN:App.Sidebar
  let $sidebar_collapse_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.sidebar_collapse??false,
    class: 'mr-1'
  })
    .on('click', function () {
      __uzopMain.sidebar_collapse = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if (__uzopMain.sidebar_collapse) { $body.addClass('sidebar-collapse') }
      else                            { $body.removeClass('sidebar-collapse') }
      $(window).trigger('resize')
    })
  let $sidebar_collapsed_container = $('<div />', { class: 'mb-1' })
    .append($sidebar_collapse_checkbox)
    .append('<span>Collapsed</span>')
  $container.append($sidebar_collapsed_container)
  
  let $sidebar_fixed_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.layout_fixed??false,
    class: 'mr-1'
  })
    .on('click', function () {
      __uzopMain.layout_fixed = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if (__uzopMain.layout_fixed) { $body.addClass('layout-fixed') }
      else                        { $body.removeClass('layout-fixed') }
      $(window).trigger('resize')
    })
  let $sidebar_fixed_container = $('<div />', { class: 'mb-1' })
    .append($sidebar_fixed_checkbox)
    .append('<span>Fixed</span>')
  $container.append($sidebar_fixed_container)
  
  let $sidebar_mini_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.sidebar_mini??false,
    class: 'mr-1'
  })
    .on('click', function () {
      __uzopMain.sidebar_mini = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if (__uzopMain.sidebar_mini) { $body.addClass('sidebar-mini') }
      else                        { $body.removeClass('sidebar-mini') }
    })
  let $sidebar_mini_container = $('<div />', { class: 'mb-1' })
    .append($sidebar_mini_checkbox)
    .append('<span>Sidebar Mini</span>')
  $container.append($sidebar_mini_container)
  
  let $sidebar_mini_md_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.sidebar_mini_md??false,
    class: 'mr-1'
  })
    .on('click', function () {
      __uzopMain.sidebar_mini_md = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if (__uzopMain.sidebar_mini_md) { $body.addClass('sidebar-mini-md') }
      else                           { $body.removeClass('sidebar-mini-md') }
    })
  let $sidebar_mini_md_container = $('<div />', { class: 'mb-1' })
    .append($sidebar_mini_md_checkbox)
    .append('<span>Sidebar Mini MD</span>')
  $container.append($sidebar_mini_md_container)
  
  let $sidebar_mini_xs_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.sidebar_mini_xs??false,
    class: 'mr-1'
  })
    .on('click', function () {
      __uzopMain.sidebar_mini_xs = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if (__uzopMain.sidebar_mini_xs) { $body.addClass('sidebar-mini-xs') }
      else                           { $body.removeClass('sidebar-mini-xs') }
    })
  let $sidebar_mini_xs_container = $('<div />', { class: 'mb-1' })
    .append($sidebar_mini_xs_checkbox)
    .append('<span>Sidebar Mini XS</span>')
  $container.append($sidebar_mini_xs_container)
  
  let $flat_sidebar_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.flat_sidebar??false,
    class: 'mr-1'
  })
    .on('click', function () {
      __uzopMain.flat_sidebar = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if (__uzopMain.flat_sidebar) { $navsidebar.addClass('nav-flat') }
      else                        { $navsidebar.removeClass('nav-flat') }
    })
  let $flat_sidebar_container = $('<div />', { class: 'mb-1' })
    .append($flat_sidebar_checkbox)
    .append('<span>Nav Flat Style</span>')
  $container.append($flat_sidebar_container)
  
  let $legacy_sidebar_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.legacy_sidebar??false,
    class: 'mr-1'
  })
    .on('click', function(){
      __uzopMain.legacy_sidebar = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if(__uzopMain.legacy_sidebar){ $navsidebar.addClass('nav-legacy') }
      else                        { $navsidebar.removeClass('nav-legacy') }
    })
  let $legacy_sidebar_container = $('<div />', { class: 'mb-1' })
    .append($legacy_sidebar_checkbox)
    .append('<span>Nav Legacy Style</span>')
  $container.append($legacy_sidebar_container)
  
  let $compact_sidebar_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.compact_sidebar??false,
    class: 'mr-1'
  })
    .on('click', function(){
      __uzopMain.compact_sidebar = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if(__uzopMain.compact_sidebar){ $navsidebar.addClass('nav-compact') }
      else                         { $navsidebar.removeClass('nav-compact') }
    })
  let $compact_sidebar_container = $('<div />', { class: 'mb-1' })
    .append($compact_sidebar_checkbox)
    .append('<span>Nav Compact</span>')
  $container.append($compact_sidebar_container)
  
  let $child_indent_sidebar_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.child_indent_sidebar??false,
    class: 'mr-1'
  })
    .on('click', function(){
      __uzopMain.child_indent_sidebar = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if(__uzopMain.child_indent_sidebar){ $navsidebar.addClass('nav-child-indent') }
      else                              { $navsidebar.removeClass('nav-child-indent') }
    })
  let $child_indent_sidebar_container = $('<div />', { class: 'mb-4' })
    .append($child_indent_sidebar_checkbox)
    .append('<span>Nav Child Indent</span>')
  $container.append($child_indent_sidebar_container)
  
  let $child_hide_sidebar_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.child_hide_sidebar??false,
    class: 'mr-1'
  })
    .on('click', function(){
      __uzopMain.child_hide_sidebar = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if(__uzopMain.child_hide_sidebar){$navsidebar.addClass('nav-collapse-hide-child')}
      else                            {$navsidebar.removeClass('nav-collapse-hide-child')}
    })
  let $child_hide_sidebar_container = $('<div />', { class: 'mb-4' })
    .append($child_hide_sidebar_checkbox)
    .append('<span>Nav Child Hide on Collapse</span>')
  $container.append($child_hide_sidebar_container)
  
  let $no_expand_sidebar_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.no_expand_sidebar??false,
    class: 'mr-1'
  })
    .on('click', function(){
      __uzopMain.no_expand_sidebar = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if(__uzopMain.no_expand_sidebar){$mainsidebar.addClass('sidebar-no-expand')}
      else                           {$mainsidebar.removeClass('sidebar-no-expand')}
    })
  let $no_expand_sidebar_container = $('<div />', { class: 'mb-4' })
    .append($no_expand_sidebar_checkbox)
    .append('<span>Disable Hover/Focus Auto-Expand</span>')
  $container.append($no_expand_sidebar_container)
  // </editor-fold>//GEN-END:App.Sidebar

  $container.append('<h6>Footer Options</h6>')
  // <editor-fold defaultstate="collapsed" desc="... App.Footer"> //GEN-BEGIN:App.Footer
  let $footer_fixed_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.footer_fixed??false,
    class: 'mr-1'
  })
    .on('click', function(){
      __uzopMain.footer_fixed = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if(__uzopMain.footer_fixed){$body.addClass('layout-footer-fixed')}
      else{$body.removeClass('layout-footer-fixed')}
  })
  let $footer_fixed_container = $('<div />', { class: 'mb-4' })
    .append($footer_fixed_checkbox)
    .append('<span>Fixed</span>')
  $container.append($footer_fixed_container)
  // </editor-fold>//GEN-END:App.Footer
  
  $container.append('<h6>Small Text Options</h6>')
  // <editor-fold defaultstate="collapsed" desc="... Small Text Options"> //GEN-BEGIN:Small Text Options
  let $text_sm_body_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.text_sm_body??false,
    class: 'mr-1'
  })
    .on('click', function(){
      __uzopMain.text_sm_body = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if(__uzopMain.text_sm_body){$body.addClass('text-sm')}
      else{$body.removeClass('text-sm')}
    })
  let $text_sm_body_container = $('<div />', { class: 'mb-1' })
    .append($text_sm_body_checkbox)
    .append('<span>Body</span>')
  $container.append($text_sm_body_container)
  
  let $text_sm_header_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.text_sm_header??false,
    class: 'mr-1'
  })
    .on('click', function(){
      __uzopMain.text_sm_header = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if(__uzopMain.text_sm_header){$mainheader.addClass('text-sm')}
      else                        {$mainheader.removeClass('text-sm')}
    })
  let $text_sm_header_container = $('<div />', { class: 'mb-1' })
    .append($text_sm_header_checkbox)
    .append('<span>Navbar</span>')
  $container.append($text_sm_header_container)
  
  let $text_sm_brand_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.text_sm_brand??false,
    class: 'mr-1'
  })
    .on('click', function(){
      __uzopMain.text_sm_brand = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if(__uzopMain.text_sm_brand){$('.brand-link').addClass('text-sm')}
      else                       {$('.brand-link').removeClass('text-sm')}
    })
  let $text_sm_brand_container = $('<div />', { class: 'mb-1' })
    .append($text_sm_brand_checkbox)
    .append('<span>Brand</span>')
  $container.append($text_sm_brand_container)
  
  let $text_sm_sidebar_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.text_sm_sidebar??false,
    class: 'mr-1'
  })
    .on('click', function(){
      __uzopMain.text_sm_sidebar = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if(__uzopMain.text_sm_sidebar){$navsidebar.addClass('text-sm')}
      else                         {$navsidebar.removeClass('text-sm')}
    })
  let $text_sm_sidebar_container = $('<div />', { class: 'mb-1' })
    .append($text_sm_sidebar_checkbox)
    .append('<span>Sidebar Nav</span>')
  $container.append($text_sm_sidebar_container)
  
  let $text_sm_footer_checkbox = $('<input />', {
    type: 'checkbox',
    value: 1,
    checked: __uzopMain.text_sm_footer??false,
    class: 'mr-1'
  })
    .on('click', function(){
      __uzopMain.text_sm_footer = $(this).is(':checked');
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      if(__uzopMain.text_sm_footer){$mainfooter.addClass('text-sm')}
      else                        {$mainfooter.removeClass('text-sm')}
    })
  let $text_sm_footer_container = $('<div />', { class: 'mb-4' })
    .append($text_sm_footer_checkbox)
    .append('<span>Footer</span>')
  $container.append($text_sm_footer_container)
  // </editor-fold>//GEN-END:Small Text Options
  
  // </editor-fold>//GEN-END:Checkboxes
  
  $(document)
    .on('collapsed.lte.pushmenu', '[data-widget="pushmenu"]', function () {
      $sidebar_collapse_checkbox.prop('checked', true)
      __uzopMain.sidebar_collapse = true;
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      console.log(`collapsed.lte.pushmenu::: ${$sidebar_collapse_checkbox.prop('checked')??'false'}`)
    })
  $(document)
    .on('shown.lte.pushmenu', '[data-widget="pushmenu"]', function () {
      $sidebar_collapse_checkbox.prop('checked', false)
      __uzopMain.sidebar_collapse = false;
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      console.log(`shown.lte.pushmenu::: ${$sidebar_collapse_checkbox.prop('checked')??'false'}`)
    })
  
  // <editor-fold defaultstate="collapsed" desc="... ComboBoxes"> //GEN-BEGIN:ComboBoxes
  // <editor-fold defaultstate="collapsed" desc="... Color Arrays"> //GEN-BEGIN:Color Arrays
  let navbar_dark_skins = [
    'navbar-primary',
    'navbar-secondary',
    'navbar-info',
    'navbar-success',
    'navbar-danger',
    'navbar-indigo',
    'navbar-purple',
    'navbar-pink',
    'navbar-navy',
    'navbar-lightblue',
    'navbar-teal',
    'navbar-cyan',
    'navbar-dark',
    'navbar-gray-dark',
    'navbar-gray'
  ]
    , navbar_light_skins = [
    'navbar-light',
    'navbar-warning',
    'navbar-white',
    'navbar-orange'
  ]
    , sidebar_colors = [
    'bg-primary',
    'bg-warning',
    'bg-info',
    'bg-danger',
    'bg-success',
    'bg-indigo',
    'bg-lightblue',
    'bg-navy',
    'bg-purple',
    'bg-fuchsia',
    'bg-pink',
    'bg-maroon',
    'bg-orange',
    'bg-lime',
    'bg-teal',
    'bg-olive'
  ]
    , accent_colors = [
    'accent-primary',
    'accent-warning',
    'accent-info',
    'accent-danger',
    'accent-success',
    'accent-indigo',
    'accent-lightblue',
    'accent-navy',
    'accent-purple',
    'accent-fuchsia',
    'accent-pink',
    'accent-maroon',
    'accent-orange',
    'accent-lime',
    'accent-teal',
    'accent-olive'
  ]
    , sidebar_skins = [
    'sidebar-dark-primary',
    'sidebar-dark-warning',
    'sidebar-dark-info',
    'sidebar-dark-danger',
    'sidebar-dark-success',
    'sidebar-dark-indigo',
    'sidebar-dark-lightblue',
    'sidebar-dark-navy',
    'sidebar-dark-purple',
    'sidebar-dark-fuchsia',
    'sidebar-dark-pink',
    'sidebar-dark-maroon',
    'sidebar-dark-orange',
    'sidebar-dark-lime',
    'sidebar-dark-teal',
    'sidebar-dark-olive',
    'sidebar-light-primary',
    'sidebar-light-warning',
    'sidebar-light-info',
    'sidebar-light-danger',
    'sidebar-light-success',
    'sidebar-light-indigo',
    'sidebar-light-lightblue',
    'sidebar-light-navy',
    'sidebar-light-purple',
    'sidebar-light-fuchsia',
    'sidebar-light-pink',
    'sidebar-light-maroon',
    'sidebar-light-orange',
    'sidebar-light-lime',
    'sidebar-light-teal',
    'sidebar-light-olive'
  ]
  // </editor-fold>//GEN-END:Color Arrays
  
  // <editor-fold defaultstate="collapsed" desc="... Navbar Variants"> //GEN-BEGIN:Navbar Variants
  
  $container.append('<h6>Navbar Variants</h6>')
  let $navbar_variants = $('<div />', {class: 'd-flex'})
  let navbar_all_colors = navbar_dark_skins.concat(navbar_light_skins)
  let $navbar_variants_colors = createSkinBlock(navbar_all_colors, function () {
    __uzopMain.navbar_variant_color = $(this).find('option:selected').attr('class');
    _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
    let color = __uzopMain.navbar_variant_color;
    
    $mainheader.removeClass('navbar-dark').removeClass('navbar-light')
  
    $mainheader[0].classList.forEach(itn=>{
      if (itn.substr(0,3)==='bg-') $mainheader.removeClass(itn);
    });
    
    if (navbar_dark_skins.indexOf(color) > -1) {
      $mainheader.addClass('navbar-dark').addClass(color)
    } else {
      $mainheader.addClass('navbar-light').addClass(color)
    }
    
  })
  
  let active_navbar_color = __uzopMain.navbar_variant_color
  
  if ($mainheader[0]){
    $mainheader[0].classList.forEach(function (className) {
      if (navbar_all_colors.indexOf(className) > -1 && active_navbar_color === null) {
        active_navbar_color = className.replace('navbar-', 'bg-')
      }
    })
  }
  $navbar_variants_colors.find('option.' + active_navbar_color).prop('selected', true)
  $navbar_variants_colors.removeClass().addClass('custom-select mb-3 text-light border-0 ').addClass(active_navbar_color)
  
  $navbar_variants.append($navbar_variants_colors)
  
  $container.append($navbar_variants)
  // </editor-fold>//GEN-END:Navbar Variants
  
  // <editor-fold defaultstate="collapsed" desc="... Accent Color Variants"> //GEN-BEGIN:Accent Color Variants
  $container.append('<h6>Accent Color Variants</h6>')
  let $accent_variants = $('<div />', {class: 'd-flex'})
  $container.append($accent_variants)
  
  let $cboAccentColors = createSkinBlock(accent_colors, function () {
    var color = $(this).find('option:selected').attr('class')
    var $body = $('body')
    accent_colors.forEach(function (skin) { $body.removeClass(skin) })
    
    let accent_color_class = color.replace('bg-', 'accent-')
    
    $body.addClass(accent_color_class)
  }, true)
    .on('change', function(){
      let color = $(this).find('option:selected').attr('class')
      if(__uzopMain.accent_color_class){
        $logo.removeClass(__uzopMain.accent_color_class)
        $cboAccentColors.removeClass(__uzopMain.accent_color_class)
      }
      __uzopMain.accent_color_class = color;
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      $body.addClass(color)
    })
  $container.append( $cboAccentColors )
  
  let active_accent_color = __uzopMain.accent_color_class??null;
  if ($body[0]) {
    $body[0].classList.forEach(function (className) {
      if (accent_colors.indexOf(className) > -1 && active_accent_color === null) {
        active_accent_color = className.replace('navbar-', 'bg-')
      }
    })
  }
  
  if (active_accent_color){
    $cboAccentColors.find('option.' + active_accent_color).prop('selected', true)
    $cboAccentColors.addClass('custom-select mb-3 text-light border-0 ').addClass(active_accent_color)
  }
  // </editor-fold>//GEN-END:Accent Color Variants
  
  // <editor-fold defaultstate="collapsed" desc="... Dark Sidebar Variants"> //GEN-BEGIN:Dark Sidebar Variants
  
  $container.append('<h6>Dark Sidebar Variants</h6>')
  let $sidebar_variants_dark = $('<div />', {class: 'd-flex'})
  $container.append($sidebar_variants_dark)
  let $cboDarkSidebrColorss = createSkinBlock(sidebar_colors, function () {
    let color = $(this).find('option:selected').attr('class')??__uzopMain.sidebar_dark_color??'bg-';
    let sidebar_class = 'sidebar-dark-' + color.replace('bg-', '')
    let $sidebar = $mainsidebar
    sidebar_skins.forEach(function (skin) {
      $sidebar.removeClass(skin)
      $sidebar_light_variants.removeClass(skin.replace('sidebar-dark-', 'bg-')).removeClass('text-light')
    })
    
    $(this).removeClass().addClass('custom-select mb-3 text-light border-0').addClass(color)
    
    $sidebar_light_variants.find('option').prop('selected', false)
    $sidebar.addClass(sidebar_class)
    $('.sidebar').removeClass('os-theme-dark').addClass('os-theme-light')
  }, true)
    .on('change', function(){
      let color = $(this).find('option:selected').attr('class')
      if(__uzopMain.sidebar_dark_color){
        $mainsidebar.removeClass(__uzopMain.sidebar_dark_color)
        $cboDarkSidebrColorss.removeClass(__uzopMain.sidebar_dark_color)
      }
      __uzopMain.sidebar_dark_color = color;
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      $mainsidebar.addClass(color)
    })
  $container.append($cboDarkSidebrColorss)
  
  let active_sidebar_dark_color = __uzopMain.sidebar_dark_color??null;
  
  if($mainsidebar[0]){
    $mainsidebar[0].classList.forEach(function(className){
      let color = className.replace('sidebar-dark-', 'bg-')
      if(sidebar_colors.indexOf(color) > - 1 && active_sidebar_dark_color === null){
        active_sidebar_dark_color = color
      }
    })
  }
  
  if (active_sidebar_dark_color){
    $cboDarkSidebrColorss.find('option.' + active_sidebar_dark_color??'').prop('selected', true)
    $cboDarkSidebrColorss.addClass(active_sidebar_dark_color??'')
  }
  
  
  // </editor-fold>//GEN-END:Dark Sidebar Variants
  
  // <editor-fold defaultstate="collapsed" desc="... Light Sidebar Variants"> //GEN-BEGIN:Light Sidebar Variants
  $container.append('<h6>Light Sidebar Variants</h6>')
  let $sidebar_variants_light = $('<div />', {
    class: 'd-flex'
  })
  $container.append($sidebar_variants_light)
  let $sidebar_light_variants = createSkinBlock(sidebar_colors, function () {
    let color = $(this).find('option:selected').attr('class')
    let sidebar_class = 'sidebar-light-' + color.replace('bg-', '')
    let $sidebar = $mainsidebar
    sidebar_skins.forEach(function (skin) {
      $sidebar.removeClass(skin)
      $cboDarkSidebrColorss.removeClass(skin.replace('sidebar-light-', 'bg-')).removeClass('text-light')
    })
    
    $(this).removeClass().addClass('custom-select mb-3 text-light border-0').addClass(color)
    
    $cboDarkSidebrColorss.find('option').prop('selected', false)
    $sidebar.addClass(sidebar_class)
    $('.sidebar').removeClass('os-theme-light').addClass('os-theme-dark')
  }, true)
  $container.append($sidebar_light_variants)
  
  let active_sidebar_light_color = null
  
  if($mainsidebar[0]){
    $mainsidebar[0].classList.forEach(function(className){
      let color = className.replace('sidebar-light-', 'bg-')
      if(sidebar_colors.indexOf(color) > - 1 && active_sidebar_light_color === null){
        active_sidebar_light_color = color
      }
    })
  }
  
  if (active_sidebar_light_color !== null) {
    $sidebar_light_variants.find('option.' + active_sidebar_light_color).prop('selected', true)
    $sidebar_light_variants.removeClass().addClass('custom-select mb-3 text-light border-0 ').addClass(active_sidebar_light_color)
  }
  // </editor-fold>//GEN-END:Sidebar Colors
  
  // <editor-fold defaultstate="collapsed" desc="... Brand Logo Variants"> //GEN-BEGIN:Brand Logo Variants
  
  let logo_skins = navbar_all_colors
  $container.append('<h6>Brand Logo Variants</h6>')
  let $logo_variants = $('<div />', {class: 'd-flex'})
  $container.append($logo_variants)
  let $clear_btn = $('<a />', {href: '#'})
    .text('clear').on('click', function (e) {
      e.preventDefault()
      logo_skins.forEach(function (skin) {
        $logo.removeClass(skin)
      })
    })
  
  let $brand_variants = createSkinBlock(logo_skins, function () {
    var color = $(this).find('option:selected').attr('class')??null;
    if(!color) {color = __uzopMain.brand_variant;}
    
    if (color === 'navbar-light' || color === 'navbar-white') {
      $logo.addClass('text-black')
    } else {
      $logo.removeClass('text-black')
    }
    
    logo_skins.forEach(function (skin) {$logo.removeClass(skin)})
    
    if (color) {
      $(this).removeClass().addClass('custom-select mb-3 border-0').addClass(color).addClass((color !== 'navbar-light' && color !== 'navbar-white') ? 'text-light' : '')
    } else {
      $(this).removeClass().addClass('custom-select mb-3 border-0')
    }
    
    $logo.removeClass('bg-*').addClass(color)
  }, true)
    .append($clear_btn)
    .on('change', function(){
      let color = $(this).find('option:selected').attr('class')
      if(__uzopMain.brand_variant){
        $logo.removeClass(__uzopMain.brand_variant)
        $brand_variants.removeClass(__uzopMain.brand_variant)
      }
      __uzopMain.brand_variant = color;
      _l._jCookie.lcStor(appKEY, JSON.stringify(__uzopMain));
      $logo.addClass(color)
    })
  $container.append($brand_variants)
  
  let active_brand_color = __uzopMain.brand_variant??null
  
  if ($logo[0]){
    $logo[0].classList.forEach(function(className){
      let color = className.replace('navbar-', 'bg-')
      if(logo_skins.indexOf(className) > - 1 && active_brand_color === null){
        active_brand_color = color
      }
    })
  }
  
  if (active_brand_color) {
    $brand_variants.find('option.' + active_brand_color).prop('selected', true)
    $brand_variants.addClass(active_brand_color)
  }
  // </editor-fold>//GEN-END:Brand Logo Variants
  
  // </editor-fold>//GEN-END:ComboBoxes

})(jQuery)

