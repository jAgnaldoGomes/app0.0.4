let
  nERR = 9990000
  fl = __filename.toString().split("\\").slice(- 3).join("\\");
const vtK_TBL = {
  FK_001 : {tName:"Agência Bancária", tSRC: "bco_agencia", cSRC: "cod_banco", tTRG: "banco", cTRG: "cod_banco"},
  FK_002 : {tName:"Previsão de Créditos", tSRC: "tab_prev_cta_cred", cSRC: "cod_Bco", tTRG: "banco", cTRG: "cod_banco"},
  FK_003 : {tName:"Conta Bancária", tSRC: "tab_conta_banco", cSRC: "cod_agencia", tTRG: "bco_agencia", cTRG: "cod_agencia"},
  FK_004 : {tName:"Previsão de Créditos", tSRC: "tab_prev_cta_cred", cSRC: "cod_BcoAg", tTRG: "bco_agencia", cTRG: "cod_agencia"},
  FK_005 : {tName:"Item de OS Externo", tSRC: "tab_itn_os_externo", cSRC: "cod_tip_comercializacao", tTRG: "tab_beneficiamento", cTRG: "cod_beneficiamento"},
  FK_006 : {tName:"Item de Cálculo", tSRC: "tab_itn_calculo", cSRC: "cod_comercializacao", tTRG: "tab_beneficiamento", cTRG: "cod_beneficiamento"},
  FK_007 : {tName:"Item de OSI", tSRC: "tab_itn_osi", cSRC: "cod_comercializacao", tTRG: "tab_beneficiamento", cTRG: "cod_beneficiamento"},
  FK_008 : {tName:"Item de Cálculo", tSRC: "tab_itn_calculo", cSRC: "cod_calculo", tTRG: "tab_calculo", cTRG: "cod_calculo"},
  FK_009 : {tName:"Veículo Transportador", tSRC: "tab_carro_transportador", cSRC: "cod_cidade", tTRG: "tab_cidade", cTRG: "cod_cidade"},
  FK_010 : {tName:"Cliente", tSRC: "tab_clientes", cSRC: "cod_cid_cliente", tTRG: "tab_cidade", cTRG: "cod_cidade"},
  FK_011 : {tName:"Fornecedor", tSRC: "tab_fornecedor", cSRC: "cod_cid_fornecedor", tTRG: "tab_cidade", cTRG: "cod_cidade"},
  FK_012 : {tName:"OS", tSRC: "tab_os", cSRC: "cod_cid_entrega_os", tTRG: "tab_cidade", cTRG: "cod_cidade"},
  FK_013 : {tName:"OS", tSRC: "tab_os", cSRC: "cod_cid_cobranca_os", tTRG: "tab_cidade", cTRG: "cod_cidade"},
  FK_014 : {tName:"OS", tSRC: "tab_os", cSRC: "cod_cid_fatura_os", tTRG: "tab_cidade", cTRG: "cod_cidade"},
  FK_015 : {tName:"Proposta", tSRC: "tab_propostas", cSRC: "cod_cid", tTRG: "tab_cidade", cTRG: "cod_cidade"},
  FK_016 : {tName:"Transportador", tSRC: "tab_transportador", cSRC: "cod_cidade", tTRG: "tab_cidade", cTRG: "cod_cidade"},
  FK_017 : {tName:"OS", tSRC: "tab_os", cSRC: "cod_cliente_os", tTRG: "tab_clientes", cTRG: "cod_cliente"},
  FK_018 : {tName:"Proposta", tSRC: "tab_propostas", cSRC: "cod_cliente", tTRG: "tab_clientes", cTRG: "cod_cliente"},
  FK_019 : {tName:"OS", tSRC: "tab_os", cSRC: "cod_tip_conducao_os", tTRG: "tab_conducao", cTRG: "cod_conducao"},
  FK_020 : {tName:"Proposta", tSRC: "tab_propostas", cSRC: "cod_tip_conducao", tTRG: "tab_conducao", cTRG: "cod_conducao"},
  FK_021 : {tName:"Mov. Cta Crédito", tSRC: "tab_mov_cta_cred", cSRC: "cod_conta_bco_cred", tTRG: "tab_conta_banco", cTRG: "cod_conta"},
  FK_022 : {tName:"Mov. Cta Crédito 2.0", tSRC: "tab_mov_cta_cred_001", cSRC: "cod_conta_bco_cred", tTRG: "tab_conta_banco", cTRG: "cod_conta"},
  FK_023 : {tName:"Mov. Cta. Créd. Outras Receitas", tSRC: "tab_mov_cta_outras_receitas", cSRC: "cod_conta_bco_cred", tTRG: "tab_conta_banco", cTRG: "cod_conta"},
  FK_024 : {tName:"Mov. Cta. Débito", tSRC: "tab_mov_conta_debito", cSRC: "cod_conta_banco_debito", tTRG: "tab_conta_banco", cTRG: "cod_conta"},
  FK_025 : {tName:"Produto", tSRC: "tab_produto", cSRC: "cod_cor_produto", tTRG: "tab_cor_produtos", cTRG: "cod_cor_produtos"},
  FK_026 : {tName:"Produto", tSRC: "tab_produto", cSRC: "cod_espessura", tTRG: "tab_espessura", cTRG: "cod_espessura"},
  FK_027 : {tName:"Cidade", tSRC: "tab_cidade", cSRC: "cod_estado", tTRG: "tab_estado", cTRG: "cod_estado"},
  FK_028 : {tName:"Item da Forma de Pagamento", tSRC: "tab_itn_forma_pagamento", cSRC: "cod_tip_pagamento_itn_tip_pagamento", tTRG: "tab_forma_pagamento", cTRG: "cod_tip_pagamento"},
  FK_029 : {tName:"OS", tSRC: "tab_os", cSRC: "cod_tip_pagamento_os", tTRG: "tab_forma_pagamento", cTRG: "cod_tip_pagamento"},
  FK_030 : {tName:"Proposta", tSRC: "tab_propostas", cSRC: "cod_tip_pagamento", tTRG: "tab_forma_pagamento", cTRG: "cod_tip_pagamento"},
  FK_032 : {tName:"Proposta x Grp. Fornecedor", tSRC: "tab_propxgrpfor", cSRC: "cod_fornec", tTRG: "tab_fornecedor", cTRG: "cod_fornecedor"},
  FK_031 : {tName:"Cotação x Fornecedor", tSRC: "tab_lstcota_x_fornec", cSRC: "cod_fornec", tTRG: "tab_fornecedor", cTRG: "cod_fornecedor"},
  FK_033 : {tName:"Tp Pgto x Fornecedor", tSRC: "tab_ass_tip_pag_forn", cSRC: "cod_fornecedor", tTRG: "tab_fornecedor", cTRG: "cod_fornecedor"},
  FK_034 : {tName:"", tSRC: "tab_itn_fornecedor", cSRC: "cod_fornecedor", tTRG: "tab_fornecedor", cTRG: "cod_fornecedor"},
  FK_035 : {tName:"", tSRC: "tab_frete_ord_compra", cSRC: "cod_fornecedor", tTRG: "tab_fornecedor", cTRG: "cod_fornecedor"},
  FK_036 : {tName:"Ordem de Compra", tSRC: "tab_ordem_compra", cSRC: "cod_fornecedor", tTRG: "tab_fornecedor", cTRG: "cod_fornecedor"},
  FK_037 : {tName:"", tSRC: "tab_prj_itn", cSRC: "cod_itn_calculo", tTRG: "tab_itn_calculo", cTRG: "cod_itn_calculo"},
  FK_038 : {tName:"", tSRC: "tab_itn_baixa_itens", cSRC: "cod_itn_baixado", tTRG: "tab_itn_ordem_compra", cTRG: "cod_itn_ordem_compra"},
  FK_039 : {tName:"Item de OSI", tSRC: "tab_itn_osi", cSRC: "cod_prod_itn_osi", tTRG: "tab_itn_os_externo", cTRG: "cod_produto_int_os_externo"},
  FK_040 : {tName:"Item de Romaneio", tSRC: "tab_itn_romaneio", cSRC: "cod_osi", tTRG: "tab_itn_os_interna", cTRG: "COD_OSI"},
  FK_041 : {tName:"Item de OSI", tSRC: "tab_itn_osi", cSRC: "cod_osi", tTRG: "tab_itn_os_interna", cTRG: "COD_OSI"},
  FK_042 : {tName:"Nota Fiscal", tSRC: "tab_nf", cSRC: "cod_osi", tTRG: "tab_itn_os_interna", cTRG: "COD_OSI"},
  FK_043 : {tName:"", tSRC: "tab_prj_itn", cSRC: "cod_itn_osi", tTRG: "tab_itn_osi", cTRG: "COD_ITN_OSI"},
  FK_044 : {tName:"Item da Lista de Compra", tSRC: "tab_lstcmp_itntcmp", cSRC: "cod_lst", tTRG: "tab_lstcmp", cTRG: "cod_lst"},
  FK_045 : {tName:"Item da Cotação", tSRC: "tab_lstcota_itn", cSRC: "cod_lstcmp_itn", tTRG: "tab_lstcmp_itn", cTRG: "cod_itn"},
  FK_046 : {tName:"Item da Cotação", tSRC: "tab_lstcota_itn", cSRC: "cod_lstcota", tTRG: "tab_lstcota", cTRG: "cod_lst"},
  FK_047 : {tName:"Cotação x Fornecedor", tSRC: "tab_lstcota_x_fornec", cSRC: "cod_lst", tTRG: "tab_lstcota", cTRG: "cod_lst"},
  FK_048 : {tName:"Item Cotação x Fornecedor", tSRC: "tab_lstcotaxfor_itn", cSRC: "cod_itn", tTRG: "tab_lstcota_itn", cTRG: "cod_itn"},
  FK_049 : {tName:"Item Cotação x Fornecedor", tSRC: "tab_lstcotaxfor_itn", cSRC: "cod_lstcotaxfor", tTRG: "tab_lstcota_x_fornec", cTRG: "cod_lstcotaxfor"},
  FK_050 : {tName:"", tSRC: "tab_itn_baixa_itens", cSRC: "cod_lstcotaforitn", tTRG: "tab_lstcotaxfor_itn", cTRG: "cod_lstcotaforitn"},
  FK_051 : {tName:"Item da Mov. Cta. Débito", tSRC: "tab_itn_mov_conta_debito", cSRC: "cod_mov_conta_debito", tTRG: "tab_mov_conta_debito", cTRG: "cod_mov_conta_debito"},
  FK_052 : {tName:"Item da Mov. Cta. Crédito", tSRC: "tab_itn_mov_cta_cred", cSRC: "cod_mov_cta_cred", tTRG: "tab_mov_cta_cred", cTRG: "cod_mov_cta_cred"},
  FK_053 : {tName:"Item da Mov. Cta. Crédito 2.0", tSRC: "tab_itn_mov_cta_cred_001", cSRC: "cod_mov_cta_cred", tTRG: "tab_mov_cta_cred_001", cTRG: "cod_mov_cta_cred"},
  FK_054 : {tName:"Item da Mov. Cta. Outras Receitas", tSRC: "tab_itn_mov_cta_outras_receitas", cSRC: "cod_mov_cta_cred", tTRG: "tab_mov_cta_outras_receitas", cTRG: "cod_mov_cta_cred"},
  FK_055 : {tName:"Boleto", tSRC: "tab_boleto", cSRC: "cod_nf", tTRG: "tab_nf", cTRG: "cod_nf"},
  FK_056 : {tName:"", tSRC: "tab_hist_exclui_nf", cSRC: "cod_nf", tTRG: "tab_nf", cTRG: "cod_nf"},
  FK_057 : {tName:"", tSRC: "tab_itn_nf_outras_entradas", cSRC: "cod_movimentacao", tTRG: "tab_nfs_outras_entrandas", cTRG: "cod_mov_movimentacao"},
  FK_058 : {tName:"Permissões do Usuário", tSRC: "tab_perm_usu", cSRC: "cod_objeto", tTRG: "tab_objetos", cTRG: "cod_objeto"},
  FK_059 : {tName:"Item da Cotação", tSRC: "tab_lstcota_itn", cSRC: "cod_oc", tTRG: "tab_ordem_compra", cTRG: "cod_ordem_compra"},
  FK_060 : {tName:"", tSRC: "tab_itn_ordem_compra", cSRC: "cod_ordem_compra", tTRG: "tab_ordem_compra", cTRG: "cod_ordem_compra"},
  FK_061 : {tName:"Conta Corrente da OS", tSRC: "cc_OS", cSRC: "cod_Os", tTRG: "tab_os", cTRG: "COD_OS"},
  FK_062 : {tName:"", tSRC: "tab_fecha_os", cSRC: "cod_os", tTRG: "tab_os", cTRG: "COD_OS"},
  FK_063 : {tName:"Nota Fiscal", tSRC: "tab_nf", cSRC: "cod_os", tTRG: "tab_os", cTRG: "COD_OS"},
  FK_064 : {tName:"Item da Mov. Cta. Outras Receitas", tSRC: "tab_itn_mov_cta_outras_receitas", cSRC: "cod_prev_cta_outras_receitas", tTRG: "tab_outras_receitas", cTRG: "cod_outras_receitas"},
  FK_065 : {tName:"Estado", tSRC: "tab_estado", cSRC: "cod_pais", tTRG: "tab_pais", cTRG: "cod_pais"},
  FK_066 : {tName:"Item da Mov. Cta. Crédito", tSRC: "tab_itn_mov_cta_cred", cSRC: "cod_prev_cta_cred", tTRG: "tab_prev_cta_cred", cTRG: "cod_prev_cta_cred"},
  FK_067 : {tName:"Item da Mov. Cta. Débito", tSRC: "tab_itn_mov_conta_debito", cSRC: "cod_previsao_conta_debito", tTRG: "tab_previsao_conta_debito", cTRG: "cod_previsao_conta_debito"},
  FK_068 : {tName:"", tSRC: "tab_prj_itn", cSRC: "cod_projeto", tTRG: "tab_prj", cTRG: "cod_prj"},
  FK_069 : {tName:"Item da Lista de Compra", tSRC: "tab_lstcmp_itntcmp", cSRC: "cod_produto", tTRG: "tab_produto", cTRG: "cod_produto"},
  FK_070 : {tName:"Item de OS Externo", tSRC: "tab_itn_os_externo", cSRC: "cod_produto_int_os_externo", tTRG: "tab_produto", cTRG: "cod_produto"},
  FK_071 : {tName:"Item de OSI", tSRC: "tab_itn_osi", cSRC: "cod_prod_itn_osi", tTRG: "tab_produto", cTRG: "cod_produto"},
  FK_072 : {tName:"Item de Cálculo", tSRC: "tab_itn_calculo", cSRC: "cod_produto", tTRG: "tab_produto", cTRG: "cod_produto"},
  FK_073 : {tName:"Item de Proposta", tSRC: "tab_itn_proposta", cSRC: "cod_produto_itn_proposta", tTRG: "tab_produto", cTRG: "cod_produto"},
  FK_074 : {tName:"", tSRC: "tab_propxgrp", cSRC: "cod_propgrp", tTRG: "tab_propgrp", cTRG: "cod_propgrp"},
  FK_075 : {tName:"", tSRC: "tab_propxgrp", cSRC: "cod_proposta", tTRG: "tab_propostas", cTRG: "cod_proposta"},
  FK_076 : {tName:"Condiçõe Específicas", tSRC: "tab_cond_especificas", cSRC: "cod_proposta", tTRG: "tab_propostas", cTRG: "cod_proposta"},
  FK_077 : {tName:"Item de Proposta", tSRC: "tab_itn_proposta", cSRC: "cod_proposta_itn_proposta", tTRG: "tab_propostas", cTRG: "cod_proposta"},
  FK_078 : {tName:"Registro da Proposta", tSRC: "tab_registro_proposta", cSRC: "cod_proposta", tTRG: "tab_propostas", cTRG: "cod_proposta"},
  FK_079 : {tName:"Proposta x Grp. Fornecedor", tSRC: "tab_propxgrpfor", cSRC: "cod_propxgrp", tTRG: "tab_propxgrp", cTRG: "cod_propxgrp"},
  FK_080 : {tName:"", tSRC: "tab_propxgrpforxnf", cSRC: "cod_propxgrpfor", tTRG: "tab_propxgrpfor", cTRG: "cod_propxgrpfor"},
  FK_081 : {tName:"Cliente", tSRC: "tab_clientes", cSRC: "cod_ramo_ativ", tTRG: "tab_ram_ativ", cTRG: "cod_ram_ativ"},
  FK_082 : {tName:"Item de Romaneio", tSRC: "tab_itn_romaneio", cSRC: "cod_romaneio", tTRG: "tab_romaneio", cTRG: "cod_romaneio"},
  FK_083 : {tName:"Prev. Cta. Débito", tSRC: "tab_previsao_conta_debito", cSRC: "cod_sub_tip_conta_debito", tTRG: "tab_sub_tip_conta_debito", cTRG: "cod_sub_tip_conta_debito"},
  FK_084 : {tName:"Produto", tSRC: "tab_produto", cSRC: "cod_arredondamento_produto", tTRG: "tab_tip_arredondamento", cTRG: "cod_tip_arredondamento"},
  FK_085 : {tName:"Subtipo Cta. Débito", tSRC: "tab_sub_tip_conta_debito", cSRC: "cod_tip_conta_debito", tTRG: "tab_tip_conta_debito", cTRG: "cod_tip_conta_debito"},
  FK_086 : {tName:"OS", tSRC: "tab_os", cSRC: "cod_tip_instalacao_os", tTRG: "tab_tip_instalacao", cTRG: "cod_tip_instalacao"},
  FK_087 : {tName:"Proposta", tSRC: "tab_propostas", cSRC: "cod_tip_instalacao", tTRG: "tab_tip_instalacao", cTRG: "cod_tip_instalacao"},
  FK_088 : {tName:"Mov. Cta. Débito", tSRC: "tab_mov_conta_debito", cSRC: "cod_tip_mov_banco", tTRG: "tab_tip_mov", cTRG: "cod_tip_mov"},
  FK_089 : {tName:"Nota Fiscal", tSRC: "tab_nf", cSRC: "cod_tip_nf", tTRG: "tab_tip_nf", cTRG: "cod_tip_nf"},
  FK_090 : {tName:"", tSRC: "tab_fecha_os", cSRC: "cod_tip_nf", tTRG: "tab_tip_nf", cTRG: "cod_tip_nf"},
  FK_091 : {tName:"Outras Receitas", tSRC: "tab_outras_receitas", cSRC: "cod_tip_outras_receitas", tTRG: "tab_tip_outras_receitas", cTRG: "cod_tip_outras_receitas"},
  FK_092 : {tName:"Cotação x Fornecedor", tSRC: "tab_lstcota_x_fornec", cSRC: "cod_tip_pgfor", tTRG: "tab_tip_pagamento", cTRG: "cod_tip_pagamento"},
  FK_093 : {tName:"Tp Pgto x Fornecedor", tSRC: "tab_ass_tip_pag_forn", cSRC: "cod_tip_pagamento", tTRG: "tab_tip_pagamento", cTRG: "cod_tip_pagamento"},
  FK_094 : {tName:"Ordem de Compra", tSRC: "tab_ordem_compra", cSRC: "cod_tip_pag", tTRG: "tab_tip_pagamento", cTRG: "cod_tip_pagamento"},
  FK_095 : {tName:"Produto", tSRC: "tab_produto", cSRC: "cod_tip_produto", tTRG: "tab_tip_produto", cTRG: "cod_tip_produto"},
  FK_096 : {tName:"Fornecedor", tSRC: "tab_fornecedor", cSRC: "cod_reg_fiscal_fornecedor", tTRG: "tab_tip_reg_fornecedor", cTRG: "cod_tip_reg_fornecedor"},
  FK_097 : {tName:"Fornecedor", tSRC: "tab_fornecedor", cSRC: "cod_tip_fornecedor", tTRG: "tab_tipo_fornecedor", cTRG: "cod_tip_fornecedor"},
  FK_098 : {tName:"Veículo Transportador", tSRC: "tab_carro_transportador", cSRC: "cod_tranportador", tTRG: "tab_transportador", cTRG: "cod_transportador"},
  FK_099 : {tName:"Item Cotação x Fornecedor", tSRC: "tab_lstcotaxfor_itn", cSRC: "cod_un_med", tTRG: "tab_unidade", cTRG: "cod_unidade"},
  FK_100 : {tName:"Produto", tSRC: "tab_produto", cSRC: "cod_unidade_produto", tTRG: "tab_unidade", cTRG: "cod_unidade"},
  FK_101 : {tName:"Lista de Compra", tSRC: "tab_lstcmp", cSRC: "cod_usucria", tTRG: "##sys_usu", cTRG: "cod_usu"},
  FK_102 : {tName:"Lista de Cotação", tSRC: "tab_lstcota", cSRC: "cod_usucria", tTRG: "##sys_usu", cTRG: "cod_usu"},
  FK_103 : {tName:"Lista de Cotação", tSRC: "tab_lstcota", cSRC: "cod_usuautsol", tTRG: "##sys_usu", cTRG: "cod_usu"},
  FK_104 : {tName:"Lista de Cotação", tSRC: "tab_lstcota", cSRC: "cod_usuautcota", tTRG: "##sys_usu", cTRG: "cod_usu"},
  FK_105 : {tName:"Sessão do Usuário", tSRC: "##sys_session", cSRC: "cod_usu", tTRG: "##sys_usu", cTRG: "cod_usu"},
  FK_106 : {tName:"Ordem de Compra", tSRC: "tab_ordem_compra", cSRC: "cod_usu_fec_ordem_compra", tTRG: "##sys_usu", cTRG: "cod_usu"},
  FK_107 : {tName:"Ordem de Compra", tSRC: "tab_ordem_compra", cSRC: "cod_usu_aut_ordem_compra", tTRG: "##sys_usu", cTRG: "cod_usu"},
  FK_108 : {tName:"Permissões do Usuário", tSRC: "tab_perm_usu", cSRC: "cod_usu", tTRG: "##sys_usu", cTRG: "cod_usu"},
  FK_109 : {tName:"OS", tSRC: "tab_os", cSRC: "cod_vendedor_os", tTRG: "tab_vendedor", cTRG: "cod_vendedor"},
  FK_110 : {tName:"Proposta", tSRC: "tab_propostas", cSRC: "cod_vendedor", tTRG: "tab_vendedor", cTRG: "cod_vendedor"},
  FK_111 : {tName:"Previsão de Créditos", tSRC: "tab_prev_cta_cred", cSRC: "cod_tip_doc", tTRG: "tp_Doc", cTRG: "cod_tpDoc"},
  FK_112 : {tName:"Prev. Cta. Débito", tSRC: "tab_previsao_conta_debito", cSRC: "cod_tip_doc_previsao_conta_debito", tTRG: "tp_Doc", cTRG: "cod_tpDoc"},

  IDX_1  : {tName:"Banco", tSRC: "banco", colsK: ["cod_banco"]},
  IDX_2  : {tName:"Agência Bancária", tSRC: "bco_agencia", colsK: ["cod_banco"]},
  IDX_3  : {tName:"Agência Bancária", tSRC: "bco_agencia", colsK: ["cod_agencia"]},
  IDX_4  : {tName:"Conta Corrente da OS", tSRC: "cc_OS", colsK: ["cod_Os"]},
  IDX_5  : {tName:"Conta Corrente da OS", tSRC: "cc_OS", colsK: ["cod_Osi"]},
  IDX_6  : {tName:"Conta Corrente da OS", tSRC: "cc_OS", colsK: ["os_destino"]},
  IDX_7  : {tName:"Conta Corrente da OS", tSRC: "cc_OS", colsK: ["os_origem"]},
  IDX_8  : {tName:"Acompanhamento da Agenda", tSRC: "tab_agenda_acomp", colsK: ["cod_tpAgenda", "cod_target"]},
  IDX_9  : {tName:"Acompanhamento da Agenda", tSRC: "tab_agenda_acomp", colsK: ["dat_contato"]},
  IDX_10 : {tName:"Acompanhamento da Agenda", tSRC: "tab_agenda_acomp", colsK: ["dat_retorno"]},
  IDX_11 : {tName:"Acompanhamento da Agenda", tSRC: "tab_agenda_acomp", colsK: ["cod_proposta"]},
  IDX_12 : {tName:"Acompanhamento da Agenda", tSRC: "tab_agenda_acomp", colsK: ["cod_oc"]},
  IDX_13 : {tName:"Tp Pgto x Fornecedor", tSRC: "tab_ass_tip_pag_forn", colsK: ["cod_fornecedor"]},
  IDX_14 : {tName:"Tp Pgto x Fornecedor", tSRC: "tab_ass_tip_pag_forn", colsK: ["cod_tip_pagamento"]},
  IDX_15 : {tName:"Tp Pgto x Fornecedor", tSRC: "tab_ass_tip_pag_forn", colsK: ["per_desconto"]},
  IDX_16 : {tName:"Beneficiamento", tSRC: "tab_beneficiamento", colsK: ["idx_aumento"]},
  IDX_17 : {tName:"Beneficiamento", tSRC: "tab_beneficiamento", colsK: ["cod_beneficiamento"]},
  IDX_18 : {tName:"Boleto", tSRC: "tab_boleto", colsK: ["cod_cliente"]},
  IDX_19 : {tName:"Boleto", tSRC: "tab_boleto", colsK: ["cod_nf"]},
  IDX_20 : {tName:"Boleto", tSRC: "tab_boleto", colsK: ["cod_OS"]},
  IDX_21 : {tName:"Boleto", tSRC: "tab_boleto", colsK: ["cod_osi"]},
  IDX_22 : {tName:"Boleto", tSRC: "tab_boleto", colsK: ["cod_tip_nota"]},
  IDX_23 : {tName:"Boleto", tSRC: "tab_boleto", colsK: ["dat_boleto"]},
  IDX_24 : {tName:"Boleto", tSRC: "tab_boleto", colsK: ["dat_pagamento"]},
  IDX_25 : {tName:"Boleto", tSRC: "tab_boleto", colsK: ["nom_cliente"]},
  IDX_26 : {tName:"Boleto", tSRC: "tab_boleto", colsK: ["num_banco_boleto"]},
  IDX_27 : {tName:"", tSRC: "tab_calculo", colsK: ["cod_calculo"]},
  IDX_28 : {tName:"Veículo Transportador", tSRC: "tab_carro_transportador", colsK: ["cod_cidade"]},
  IDX_29 : {tName:"Veículo Transportador", tSRC: "tab_carro_transportador", colsK: ["cod_tranportador"]},
  IDX_30 : {tName:"Cidade", tSRC: "tab_cidade", colsK: ["dsc_cidade"]},
  IDX_31 : {tName:"Cidade", tSRC: "tab_cidade", colsK: ["cod_estado"]},
  IDX_32 : {tName:"Cidade", tSRC: "tab_cidade", colsK: ["cod_cidade"]},
  IDX_33 : {tName:"Cliente", tSRC: "tab_clientes", colsK: ["cgc_cpf_cliente"]},
  IDX_34 : {tName:"Cliente", tSRC: "tab_clientes", colsK: ["ci_ie_cliente"]},
  IDX_35 : {tName:"Cliente", tSRC: "tab_clientes", colsK: ["cod_cid_cliente"]},
  IDX_36 : {tName:"Cliente", tSRC: "tab_clientes", colsK: ["cod_ramo_ativ"]},
  IDX_37 : {tName:"Cliente", tSRC: "tab_clientes", colsK: ["nom_cliente"]},
  IDX_38 : {tName:"Cliente", tSRC: "tab_clientes", colsK: ["cod_cliente"]},
  IDX_39 : {tName:"Condiçõe Específicas", tSRC: "tab_cond_especificas", colsK: ["cod_proposta"]},
  IDX_40 : {tName:"Condução", tSRC: "tab_conducao", colsK: ["cod_conducao"]},
  IDX_41 : {tName:"Conta Bancária", tSRC: "tab_conta_banco", colsK: ["cod_agencia"]},
  IDX_42 : {tName:"Conta Bancária", tSRC: "tab_conta_banco", colsK: ["cod_conta"]},
  IDX_43 : {tName:"Cor Produto", tSRC: "tab_cor_produtos", colsK: ["cod_cor_produtos"]},
  IDX_44 : {tName:"Espessura", tSRC: "tab_espessura", colsK: ["idx_operacional"]},
  IDX_45 : {tName:"Espessura", tSRC: "tab_espessura", colsK: ["cod_espessura"]},
  IDX_46 : {tName:"Estado", tSRC: "tab_estado", colsK: ["cod_pais"]},
  IDX_47 : {tName:"Estado", tSRC: "tab_estado", colsK: ["dsc_estado"]},
  IDX_48 : {tName:"Estado", tSRC: "tab_estado", colsK: ["cod_estado"]},
  IDX_49 : {tName:"", tSRC: "tab_fecha_os", colsK: ["cod_os"]},
  IDX_50 : {tName:"", tSRC: "tab_fecha_os", colsK: ["cod_tip_nf"]},
  IDX_51 : {tName:"", tSRC: "tab_forma_pagamento", colsK: ["cod_tip_pagamento"]},
  IDX_52 : {tName:"Fornecedor", tSRC: "tab_fornecedor", colsK: ["cgc_cpf_fornecedor"]},
  IDX_53 : {tName:"Fornecedor", tSRC: "tab_fornecedor", colsK: ["cod_cid_fornecedor"]},
  IDX_54 : {tName:"Fornecedor", tSRC: "tab_fornecedor", colsK: ["cod_reg_fiscal_fornecedor"]},
  IDX_55 : {tName:"Fornecedor", tSRC: "tab_fornecedor", colsK: ["cod_tip_fornecedor"]},
  IDX_56 : {tName:"Fornecedor", tSRC: "tab_fornecedor", colsK: ["cod_fornecedor"]},
  IDX_57 : {tName:"", tSRC: "tab_frete_ord_compra", colsK: ["cod_fornecedor"]},
  IDX_58 : {tName:"", tSRC: "tab_hist_exclui_nf", colsK: ["cod_nf"]},
  IDX_59 : {tName:"", tSRC: "tab_itn_baixa_itens", colsK: ["cod_itn_baixado"]},
  IDX_60 : {tName:"", tSRC: "tab_itn_baixa_itens", colsK: ["cod_lstcotaforitn"]},
  IDX_61 : {tName:"Item de Cálculo", tSRC: "tab_itn_calculo", colsK: ["cod_calculo"]},
  IDX_62 : {tName:"Item de Cálculo", tSRC: "tab_itn_calculo", colsK: ["cod_comercializacao"]},
  IDX_63 : {tName:"Item de Cálculo", tSRC: "tab_itn_calculo", colsK: ["cod_itn_calculo"]},
  IDX_64 : {tName:"Item de Cálculo", tSRC: "tab_itn_calculo", colsK: ["cod_itncalkit"]},
  IDX_65 : {tName:"Item de Cálculo", tSRC: "tab_itn_calculo", colsK: ["cod_produto"]},
  IDX_66 : {tName:"Item da Forma de Pagamento", tSRC: "tab_itn_forma_pagamento", colsK: ["cod_tip_pagamento_itn_tip_pagamento"]},
  IDX_67 : {tName:"", tSRC: "tab_itn_fornecedor", colsK: ["cod_produto", "cod_fornecedor"]},
  IDX_68 : {tName:"", tSRC: "tab_itn_fornecedor", colsK: ["cod_fornecedor"]},
  IDX_69 : {tName:"Item da Mov. Cta. Débito", tSRC: "tab_itn_mov_conta_debito", colsK: ["cod_mov_conta_debito"]},
  IDX_70 : {tName:"Item da Mov. Cta. Débito", tSRC: "tab_itn_mov_conta_debito", colsK: ["cod_previsao_conta_debito"]},
  IDX_71 : {tName:"Item da Mov. Cta. Crédito", tSRC: "tab_itn_mov_cta_cred", colsK: ["cod_mov_cta_cred"]},
  IDX_72 : {tName:"Item da Mov. Cta. Crédito", tSRC: "tab_itn_mov_cta_cred", colsK: ["cod_prev_cta_cred"]},
  IDX_73 : {tName:"Item da Mov. Cta. Crédito 2.0", tSRC: "tab_itn_mov_cta_cred_001", colsK: ["cod_mov_cta_cred"]},
  IDX_74 : {tName:"Item da Mov. Cta. Crédito 2.0", tSRC: "tab_itn_mov_cta_cred_001", colsK: ["cod_prev_cta_cred"]},
  IDX_75 : {tName:"Item da Mov. Cta. Outras Receitas", tSRC: "tab_itn_mov_cta_outras_receitas", colsK: ["cod_mov_cta_cred"]},
  IDX_76 : {tName:"Item da Mov. Cta. Outras Receitas", tSRC: "tab_itn_mov_cta_outras_receitas", colsK: ["cod_prev_cta_outras_receitas"]},
  IDX_77 : {tName:"", tSRC: "tab_itn_nf_outras_entradas", colsK: ["cod_movimentacao"]},
  IDX_78 : {tName:"", tSRC: "tab_itn_ordem_compra", colsK: ["cod_lstcotaxforitn"]},
  IDX_79 : {tName:"", tSRC: "tab_itn_ordem_compra", colsK: ["cod_ordem_compra", "cod_produto"]},
  IDX_80 : {tName:"", tSRC: "tab_itn_ordem_compra", colsK: ["cod_ordem_compra"]},
  IDX_81 : {tName:"", tSRC: "tab_itn_ordem_compra", colsK: ["cod_itn_ordem_compra"]},
  IDX_82 : {tName:"Item de OS Externo", tSRC: "tab_itn_os_externo", colsK: ["cod_tip_comercializacao"]},
  IDX_83 : {tName:"Item de OS Externo", tSRC: "tab_itn_os_externo", colsK: ["idt_desc_itn_os_externo"]},
  IDX_84 : {tName:"Item de OS Externo", tSRC: "tab_itn_os_externo", colsK: ["cod_os_itn_os_externo", "cod_produto_int_os_externo"]},
  IDX_85 : {tName:"Item de OS Externo", tSRC: "tab_itn_os_externo", colsK: ["cod_produto_int_os_externo"]},
  IDX_86 : {tName:"Item OS Externa", tSRC: "tab_itn_os_interna", colsK: ["cod_osi_provedora"]},
  IDX_87 : {tName:"Item OS Externa", tSRC: "tab_itn_os_interna", colsK: ["COD_OSI"]},
  IDX_88 : {tName:"Item de OSI", tSRC: "tab_itn_osi", colsK: ["cod_comercializacao"]},
  IDX_89 : {tName:"Item de OSI", tSRC: "tab_itn_osi", colsK: ["cod_osi"]},
  IDX_90 : {tName:"Item de OSI", tSRC: "tab_itn_osi", colsK: ["cod_prod_itn_osi"]},
  IDX_91 : {tName:"Item de OSI", tSRC: "tab_itn_osi", colsK: ["COD_ITN_OSI"]},
  IDX_92 : {tName:"Item de Proposta", tSRC: "tab_itn_proposta", colsK: ["cod_proposta_itn_proposta"]},
  IDX_93 : {tName:"Item de Proposta", tSRC: "tab_itn_proposta", colsK: ["cod_tip_comercializacao"]},
  IDX_94 : {tName:"Item de Proposta", tSRC: "tab_itn_proposta", colsK: ["cod_produto_itn_proposta"]},
  IDX_95 : {tName:"Item de Romaneio", tSRC: "tab_itn_romaneio", colsK: ["cod_osi"]},
  IDX_96 : {tName:"Item de Romaneio", tSRC: "tab_itn_romaneio", colsK: ["cod_romaneio"]},
  IDX_97 : {tName:"Lista de Compra", tSRC: "tab_lstcmp", colsK: ["cod_usucria"]},
  IDX_98 : {tName:"Lista de Compra", tSRC: "tab_lstcmp", colsK: ["cod_lst"]},
  IDX_99 : {tName:"Item da Lista de Compra", tSRC: "tab_lstcmp_itntcmp", colsK: ["cod_lst", "cod_produto"]},
  IDX_100: {tName:"Item da Lista de Compra", tSRC: "tab_lstcmp_itntcmp", colsK: ["cod_lst"]},
  IDX_101: {tName:"Item da Lista de Compra", tSRC: "tab_lstcmp_itntcmp", colsK: ["cod_produto"]},
  IDX_102: {tName:"Item da Lista de Compra", tSRC: "tab_lstcmp_itntcmp", colsK: ["cod_itn"]},
  IDX_103: {tName:"Lista de Cotação", tSRC: "tab_lstcota", colsK: ["cod_usucria"]},
  IDX_104: {tName:"Lista de Cotação", tSRC: "tab_lstcota", colsK: ["cod_usuautsol"]},
  IDX_105: {tName:"Lista de Cotação", tSRC: "tab_lstcota", colsK: ["cod_usuautcota"]},
  IDX_106: {tName:"Lista de Cotação", tSRC: "tab_lstcota", colsK: ["cod_lst"]},
  IDX_107: {tName:"Item da Cotação", tSRC: "tab_lstcota_itn", colsK: ["cod_lstcota"]},
  IDX_108: {tName:"Item da Cotação", tSRC: "tab_lstcota_itn", colsK: ["cod_lstcmp_itn"]},
  IDX_109: {tName:"Item da Cotação", tSRC: "tab_lstcota_itn", colsK: ["cod_oc"]},
  IDX_110: {tName:"Item da Cotação", tSRC: "tab_lstcota_itn", colsK: ["cod_itn"]},
  IDX_111: {tName:"Cotação x Fornecedor", tSRC: "tab_lstcota_x_fornec", colsK: ["cod_lst", "cod_fornec"]},
  IDX_112: {tName:"Cotação x Fornecedor", tSRC: "tab_lstcota_x_fornec", colsK: ["cod_lst"]},
  IDX_113: {tName:"Cotação x Fornecedor", tSRC: "tab_lstcota_x_fornec", colsK: ["cod_fornec"]},
  IDX_114: {tName:"Cotação x Fornecedor", tSRC: "tab_lstcota_x_fornec", colsK: ["cod_tip_pgfor"]},
  IDX_115: {tName:"Cotação x Fornecedor", tSRC: "tab_lstcota_x_fornec", colsK: ["cod_lstcotaxfor"]},
  IDX_116: {tName:"Item Cotação x Fornecedor", tSRC: "tab_lstcotaxfor_itn", colsK: ["cod_lstcotaxfor", "cod_itn", "cod_un_med"]},
  IDX_117: {tName:"Item Cotação x Fornecedor", tSRC: "tab_lstcotaxfor_itn", colsK: ["cod_lstcotaxfor"]},
  IDX_118: {tName:"Item Cotação x Fornecedor", tSRC: "tab_lstcotaxfor_itn", colsK: ["cod_itn"]},
  IDX_119: {tName:"Item Cotação x Fornecedor", tSRC: "tab_lstcotaxfor_itn", colsK: ["cod_un_med"]},
  IDX_120: {tName:"Item Cotação x Fornecedor", tSRC: "tab_lstcotaxfor_itn", colsK: ["cod_lstcotaforitn"]},
  IDX_121: {tName:"Mov. Cta. Débito", tSRC: "tab_mov_conta_debito", colsK: ["cod_conta_banco_debito"]},
  IDX_122: {tName:"Mov. Cta. Débito", tSRC: "tab_mov_conta_debito", colsK: ["cod_tip_mov_banco"]},
  IDX_123: {tName:"Mov. Cta. Débito", tSRC: "tab_mov_conta_debito", colsK: ["cod_mov_conta_debito"]},
  IDX_124: {tName:"Mov. Cta Crédito", tSRC: "tab_mov_cta_cred", colsK: ["cod_conta_bco_cred"]},
  IDX_125: {tName:"Mov. Cta Crédito", tSRC: "tab_mov_cta_cred", colsK: ["cod_mov_cta_cred"]},
  IDX_126: {tName:"Mov. Cta Crédito 2.0", tSRC: "tab_mov_cta_cred_001", colsK: ["cod_conta_bco_cred"]},
  IDX_127: {tName:"Mov. Cta Crédito 2.0", tSRC: "tab_mov_cta_cred_001", colsK: ["cod_mov_cta_cred"]},
  IDX_128: {tName:"Mov. Cta. Créd. Outras Receitas", tSRC: "tab_mov_cta_outras_receitas", colsK: ["cod_conta_bco_cred"]},
  IDX_129: {tName:"Mov. Cta. Créd. Outras Receitas", tSRC: "tab_mov_cta_outras_receitas", colsK: ["cod_mov_cta_cred"]},
  IDX_130: {tName:"Nota Fiscal", tSRC: "tab_nf", colsK: ["cod_os"]},
  IDX_131: {tName:"Nota Fiscal", tSRC: "tab_nf", colsK: ["cod_osi"]},
  IDX_132: {tName:"Nota Fiscal", tSRC: "tab_nf", colsK: ["cod_tip_nf"]},
  IDX_133: {tName:"Nota Fiscal", tSRC: "tab_nf", colsK: ["num_nf", "dat_nf"]},
  IDX_134: {tName:"Nota Fiscal", tSRC: "tab_nf", colsK: ["cod_nf"]},
  IDX_135: {tName:"", tSRC: "tab_nfe_contingencia_just", colsK: ["NumNF", "TipoEmiss", "DataHora_Entr_Cont"]},
  IDX_136: {tName:"", tSRC: "tab_nfs_outras_entrandas", colsK: ["cod_cliente"]},
  IDX_137: {tName:"", tSRC: "tab_nfs_outras_entrandas", colsK: ["idx_icms"]},
  IDX_138: {tName:"", tSRC: "tab_nfs_outras_entrandas", colsK: ["idx_ipi"]},
  IDX_139: {tName:"", tSRC: "tab_nfs_outras_entrandas", colsK: ["cod_mov_movimentacao"]},
  IDX_140: {tName:"", tSRC: "tab_objetos", colsK: ["cod_objeto"]},
  IDX_141: {tName:"", tSRC: "tab_ordem_categoria", colsK: ["cod_categoria"]},
  IDX_142: {tName:"Ordem de Compra", tSRC: "tab_ordem_compra", colsK: ["cod_fornecedor"]},
  IDX_143: {tName:"Ordem de Compra", tSRC: "tab_ordem_compra", colsK: ["cod_tip_pag"]},
  IDX_144: {tName:"Ordem de Compra", tSRC: "tab_ordem_compra", colsK: ["cod_ordem_compra"]},
  IDX_145: {tName:"OS", tSRC: "tab_os", colsK: ["cod_cliente_os"]},
  IDX_146: {tName:"OS", tSRC: "tab_os", colsK: ["cod_os_provedora"]},
  IDX_147: {tName:"OS", tSRC: "tab_os", colsK: ["cod_proposta"]},
  IDX_148: {tName:"OS", tSRC: "tab_os", colsK: ["cod_tip_conducao_os"]},
  IDX_149: {tName:"OS", tSRC: "tab_os", colsK: ["cod_tip_instalacao_os"]},
  IDX_150: {tName:"OS", tSRC: "tab_os", colsK: ["cod_tip_pagamento_os"]},
  IDX_151: {tName:"OS", tSRC: "tab_os", colsK: ["cod_vendedor_os"]},
  IDX_152: {tName:"OS", tSRC: "tab_os", colsK: ["cod_cid_entrega_os"]},
  IDX_153: {tName:"OS", tSRC: "tab_os", colsK: ["cod_cid_cobranca_os"]},
  IDX_154: {tName:"OS", tSRC: "tab_os", colsK: ["cod_cid_fatura_os"]},
  IDX_155: {tName:"OS", tSRC: "tab_os", colsK: ["COD_OS"]},
  IDX_156: {tName:"Outras Receitas", tSRC: "tab_outras_receitas", colsK: ["cod_tip_outras_receitas"]},
  IDX_157: {tName:"Outras Receitas", tSRC: "tab_outras_receitas", colsK: ["cod_outras_receitas"]},
  IDX_158: {tName:"", tSRC: "tab_pais", colsK: ["cod_pais"]},
  IDX_159: {tName:"Permissões do Usuário", tSRC: "tab_perm_usu", colsK: ["cod_usu", "cod_objeto"]},
  IDX_160: {tName:"Permissões do Usuário", tSRC: "tab_perm_usu", colsK: ["cod_objeto"]},
  IDX_161: {tName:"Permissões do Usuário", tSRC: "tab_perm_usu", colsK: ["cod_usu"]},
  IDX_162: {tName:"Previsão de Créditos", tSRC: "tab_prev_cta_cred", colsK: ["cod_Bco"]},
  IDX_163: {tName:"Previsão de Créditos", tSRC: "tab_prev_cta_cred", colsK: ["cod_BcoAg"]},
  IDX_164: {tName:"Previsão de Créditos", tSRC: "tab_prev_cta_cred", colsK: ["cod_prev_cta_cred"]},
  IDX_165: {tName:"Previsão de Créditos", tSRC: "tab_prev_cta_cred", colsK: ["cod_tip_doc"]},
  IDX_166: {tName:"Prev. Cta. Débito", tSRC: "tab_previsao_conta_debito", colsK: ["cod_sub_tip_conta_debito"]},
  IDX_167: {tName:"Prev. Cta. Débito", tSRC: "tab_previsao_conta_debito", colsK: ["cod_tip_doc_previsao_conta_debito"]},
  IDX_168: {tName:"Prev. Cta. Débito", tSRC: "tab_previsao_conta_debito", colsK: ["dat_comp_prev_deb"]},
  IDX_169: {tName:"Prev. Cta. Débito", tSRC: "tab_previsao_conta_debito", colsK: ["dat_previsao_conta_debito"]},
  IDX_170: {tName:"Prev. Cta. Débito", tSRC: "tab_previsao_conta_debito", colsK: ["dsc_previsao_conta_debito"]},
  IDX_171: {tName:"Prev. Cta. Débito", tSRC: "tab_previsao_conta_debito", colsK: ["num_doc_previsao_conta_debito"]},
  IDX_172: {tName:"Prev. Cta. Débito", tSRC: "tab_previsao_conta_debito", colsK: ["cod_previsao_conta_debito"]},
  IDX_173: {tName:"", tSRC: "tab_prj", colsK: ["num_projeto"]},
  IDX_174: {tName:"", tSRC: "tab_prj", colsK: ["cod_prj"]},
  IDX_175: {tName:"", tSRC: "tab_prj_itn", colsK: ["cod_itn_calculo"]},
  IDX_176: {tName:"", tSRC: "tab_prj_itn", colsK: ["cod_itn_osi"]},
  IDX_177: {tName:"", tSRC: "tab_prj_itn", colsK: ["cod_produto"]},
  IDX_178: {tName:"", tSRC: "tab_prj_itn", colsK: ["cod_projeto"]},
  IDX_179: {tName:"Produto", tSRC: "tab_produto", colsK: ["cod_arredondamento_produto"]},
  IDX_180: {tName:"Produto", tSRC: "tab_produto", colsK: ["cod_cor_produto"]},
  IDX_181: {tName:"Produto", tSRC: "tab_produto", colsK: ["cod_espessura"]},
  IDX_182: {tName:"Produto", tSRC: "tab_produto", colsK: ["cod_produto_primario"]},
  IDX_183: {tName:"Produto", tSRC: "tab_produto", colsK: ["cod_tip_produto"]},
  IDX_184: {tName:"Produto", tSRC: "tab_produto", colsK: ["cod_unidade_produto"]},
  IDX_185: {tName:"Produto", tSRC: "tab_produto", colsK: ["idtCC"]},
  IDX_186: {tName:"Produto", tSRC: "tab_produto", colsK: ["cod_produto"]},
  IDX_187: {tName:"", tSRC: "tab_produto_kititem", colsK: ["cod_prodkit", "cod_prodkititem", "idt_alt", "idt_larg"]},
  IDX_188: {tName:"", tSRC: "tab_propgrp", colsK: ["cod_propgrp"]},
  IDX_189: {tName:"Proposta", tSRC: "tab_propostas", colsK: ["cod_cid"]},
  IDX_190: {tName:"Proposta", tSRC: "tab_propostas", colsK: ["cod_cliente"]},
  IDX_191: {tName:"Proposta", tSRC: "tab_propostas", colsK: ["cod_tip_conducao"]},
  IDX_192: {tName:"Proposta", tSRC: "tab_propostas", colsK: ["cod_tip_instalacao"]},
  IDX_193: {tName:"Proposta", tSRC: "tab_propostas", colsK: ["cod_tip_pagamento"]},
  IDX_194: {tName:"Proposta", tSRC: "tab_propostas", colsK: ["cod_vendedor"]},
  IDX_195: {tName:"Proposta", tSRC: "tab_propostas", colsK: ["cod_proposta"]},
  IDX_196: {tName:"", tSRC: "tab_propxgrp", colsK: ["cod_proposta"]},
  IDX_197: {tName:"", tSRC: "tab_propxgrp", colsK: ["cod_propgrp"]},
  IDX_198: {tName:"", tSRC: "tab_propxgrp", colsK: ["cod_propxgrp"]},
  IDX_199: {tName:"Proposta x Grp. Fornecedor", tSRC: "tab_propxgrpfor", colsK: ["cod_propxgrp", "cod_fornec"]},
  IDX_200: {tName:"Proposta x Grp. Fornecedor", tSRC: "tab_propxgrpfor", colsK: ["cod_propxgrp"]},
  IDX_201: {tName:"Proposta x Grp. Fornecedor", tSRC: "tab_propxgrpfor", colsK: ["cod_fornec"]},
  IDX_202: {tName:"Proposta x Grp. Fornecedor", tSRC: "tab_propxgrpfor", colsK: ["cod_propxgrpfor"]},
  IDX_203: {tName:"", tSRC: "tab_propxgrpforxnf", colsK: ["cod_propxgrpfor"]},
  IDX_204: {tName:"Ramo Atividade", tSRC: "tab_ram_ativ", colsK: ["cod_ram_ativ"]},
  IDX_205: {tName:"Registro da Proposta", tSRC: "tab_registro_proposta", colsK: ["cod_proposta"]},
  IDX_206: {tName:"Registro da Proposta", tSRC: "tab_registro_proposta", colsK: ["cod_tip_registro_proposta"]},
  IDX_207: {tName:"Romaneio", tSRC: "tab_romaneio", colsK: ["cod_osi"]},
  IDX_208: {tName:"Romaneio", tSRC: "tab_romaneio", colsK: ["cod_transportador"]},
  IDX_209: {tName:"Romaneio", tSRC: "tab_romaneio", colsK: ["cod_romaneio"]},
  IDX_210: {tName:"Sessão do Usuário", tSRC: "##sys_session", colsK: ["cod_usu"]},
  IDX_211: {tName:"Subtipo Cta. Débito", tSRC: "tab_sub_tip_conta_debito", colsK: ["cod_tip_conta_debito"]},
  IDX_212: {tName:"Subtipo Cta. Débito", tSRC: "tab_sub_tip_conta_debito", colsK: ["cod_sub_tip_conta_debito"]},
  IDX_213: {tName:"Tipo Arredondamento", tSRC: "tab_tip_arredondamento", colsK: ["cod_tip_arredondamento"]},
  IDX_214: {tName:"Tipo Cta. Débito", tSRC: "tab_tip_conta_debito", colsK: ["cod_tip_conta_debito"]},
  IDX_215: {tName:"Tipo Instalação", tSRC: "tab_tip_instalacao", colsK: ["cod_tip_instalacao"]},
  IDX_216: {tName:"Tipo Movimento", tSRC: "tab_tip_mov", colsK: ["cod_tip_mov"]},
  IDX_217: {tName:"Tipo Nota Fiscal", tSRC: "tab_tip_nf", colsK: ["idx_cofins"]},
  IDX_218: {tName:"Tipo Nota Fiscal", tSRC: "tab_tip_nf", colsK: ["idx_cont_social"]},
  IDX_219: {tName:"Tipo Nota Fiscal", tSRC: "tab_tip_nf", colsK: ["idx_i_r"]},
  IDX_220: {tName:"Tipo Nota Fiscal", tSRC: "tab_tip_nf", colsK: ["idx_pis"]},
  IDX_221: {tName:"Tipo Nota Fiscal", tSRC: "tab_tip_nf", colsK: ["cod_tip_nf"]},
  IDX_222: {tName:"Tipo Outras Receitas", tSRC: "tab_tip_outras_receitas", colsK: ["cod_tip_outras_receitas"]},
  IDX_223: {tName:"Tipo Pagamento", tSRC: "tab_tip_pagamento", colsK: ["cod_tip_pagamento"]},
  IDX_224: {tName:"Tipo Produto", tSRC: "tab_tip_produto", colsK: ["idtCC"]},
  IDX_225: {tName:"Tipo Produto", tSRC: "tab_tip_produto", colsK: ["cod_tip_produto"]},
  IDX_226: {tName:"Tipo Reg. Fornecedor", tSRC: "tab_tip_reg_fornecedor", colsK: ["cod_tip_reg_fornecedor"]},
  IDX_227: {tName:"Tipo Fornecedor", tSRC: "tab_tipo_fornecedor", colsK: ["cod_tip_fornecedor"]},
  IDX_228: {tName:"Transportador", tSRC: "tab_transportador", colsK: ["cod_cidade"]},
  IDX_229: {tName:"Transportador", tSRC: "tab_transportador", colsK: ["cod_transportador"]},
  IDX_230: {tName:"Unidade de Medida", tSRC: "tab_unidade", colsK: ["cod_unidade"]},
  IDX_231: {tName:"Usuário", tSRC: "##sys_usu", colsK: ["idt_usrativo"]},
  IDX_232: {tName:"Usuário", tSRC: "##sys_usu", colsK: ["cod_usu"]},
  IDX_233: {tName:"Vendedor", tSRC: "tab_vendedor", colsK: ["cod_vendedor"]},
  IDX_235: {tName:"Tipo Documento", tSRC: "tp_Doc", colsK: ["cod_tpDoc"]},
  IDX_234: {tName:"Arquivos Anexos", tSRC: "tabFile", colsK: ["codTpReg", "codTarget", "ord"]}
}

