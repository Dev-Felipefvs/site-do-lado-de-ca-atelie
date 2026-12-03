/* =========================================================
   PRODUTOS DA VITRINE — edite aqui
   - ref: código da peça (vai na mensagem do WhatsApp)
   - cat: vestidos | conjuntos | blusas | bordados | papelmache
   - preco: deixe "" para mostrar "Consultar no WhatsApp"
            ou escreva, ex.: "R$ 289"   <!-- EDITAR quando a cliente passar -->
   - selo: texto curto no canto do card ("Peça única", "Sob encomenda"...)
   - fotos: nomes dos arquivos em /img (sem "-sm" e sem ".jpg").
            A primeira é a capa do card.
   - novo: true = aparece no carrossel "Lançamentos"
   Fonte de todas as peças e textos: Instagram @doladodeca_ (nov–dez/2026)
   ========================================================= */
window.WHATSAPP = '5582993510953';

window.CATEGORIAS = [
  { id: 'todas',      nome: 'Todas' },
  { id: 'vestidos',   nome: 'Vestidos' },
  { id: 'conjuntos',  nome: 'Conjuntos' },
  { id: 'blusas',     nome: 'Blusas' },
  { id: 'bordados',   nome: 'Bordados' },
  { id: 'papelmache', nome: 'Papel machê' }
];

