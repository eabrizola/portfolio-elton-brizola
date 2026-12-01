/* =========================================================
   Elton Brizola — Portfólio
   JavaScript puro, sem dependências.
   ========================================================= */

(function () {
  'use strict';

  /* -------------------------------------------------------
     WHATSAPP DO BOTÃO "AGENDAR CRIAÇÃO"
     Coloque só números, com 55 + DDD + número.
     Ex.: '5542999998888'. Vazio = o botão abre um e-mail.
     ------------------------------------------------------- */
  const WHATSAPP = '';
  const MENSAGEM_WHATSAPP = 'Olá, Elton! Vi seu portfólio e gostaria de agendar uma criação.';

  /* -------------------------------------------------------
     CÓPIA DE RESERVA DOS DADOS
     Usada apenas quando o fetch('obras.json') falha — por
     exemplo, ao abrir o index.html com dois cliques, direto
     do computador (protocolo file://), sem servidor.
     No Cloudflare Pages o site sempre lê o obras.json.
     Se editar o obras.json, cole o mesmo conteúdo aqui
     (de "obras" até "quadrinhos") para manter os dois iguais.
     ------------------------------------------------------- */
  const OBRAS_RESERVA = {
    "obras": [
      {
        "id": "pinheiros-em-contraste-i",
        "titulo": "Pinheiros em Contraste I",
        "categoria": "xilogravura",
        "tecnica": "Xilogravura sobre papel",
        "dimensoes": "30 × 42 cm",
        "ano": "2024",
        "imagem": "imagens/obras/xilo-01.svg",
        "descricao": "Araucárias dos Campos Gerais em matriz de madeira.",
        "tags": [
          "araucária",
          "pinheiro",
          "paisagem",
          "campos gerais",
          "exposição"
        ]
      },
      {
        "id": "tropeiro-na-invernada",
        "titulo": "Tropeiro na Invernada",
        "categoria": "xilogravura",
        "tecnica": "Xilogravura sobre papel de arroz",
        "dimensoes": "40 × 30 cm",
        "ano": "2023",
        "imagem": "imagens/obras/xilo-02.svg",
        "descricao": "",
        "tags": [
          "tropeirismo",
          "castro",
          "cavalo",
          "história"
        ]
      },
      {
        "id": "penso-logo-existo-01",
        "titulo": "Penso logo existo, nº 1",
        "categoria": "bico-de-pena",
        "tecnica": "Bico de pena e nanquim sobre papel",
        "dimensoes": "21 × 29,7 cm",
        "ano": "2022",
        "imagem": "imagens/obras/pena-01.svg",
        "descricao": "Da série Penso logo existo.",
        "tags": [
          "penso logo existo",
          "série",
          "nanquim",
          "retrato"
        ]
      },
      {
        "id": "penso-logo-existo-02",
        "titulo": "Penso logo existo, nº 2",
        "categoria": "bico-de-pena",
        "tecnica": "Bico de pena e nanquim sobre papel",
        "dimensoes": "21 × 29,7 cm",
        "ano": "2022",
        "imagem": "imagens/obras/pena-02.svg",
        "descricao": "Da série Penso logo existo.",
        "tags": [
          "penso logo existo",
          "série",
          "nanquim"
        ]
      },
      {
        "id": "postal-paranista-museu-do-tropeiro",
        "titulo": "Postal Paranista — Museu do Tropeiro",
        "categoria": "bico-de-pena",
        "tecnica": "Bico de pena e nanquim",
        "dimensoes": "15 × 10 cm",
        "ano": "2023",
        "imagem": "imagens/obras/pena-03.svg",
        "descricao": "Série de postais paranistas para o Museu do Tropeiro, em Castro.",
        "tags": [
          "postal",
          "paranismo",
          "museu do tropeiro",
          "castro",
          "patrimônio"
        ]
      },
      {
        "id": "entre-silencios-e-materias",
        "titulo": "Entre Silêncios e Matérias",
        "categoria": "pintura-oleo",
        "tecnica": "Óleo sobre tela",
        "dimensoes": "60 × 80 cm",
        "ano": "2024",
        "imagem": "imagens/obras/oleo-01.svg",
        "descricao": "Obra exposta em Entre Silêncios e Matérias.",
        "tags": [
          "exposição",
          "natureza-morta",
          "tela"
        ]
      },
      {
        "id": "campo-ao-entardecer",
        "titulo": "Campo ao Entardecer",
        "categoria": "pintura-oleo",
        "tecnica": "Óleo sobre tela",
        "dimensoes": "100 × 50 cm",
        "ano": "2023",
        "imagem": "imagens/obras/oleo-02.svg",
        "descricao": "",
        "tags": [
          "paisagem",
          "campos gerais",
          "ponta grossa"
        ]
      },
      {
        "id": "retrato-de-atelie",
        "titulo": "Retrato de Ateliê",
        "categoria": "pintura-oleo",
        "tecnica": "Óleo sobre madeira",
        "dimensoes": "40 × 50 cm",
        "ano": "2021",
        "imagem": "imagens/obras/oleo-03.svg",
        "descricao": "",
        "tags": [
          "retrato",
          "figura"
        ]
      },
      {
        "id": "tropeiros-de-aco-ilustracao",
        "titulo": "Tropeiros de Aço — Cerne",
        "categoria": "hq",
        "tecnica": "Nanquim e cor digital",
        "dimensoes": "Arte de capa",
        "ano": "2025",
        "imagem": "imagens/obras/hq-01.svg",
        "descricao": "Sebastião \"Cerne\" / Gõrã, protagonista de Tropeiros de Aço.",
        "tags": [
          "tropeiros de aço",
          "weird west",
          "caminho do viamão",
          "personagem"
        ]
      },
      {
        "id": "capao-alto-estudo",
        "titulo": "Capão Alto, 1864 — Estudo de página",
        "categoria": "hq",
        "tecnica": "Nanquim sobre papel",
        "dimensoes": "29,7 × 42 cm",
        "ano": "2025",
        "imagem": "imagens/obras/hq-02.svg",
        "descricao": "Estudo para o romance gráfico Capão Alto, 1864.",
        "tags": [
          "capão alto",
          "castro",
          "história",
          "preto e branco",
          "romance gráfico"
        ]
      },
      {
        "id": "sapolis-seo-jonas",
        "titulo": "Sapolis — Seo Jonas",
        "categoria": "hq",
        "tecnica": "Aquarela e nanquim",
        "dimensoes": "21 × 21 cm",
        "ano": "2024",
        "imagem": "imagens/obras/hq-03.svg",
        "descricao": "Personagem da fábula Sapolis, inspirada na Cidade Sapo.",
        "tags": [
          "sapolis",
          "cidade sapo",
          "fábula",
          "personagem"
        ]
      },
      {
        "id": "buh-zine",
        "titulo": "Buh Zine",
        "categoria": "hq",
        "tecnica": "Serigrafia e fotocópia",
        "dimensoes": "14 × 21 cm",
        "ano": "2023",
        "imagem": "imagens/obras/hq-04.svg",
        "descricao": "Material da oficina Buh Zine.",
        "tags": [
          "zine",
          "oficina",
          "serigrafia",
          "publicação independente"
        ]
      }
    ],
    "quadrinhos": [
      {
        "id": "tropeiros-de-aco",
        "titulo": "Tropeiros de Aço",
        "subtitulo": "Weird West · Caminho do Viamão, século XIX",
        "sinopse": "Um faroeste fantástico pelas trilhas do Caminho do Viamão, onde tropas, lendas e metal se cruzam nos campos do sul.",
        "personagens": [
          "Sebastião \"Cerne\" / Gõrã",
          "Chico \"Léguas\"",
          "Mariana \"Pé-de-Vento\"",
          "Bento Enxofre",
          "Kóko",
          "Vẽnh",
          "Coronel Viriato de Gusmão"
        ],
        "capa": "imagens/quadrinhos/tropeiros-de-aco/capa.svg",
        "paginas": [
          "imagens/quadrinhos/tropeiros-de-aco/pagina-01.svg",
          "imagens/quadrinhos/tropeiros-de-aco/pagina-02.svg",
          "imagens/quadrinhos/tropeiros-de-aco/pagina-03.svg",
          "imagens/quadrinhos/tropeiros-de-aco/pagina-04.svg",
          "imagens/quadrinhos/tropeiros-de-aco/pagina-05.svg",
          "imagens/quadrinhos/tropeiros-de-aco/pagina-06.svg"
        ]
      },
      {
        "id": "capao-alto-1864",
        "titulo": "Capão Alto, 1864",
        "subtitulo": "Romance gráfico histórico · preto e branco",
        "sinopse": "A resistência na Fazenda Capão Alto, em Castro, contada em preto e branco a partir das vidas de quem a viveu.",
        "personagens": [
          "Profina",
          "Feliciano"
        ],
        "capa": "imagens/quadrinhos/capao-alto-1864/capa.svg",
        "paginas": [
          "imagens/quadrinhos/capao-alto-1864/pagina-01.svg",
          "imagens/quadrinhos/capao-alto-1864/pagina-02.svg",
          "imagens/quadrinhos/capao-alto-1864/pagina-03.svg",
          "imagens/quadrinhos/capao-alto-1864/pagina-04.svg",
          "imagens/quadrinhos/capao-alto-1864/pagina-05.svg",
          "imagens/quadrinhos/capao-alto-1864/pagina-06.svg"
        ]
      },
      {
        "id": "sapolis",
        "titulo": "Sapolis",
        "subtitulo": "Fábula · identidade local",
        "sinopse": "Uma fábula sobre memória e pertencimento, inspirada na \"Cidade Sapo\" e em seus moradores.",
        "personagens": [
          "Seo Jonas",
          "Cris",
          "Nhô Nenê",
          "Prof. Emília"
        ],
        "capa": "imagens/quadrinhos/sapolis/capa.svg",
        "paginas": [
          "imagens/quadrinhos/sapolis/pagina-01.svg",
          "imagens/quadrinhos/sapolis/pagina-02.svg",
          "imagens/quadrinhos/sapolis/pagina-03.svg",
          "imagens/quadrinhos/sapolis/pagina-04.svg",
          "imagens/quadrinhos/sapolis/pagina-05.svg"
        ]
      }
    ]
  };

  const CATEGORIAS = {
    'xilogravura': 'Xilogravura',
    'bico-de-pena': 'Bico de Pena',
    'pintura-oleo': 'Pintura a Óleo',
    'hq': 'Artes de HQ'
  };

  /* ---------------- Utilitários ---------------- */

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  // Remove acentos e deixa tudo minúsculo: "Óleo" -> "oleo"
  function normalizar(texto) {
    return String(texto || '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .trim();
  }

  function criar(tag, attrs, filhos) {
    const el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => {
        if (k === 'class') el.className = attrs[k];
        else if (k === 'text') el.textContent = attrs[k];
        else el.setAttribute(k, attrs[k]);
      });
    }
    (filhos || []).forEach((f) => { if (f) el.appendChild(f); });
    return el;
  }

  /* ---------------- Estado ---------------- */

  const estado = {
    obras: [],
    quadrinhos: [],
    filtro: 'tudo',
    busca: '',
    visiveis: []        // obras filtradas, na ordem exibida (usado pelo lightbox)
  };

  /* ---------------- Carregamento ---------------- */

  async function carregarDados() {
    try {
      const resposta = await fetch('obras.json', { cache: 'no-cache' });
      if (!resposta.ok) throw new Error('HTTP ' + resposta.status);
      return await resposta.json();
    } catch (erro) {
      console.warn('[portfólio] Não foi possível ler obras.json; usando a cópia de reserva.', erro);
      if (location.protocol === 'file:') {
        const aviso = $('#aviso');
        aviso.innerHTML =
          'Você abriu o site direto do computador, então a galeria está usando a cópia de reserva do <code>script.js</code>. ' +
          'Para ver as alterações do <code>obras.json</code>, rode um servidor local na pasta do projeto ' +
          '(ex.: <code>python -m http.server</code> ou <code>npx serve</code>) e acesse <code>http://localhost:8000</code>.';
        aviso.hidden = false;
      }
      return OBRAS_RESERVA;
    }
  }

  function prepararObras(lista) {
    return (lista || []).map((obra) => {
      const nomeCategoria = CATEGORIAS[obra.categoria] || '';
      const indice = normalizar([
        obra.titulo,
        obra.tecnica,
        nomeCategoria,
        obra.ano,
        obra.dimensoes,
        obra.descricao,
        (obra.tags || []).join(' ')
      ].join(' '));
      return Object.assign({}, obra, { _indice: indice, _categoria: nomeCategoria });
    });
  }

  /* =======================================================
     GALERIA
     ======================================================= */

  const mosaico = $('#mosaico');
  const contagem = $('#contagem');
  const vazio = $('#vazio');

  function metaObra(obra) {
    return [obra.tecnica, obra.dimensoes, obra.ano].filter(Boolean).join(' · ');
  }

  function cartaoObra(obra, posicao) {
    const img = criar('img', {
      src: obra.imagem,
      alt: obra.alt || obra.titulo,
      loading: 'lazy',
      decoding: 'async'
    });
    // Se a imagem não carregar, mostra a moldura vazia em vez de um ícone quebrado
    img.addEventListener('load', () => img.classList.add('carregada'));
    img.addEventListener('error', () => {
      img.classList.add('carregada');
      img.alt = 'Imagem não encontrada: ' + obra.imagem;
      img.style.minHeight = '180px';
    });

    const botao = criar('button', {
      type: 'button',
      class: 'obra',
      'data-posicao': String(posicao),
      'aria-label': 'Ampliar ' + obra.titulo
    }, [
      criar('span', { class: 'obra__moldura' }, [img]),
      criar('span', { class: 'obra__legenda' }, [
        criar('span', { class: 'obra__titulo', text: obra.titulo }),
        criar('span', { class: 'obra__meta', text: [obra._categoria, obra.ano].filter(Boolean).join(' · ') })
      ])
    ]);
    return botao;
  }

  function aplicarFiltros() {
    const termos = normalizar(estado.busca).split(/\s+/).filter(Boolean);

    estado.visiveis = estado.obras.filter((obra) => {
      if (estado.filtro !== 'tudo' && obra.categoria !== estado.filtro) return false;
      return termos.every((t) => obra._indice.includes(t));
    });

    const frag = document.createDocumentFragment();
    estado.visiveis.forEach((obra, i) => frag.appendChild(cartaoObra(obra, i)));
    mosaico.replaceChildren(frag);

    const n = estado.visiveis.length;
    contagem.textContent = n === 1 ? '1 obra' : n + ' obras';
    vazio.hidden = n !== 0;
  }

  function iniciarFiltros() {
    $$('.filtro').forEach((botao) => {
      botao.addEventListener('click', () => {
        $$('.filtro').forEach((b) => {
          b.classList.remove('ativo');
          b.setAttribute('aria-pressed', 'false');
        });
        botao.classList.add('ativo');
        botao.setAttribute('aria-pressed', 'true');
        estado.filtro = botao.dataset.filtro;
        aplicarFiltros();
      });
    });

    const campo = $('#busca');
    campo.addEventListener('input', () => {
      estado.busca = campo.value;
      aplicarFiltros();
    });

    mosaico.addEventListener('click', (e) => {
      const alvo = e.target.closest('.obra');
      if (alvo) abrirLightbox(Number(alvo.dataset.posicao), alvo);
    });
  }

  /* =======================================================
     MODAIS — controle comum (foco, rolagem, Escape)
     ======================================================= */

  let modalAberto = null;
  let elementoAnterior = null;

  function abrirModal(modal, origem) {
    elementoAnterior = origem || document.activeElement;
    modalAberto = modal;
    modal.hidden = false;
    document.body.classList.add('travado');
    const fechar = $('[data-fechar]', modal);
    if (fechar) fechar.focus({ preventScroll: true });
  }

  function fecharModal() {
    if (!modalAberto) return;
    modalAberto.hidden = true;
    modalAberto = null;
    document.body.classList.remove('travado');
    if (elementoAnterior && elementoAnterior.focus) elementoAnterior.focus({ preventScroll: true });
  }

  // Mantém o Tab dentro do modal aberto
  function prenderFoco(e) {
    const focaveis = $$('button:not([disabled]), a[href], input', modalAberto)
      .filter((el) => el.offsetParent !== null);
    if (!focaveis.length) return;
    const primeiro = focaveis[0];
    const ultimo = focaveis[focaveis.length - 1];
    if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
  }

  $$('[data-fechar]').forEach((b) => b.addEventListener('click', fecharModal));

  // Toque: deslizar para os lados troca a imagem
  function aoDeslizar(elemento, esquerda, direita) {
    let x0 = null, y0 = null;
    elemento.addEventListener('touchstart', (e) => {
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
    }, { passive: true });
    elemento.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0) direita(); else esquerda();
      }
    }, { passive: true });
  }

  /* =======================================================
     LIGHTBOX
     ======================================================= */

  const lightbox = $('#lightbox');
  const lb = {
    imagem: $('#lb-imagem'),
    titulo: $('#lb-titulo'),
    meta: $('#lb-meta'),
    descricao: $('#lb-descricao'),
    anterior: $('#lb-anterior'),
    proxima: $('#lb-proxima'),
    posicao: 0
  };

  function mostrarObra(posicao) {
    const total = estado.visiveis.length;
    if (!total) return;
    lb.posicao = Math.max(0, Math.min(posicao, total - 1));
    const obra = estado.visiveis[lb.posicao];

    lb.imagem.src = obra.imagem;
    lb.imagem.alt = obra.alt || obra.titulo;
    lb.titulo.textContent = obra.titulo;
    lb.meta.textContent = metaObra(obra);
    lb.descricao.textContent = obra.descricao || '';

    lb.anterior.disabled = lb.posicao === 0;
    lb.proxima.disabled = lb.posicao === total - 1;
    const unico = total < 2;
    lb.anterior.hidden = unico;
    lb.proxima.hidden = unico;
  }

  function abrirLightbox(posicao, origem) {
    mostrarObra(posicao);
    abrirModal(lightbox, origem);
  }

  lb.anterior.addEventListener('click', () => mostrarObra(lb.posicao - 1));
  lb.proxima.addEventListener('click', () => mostrarObra(lb.posicao + 1));

  // Clicar no fundo (fora da imagem) fecha
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox__palco')) fecharModal();
  });

  aoDeslizar(lightbox, () => mostrarObra(lb.posicao - 1), () => mostrarObra(lb.posicao + 1));

  /* =======================================================
     QUADRINHOS — cartões das séries
     ======================================================= */

  function renderizarSeries() {
    const container = $('#series');
    const frag = document.createDocumentFragment();

    estado.quadrinhos.forEach((serie, i) => {
      const nPaginas = (serie.paginas || []).length;

      const capa = criar('button', {
        type: 'button',
        class: 'serie__capa',
        'data-serie': String(i),
        'aria-label': 'Ler ' + serie.titulo
      }, [
        criar('img', { src: serie.capa, alt: 'Capa de ' + serie.titulo, loading: 'lazy' })
      ]);

      const personagens = (serie.personagens || []).length
        ? criar('p', { class: 'serie__personagens' }, [
            criar('strong', { text: 'Personagens: ' }),
            document.createTextNode(serie.personagens.join(', '))
          ])
        : null;

      const ler = criar('button', {
        type: 'button',
        class: 'serie__ler',
        'data-serie': String(i),
        text: nPaginas ? 'Ler · ' + nPaginas + (nPaginas === 1 ? ' página' : ' páginas') : 'Em breve'
      });
      if (!nPaginas) ler.disabled = true;

      const cartao = criar('article', { class: 'serie' }, [
        capa,
        criar('div', { class: 'serie__corpo' }, [
          criar('p', { class: 'serie__subtitulo', text: serie.subtitulo || '' }),
          criar('h3', { class: 'serie__titulo', text: serie.titulo }),
          criar('p', { class: 'serie__sinopse', text: serie.sinopse || '' }),
          personagens,
          ler
        ])
      ]);
      frag.appendChild(cartao);
    });

    container.replaceChildren(frag);

    container.addEventListener('click', (e) => {
      const alvo = e.target.closest('[data-serie]');
      if (!alvo || alvo.disabled) return;
      abrirLeitor(Number(alvo.dataset.serie), alvo);
    });
  }

  /* =======================================================
     LEITOR SEQUENCIAL
     ======================================================= */

  const leitor = $('#leitor');
  const lt = {
    titulo: $('#leitor-titulo'),
    contador: $('#leitor-contador'),
    imagem: $('#leitor-imagem'),
    palco: $('#leitor-palco'),
    anterior: $('#leitor-anterior'),
    proxima: $('#leitor-proxima'),
    serie: null,
    pagina: 0
  };

  // Pré-carrega a página seguinte e a anterior para virar sem espera
  function preCarregar(indices) {
    indices.forEach((i) => {
      const src = lt.serie.paginas[i];
      if (src) { const im = new Image(); im.src = src; }
    });
  }

  function mostrarPagina(indice) {
    const paginas = lt.serie.paginas;
    const total = paginas.length;
    if (indice < 0 || indice >= total) return;
    lt.pagina = indice;

    lt.imagem.classList.add('trocando');
    const src = paginas[indice];
    const trocar = () => {
      lt.imagem.src = src;
      lt.imagem.alt = lt.serie.titulo + ' — página ' + (indice + 1);
    };
    // Pequena transição suave entre páginas
    window.setTimeout(trocar, 120);

    lt.contador.textContent = 'Página ' + (indice + 1) + ' de ' + total;
    lt.anterior.disabled = indice === 0;
    lt.proxima.disabled = indice === total - 1;

    preCarregar([indice + 1, indice - 1]);
  }

  lt.imagem.addEventListener('load', () => lt.imagem.classList.remove('trocando'));
  lt.imagem.addEventListener('error', () => lt.imagem.classList.remove('trocando'));

  function abrirLeitor(indiceSerie, origem) {
    const serie = estado.quadrinhos[indiceSerie];
    if (!serie || !serie.paginas || !serie.paginas.length) return;
    lt.serie = serie;
    lt.titulo.textContent = serie.titulo;
    lt.imagem.removeAttribute('src');
    abrirModal(leitor, origem);
    mostrarPagina(0);
  }

  const paginaAnterior = () => lt.serie && mostrarPagina(lt.pagina - 1);
  const proximaPagina = () => lt.serie && mostrarPagina(lt.pagina + 1);

  lt.anterior.addEventListener('click', paginaAnterior);
  lt.proxima.addEventListener('click', proximaPagina);

  // Clique na metade esquerda volta; na metade direita avança
  lt.palco.addEventListener('click', (e) => {
    const r = lt.palco.getBoundingClientRect();
    if (e.clientX - r.left < r.width / 2) paginaAnterior(); else proximaPagina();
  });

  aoDeslizar(lt.palco, paginaAnterior, proximaPagina);

  /* ---------------- Teclado (ambos os modais) ---------------- */

  document.addEventListener('keydown', (e) => {
    if (!modalAberto) return;
    if (e.key === 'Escape') { e.preventDefault(); fecharModal(); return; }
    if (e.key === 'Tab') { prenderFoco(e); return; }

    if (modalAberto === leitor) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); paginaAnterior(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); proximaPagina(); }
    } else if (modalAberto === lightbox) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); mostrarObra(lb.posicao - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); mostrarObra(lb.posicao + 1); }
    }
  });

  /* =======================================================
     NAVEGAÇÃO — menu móvel e link ativo
     ======================================================= */

  function iniciarNavegacao() {
    const botao = $('.menu-botao');
    const nav = $('#navegacao');

    botao.addEventListener('click', () => {
      const aberto = nav.classList.toggle('aberta');
      botao.setAttribute('aria-expanded', String(aberto));
      $('.menu-botao__texto').textContent = aberto ? 'Fechar' : 'Menu';
    });

    $$('a', nav).forEach((a) => a.addEventListener('click', () => {
      nav.classList.remove('aberta');
      botao.setAttribute('aria-expanded', 'false');
      $('.menu-botao__texto').textContent = 'Menu';
    }));

    // Destaca no menu a seção visível
    if ('IntersectionObserver' in window) {
      const links = $$('a', nav);
      const obs = new IntersectionObserver((entradas) => {
        entradas.forEach((ent) => {
          if (!ent.isIntersecting) return;
          links.forEach((l) => l.classList.toggle('ativo', l.getAttribute('href') === '#' + ent.target.id));
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      $$('main .secao').forEach((s) => obs.observe(s));
    }
  }

  /* =======================================================
     CARROSSEL "MEUS PROJETOS", ATALHOS DOS SERVIÇOS, CTA
     ======================================================= */

  function iniciarCarrossel() {
    const trilho = $('#series');
    const setas = $$('[data-rolar]');

    function atualizarSetas() {
      const fim = trilho.scrollWidth - trilho.clientWidth - 2;
      setas.forEach((s) => {
        s.disabled = Number(s.dataset.rolar) < 0 ? trilho.scrollLeft <= 2 : trilho.scrollLeft >= fim;
      });
    }

    setas.forEach((s) => s.addEventListener('click', () => {
      const cartao = $('.serie', trilho);
      const passo = cartao ? cartao.getBoundingClientRect().width + 16 : trilho.clientWidth * 0.8;
      trilho.scrollBy({ left: passo * Number(s.dataset.rolar), behavior: 'smooth' });
    }));

    trilho.addEventListener('scroll', atualizarSetas, { passive: true });
    window.addEventListener('resize', atualizarSetas);
    return atualizarSetas;
  }

  function iniciarServicos() {
    // "Ilustração" e "Xilogravura" levam à galeria já filtrada
    $$('[data-atalho-filtro]').forEach((link) => link.addEventListener('click', () => {
      const botao = $('.filtro[data-filtro="' + link.dataset.atalhoFiltro + '"]');
      if (botao) botao.click();
    }));
  }

  function iniciarCta() {
    const numero = WHATSAPP.replace(/\D/g, '');
    if (!numero) return;
    const cta = $('#cta');
    cta.href = 'https://wa.me/' + numero + '?text=' + encodeURIComponent(MENSAGEM_WHATSAPP);
    cta.target = '_blank';
    cta.rel = 'noopener';
  }

  function iniciarCabecalho() {
    const cab = $('.cabecalho');
    const marcar = () => cab.classList.toggle('rolado', window.scrollY > 8);
    window.addEventListener('scroll', marcar, { passive: true });
    marcar();
  }

  /* =======================================================
     INÍCIO
     ======================================================= */

  async function iniciar() {
    $('#ano').textContent = new Date().getFullYear();
    iniciarNavegacao();
    iniciarFiltros();
    iniciarServicos();
    iniciarCta();
    iniciarCabecalho();
    const atualizarSetas = iniciarCarrossel();

    const dados = await carregarDados();
    estado.obras = prepararObras(dados.obras);
    estado.quadrinhos = dados.quadrinhos || [];

    aplicarFiltros();
    renderizarSeries();
    atualizarSetas();
    // As capas carregam depois; recalcula quando terminarem
    $$('#series img').forEach((im) => im.addEventListener('load', atualizarSetas, { once: true }));
  }

  iniciar();
})();