function getErrMsg(flSrc, pvSTR, pvNERR, objErr, req){
  // console.log(`\n\n[getErrMsg]\nfl: ${fl}.${pvSTR}\nobjErr:`, objErr)
  
  if(objErr?.sql??null) {
    while (objErr.sql.lastIndexOf('db10_0001')>0){objErr.sql = objErr.sql.replaceAll('db10_0001', 'DB_DATA')}
    while (objErr.sql.lastIndexOf('\\n')>0){objErr.sql = objErr.sql.replaceAll('\\n', '')}
    while (objErr.sql.lastIndexOf('  ')>0){objErr.sql = objErr.sql.replaceAll('  ', '')}
  }
  
  if(objErr?.sqlMessage??null) {
    while (objErr.sqlMessage.lastIndexOf('db10_0001')>0){objErr.sqlMessage = objErr.sqlMessage.replaceAll('db10_0001', 'DB_DATA')}
    while (objErr.sqlMessage.lastIndexOf('\\n')>0){objErr.sqlMessage = objErr.sqlMessage.replaceAll('\\n', '')}
    while (objErr.sqlMessage.lastIndexOf('  ')>0){objErr.sqlMessage = objErr.sqlMessage.replaceAll('  ', '')}
  }
  
  let vK, sK, sK0, sK1, sK2, oErr0, oErr1;
  // <editor-fold defaultstate="collapsed" desc="... Error DEFINITION"> //GEN-BEGIN:Error DEFINITION
  // console.log(`fl: ${fl}.${pvSTR} err.name:`, err.name)
  // console.log(`fl: ${fl}.${pvSTR} err.message:`, err.message)
  // console.log(`fl: ${fl}.${pvSTR} err.stack:`, err.stack)
/*
  if (objErr instanceof TypeError) {
    // declarações para manipular exceções TypeError
    console.log(`fl: ${fl}.${pvSTR} TypeError:`, objErr)
  } else if (objErr instanceof RangeError) {
    // declarações para manipular exceções RangeError
    console.log(`fl: ${fl}.${pvSTR} RangeError:`, objErr)
  } else if (objErr instanceof EvalError) {
    // declarações para manipular exceções EvalError
    console.log(`fl: ${fl}.${pvSTR} EvalError:`, objErr)
  } else {
    // declarações para manipular quaisquer exceções não especificadas
  }
*/
  // </editor-fold>//GEN-END:Error DEFINITION
  pvNERR = pvNERR + objErr.errno;
  if (req){
    oErr0 = {
      originalUrl:req.originalUrl,
      method:req.method,
      body:req.body,
      params:req.params,
      query:req.query,
      usuario:(req.session
               ?(req.session.user
                 ?{cod_usu:req.session.user.cod_usu, nom_usu:req.session.user.nom_usu, ip:req.session.user.ip, sessID:req.session.user.sessID}
                 :{})
               :{}),
    }
  }
  // console.log(`\n********** fl: ${fl}, objErr:\n`, objErr,'\n**********\n' );
  
  switch(true){
    case (objErr.errno===1062):
      // console.log(`fl: ${flSrc}, objErr.errno: ${objErr.errno}, objErr.sqlMessage: ${objErr.sqlMessage}` );
      vK = objErr.sqlMessage.split("'"); sK0 = vK[1].toUpperCase(); sK1 = vK[3].toUpperCase();
      // console.log('vK:', vK,`; sK0: ${sK0}, sK1: ${sK1}` );
      sK = `A chave '${sK0}' já existe em '${(vtK_TBL[sK1].tName??vtK_TBL[sK1].tSRC).toUpperCase()}'`;
      oErr1 = {error:true, fl:flSrc, fnc:pvSTR, nerr:pvNERR, errno:objErr.errno, sqlMessage:objErr.sqlMessage, sKey: sK0??'noKey', message:sK, qry:objErr.sql??objErr.qry??''};
      break;
    case (objErr.errno===1146):
      vK = objErr.sqlMessage.split("'"); sK0 = vK[1].split(".")[1].toUpperCase();
      sK = `O conjunto de informações denominado '${sK0}' não foi encontrado.'`;
      oErr1 = {error:true, fl:flSrc, fnc:pvSTR, nerr:pvNERR, errno:objErr.errno, sqlMessage:objErr.sqlMessage, message:sK, qry:objErr.sql??objErr.qry??''};
      break;
    case (objErr.errno===1366):
      // console.log(`fl: ${flSrc}, objErr.errno: ${objErr.errno}, objErr.sqlMessage: ${objErr.sqlMessage}` );
      vK = objErr.sqlMessage.split("`"); sK0 = vK[1].toUpperCase(); sK1 = vK[5].toUpperCase();
      // console.log('vK:', vK,`; sK0: ${sK0}, sK1: ${sK1}` );
      sK = `Valor incorreto para: '${sK1}'`;
      oErr1 = {error:true, fl:flSrc, fnc:pvSTR, nerr:pvNERR, errno:objErr.errno, sqlMessage:objErr.sqlMessage, sKey: sK1??'noKey', message:sK, qry:objErr.sql??objErr.qry??''};
      break;
    case (objErr.errno===1406):
      //console.log(`fl: ${flSrc}, objErr.errno: ${objErr.errno}, objErr.sqlMessage: ${objErr.sqlMessage}` );
      //"sqlMessage": "Data too long for column 'dsc_tip_pagamento' at row 1"
      vK = (objErr.sqlMessage.split(" ")); //sK0 = vK[7]?.toUpperCase()??''; sK1 = vK[5].toUpperCase(); console.log('vK:', vK,`; sK0: ${sK0}, sK1: ${sK1}` );
      sK0 = vK[5].replaceAll("'",'').toUpperCase();
      sK = `Quantidade de caracteres excede o tamanho do campo: '${sK0}'`;
      oErr1 = {error:true, fl:flSrc, fnc:pvSTR, nerr:pvNERR, errno:objErr.errno, sqlMessage:objErr.sqlMessage, sKey: sK0??'noKey', message:sK, qry:objErr.sql??objErr.qry??''};
      break;
    case (objErr.errno===1451):
      // console.log(`fl: ${flSrc}, objErr.errno: ${objErr.errno}, objErr.sqlMessage: ${objErr.sqlMessage}` );
      //              Cannot delete or update a parent row: a foreign key constraint fails (`db10_0001`.`tab_lstcota_x_fornec`, CONSTRAINT `FK_031`
      //"sqlMessage":"Cannot delete or update a parent row: a foreign key constraint fails (`db10_0001`.`tab_os`, CONSTRAINT `FK_017` ...> objetivo=`FK_NNN`
      vK = (objErr.sqlMessage.split("`")); sK0 = vK[7].toUpperCase(); sK1 = vK[5].toUpperCase();
      // console.log('vK:', vK,`; sK0: ${sK0}, sK1: ${sK1}` );
      sK = `Impossível executar. Este registro está associado em: '${(vtK_TBL[sK1]?.tName??vtK_TBL[sK1]?.tSRC).toUpperCase()}'`;
      oErr1 = {error:true, fl:flSrc, fnc:pvSTR, nerr:pvNERR, errno:objErr.errno, sqlMessage:objErr.sqlMessage, message:sK??'noInfo', qry:objErr.sql??objErr.qry??''};
      break;
    case (objErr.errno===1452):
      //"sqlMessage":"Cannot add or update a child row: a foreign key constraint fails (`db10_0001`.`tab_clientes`, CONSTRAINT `FK_010` FOREIGN KEY (`cod_cid_cliente`) REFERENCES `tab_cidade` (`cod_cidade`)) ...> objetivo=`FK_010`
      vK = (objErr.sqlMessage.split("`")); sK0 = vK[7].toUpperCase(); sK1 = vK[5].toUpperCase();
      // console.log('vK:', vK,`; sK0: ${sK0}, sK1: ${sK1}` );
      sK = `Impossível executar.<br>A informação de ${sK0} não pode ficar vazia.`;
      oErr1 = {error:true, fl:flSrc, fnc:pvSTR, nerr:pvNERR, errno:objErr.errno, sqlMessage:objErr.sqlMessage, sKey: sK0??'noInfo', message:sK, qry:objErr.sql??objErr.qry??''};
      break;
    case (objErr.errno>9888000):
      sK2 = (objErr.sqlMessage??objErr.message)
      oErr1 = {error:true, fl:flSrc, fnc:pvSTR, nerr:pvNERR, errno:objErr.errno, sqlMessage:sK2, qry:objErr.sql??objErr.qry??'', params:objErr.params};
      break;
    default  :
      // console.log(`\n********** fl: ${fl}, objErr:\n`, objErr,'\n**********\n' );
      sK0   = objErr.SqlError??objErr.sqlMessage??objErr.message??objErr.errMessage??'OPS!!!';
      // console.log(`\n\n[default]\nfl:${fl}.getErrMsg\n\n==============>>\n\nverificar sK0 { objErr.SqlError }:`, sK0)
      sK0   = (objErr.stack??null)?((objErr.stack??'').replaceAll('    at ','').replace(')','').split('\n')[1]).split('\\').slice(-3).join("\\"):'';
      sK2   = (objErr.sqlMessage??objErr.message??objErr.errMessage??'NoMessageErr')+(sK0?`,\nLocalização: ${sK0}`:'')
      // console.log(`  K2:${sK2}` );
      oErr1 = {error:true, fl:flSrc, fnc:pvSTR, nerr:pvNERR, errno:objErr.errno, sqlMessage:sK2, qry:objErr.sql??objErr.qry??''};
  }
  // console.log(`\n\nfl:${fl}.getErrMsg\n\n==============>>\n\noErr0:`, oErr0??'NONE','\n\n==============>>\n\noErr1:', oErr1)
  objErr = Object.assign({}, oErr0, oErr1)
  
  // console.log('\n\n********** SAINDO de errMsg... \n********** objErr:\n', objErr,'\n**********\n' );
  return objErr;
}

module.exports = { getErrMsg }