window.PRODUTOS = [
  {
    ref: 'DLC-01', nome: 'Conjunto Folhas Azuis', cat: 'conjuntos', preco: '', selo: 'Peça única', novo: true,
    desc: 'Regata e short brancos com folhas azuis pintadas e bordadas à mão. Tecido 100% algodão.',
    fotos: ['conjunto-folhas-1', 'conjunto-folhas-2']
  },
  {
    ref: 'DLC-02', nome: 'Vestido Passarinho Pink', cat: 'vestidos', preco: '', selo: 'Peça única', novo: true,
    desc: 'Vestido longo pink com passarinho bordado à mão e linha que desenha o caminho até o bolso. Feito para levar cor e afeto ao Natal.',
    fotos: ['vestido-passarinho-1', 'vestido-passarinho-2', 'vestido-passarinho-3', 'vestido-passarinho-look']
  },
  {
    ref: 'DLC-03', nome: 'Conjunto Réveillon Branco', cat: 'conjuntos', preco: '', selo: 'Peça única', novo: true,
    desc: 'Blusa cropped e saia longa brancas, com bordado delicado em linha. Da mini coleção de verão, em linho, viscose ou algodão.',
    fotos: ['conjunto-reveillon-1', 'conjunto-reveillon-2', 'conjunto-reveillon-3', 'conjunto-reveillon-look']
  },
  {
    ref: 'DLC-04', nome: 'Vestido Longo Geométrico', cat: 'vestidos', preco: '', selo: 'Peça única', novo: true,
    desc: 'Vestido longo areia com formas geométricas em vinho e bordô, pintadas e bordadas à mão. Tecido 100% algodão.',
    fotos: ['vestido-geometrico-1', 'vestido-geometrico-2']
  },
  {
    ref: 'DLC-05', nome: 'Vestido Abacate', cat: 'vestidos', preco: '', selo: 'Peça única', novo: true,
    desc: 'Vestido verde abacate com faixa de bordado artesanal colorido. Da mini coleção de verão, em malha, linho ou algodão.',
    fotos: ['vestido-abacate-1', 'vestido-abacate-2', 'vestido-abacate-look']
  },
  {
    ref: 'DLC-06', nome: 'Vestido Ameixa', cat: 'vestidos', preco: '', selo: 'Peça única', novo: true,
    desc: 'Vestido longo cor ameixa com passarinho bordado no peito. Da mini coleção de verão, em malha, linho ou algodão.',
    fotos: ['vestido-ameixa-1', 'vestido-ameixa-look']
  },
  {
    ref: 'DLC-07', nome: 'Vestido Cáqui Bolsos Bordados', cat: 'vestidos', preco: '', selo: 'Peça única', novo: true,
    desc: 'Vestido midi cáqui com bolsos pintados e bordados à mão. Tecido 100% algodão.',
    fotos: ['vestido-caqui-1', 'vestido-caqui-2']
  },
  {
    ref: 'DLC-08', nome: 'Regata Preta Bordada', cat: 'blusas', preco: '', selo: 'Peça única', novo: true,
    desc: 'Regata preta com detalhe bordado à mão no ombro. Tecido 100% algodão.',
    fotos: ['regata-preta-1']
  },

  /* ---------- Ateliê: bordados e papel machê (sob encomenda) ---------- */
  {
    ref: 'DLC-B01', nome: 'Bastidor "Eu passarinho"', cat: 'bordados', preco: '', selo: 'Sob encomenda',
    desc: 'Bastidor bordado à mão com a frase "Eles passarão... Eu passarinho" e um passarinho colorido.',
    fotos: ['bastidor-passarinho-1', 'bastidor-passarinho-2']
  },
  {
    ref: 'DLC-B02', nome: 'Quadro "Flor e Ser"', cat: 'bordados', preco: '', selo: 'Sob encomenda',
    desc: 'Quadro com moldura de madeira, bordado à mão com flores e a frase "Flor e Ser".',
    fotos: ['quadro-flor-e-ser-1', 'quadro-flor-e-ser-2']
  },
  {
    ref: 'DLC-B03', nome: 'Bastidor "Nós somos aquilo que amamos"', cat: 'bordados', preco: '', selo: 'Sob encomenda',
    desc: 'Bastidor de madeira com frase bordada à mão e coração em papel machê.',
    fotos: ['bastidor-amamos-1', 'bastidor-amamos-2']
  },
  {
    ref: 'DLC-B04', nome: 'Bastidor "Estrela"', cat: 'bordados', preco: '', selo: 'Sob encomenda',
    desc: 'Bastidor com a frase "É preciso ter o caos dentro de si para gerar uma estrela", bordada à mão, e estrela azul.',
    fotos: ['bastidor-estrela-1', 'bastidor-estrela-2']
  },
  {
    ref: 'DLC-B05', nome: 'Bastidor "Eu passarinho" verde', cat: 'bordados', preco: '', selo: 'Sob encomenda',
    desc: 'Bastidor com frase bordada em verde e passarinho em papel machê.',
    fotos: ['bastidor-passarinho-verde-1', 'bastidor-passarinho-verde-2']
  },
  {
    ref: 'DLC-B06', nome: 'Quadro "Cair em mim mesma"', cat: 'bordados', preco: '', selo: 'Sob encomenda',
    desc: 'Poesia bordada em preto sobre tecido cru, com moldura branca.',
    fotos: ['quadro-cair-em-mim-1', 'quadro-cair-em-mim-2']
  },
  {
    ref: 'DLC-B07', nome: 'Quadro "Uma longa história"', cat: 'bordados', preco: '', selo: 'Sob encomenda',
    desc: 'Poesia bordada em preto, com fases da lua e mão desenhada em linha. Moldura branca.',
    fotos: ['quadro-longa-historia-1', 'quadro-longa-historia-2']
  },
  {
    ref: 'DLC-B08', nome: 'Bastidor Flores', cat: 'bordados', preco: '', selo: 'Sob encomenda',
    desc: 'Buquê de flores bordado à mão em bastidor de madeira, ponto atrás de ponto.',
    fotos: ['bastidor-flores-1', 'bastidor-flores-2']
  },
  {
    ref: 'DLC-P01', nome: 'Potes "Cores do Brasil"', cat: 'papelmache', preco: '', selo: 'Sob encomenda',
    desc: 'Potes em papel machê pintados à mão em listras coloridas. Coleção "Cores do Brasil com S".',
    fotos: ['cores-do-brasil-1', 'cores-do-brasil-2', 'cores-do-brasil-3']
  }
];
