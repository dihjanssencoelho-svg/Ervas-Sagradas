/* app.js — Catálogo estático Ervas Sagradas */
'use strict';

// ── Constantes ────────────────────────────────────────────────
const ORIXA_COLORS = {
  "Oxalá":"#f5f5dc","Iemanjá":"#0077b6","Oxum":"#d4a017",
  "Ogum":"#3a7c3a","Xangô":"#ff6600","Iansã":"#c41e3a",
  "Oxóssi":"#4a7c59","Omolu":"#7a3b10","Exu":"#ff4400","Nanã":"#6a0dad"
};

const RITUALS = {
  banho: [
    { name:'Banho de Proteção e Limpeza',
      purpose:'Limpa energias densas e cria uma barreira protetora antes de rituais.',
      items:['Arruda','Alecrim','Guiné','Louro'],
      schedule:'Sexta-feira à noite',
      timing:'Use antes de iniciar trabalhos espirituais ou limpar a casa.',
      instructions:'Esta ficha apenas registra uma associação cultural; não descreve preparo nem recomenda aplicação, ingestão ou inalação.' },
    { name:'Banho de Amor e Abertura de Coração',
      purpose:'Atrai amor, afasta mágoas e fortalece vínculos afetivos.',
      items:['Rosa Vermelha','Manjericão','Canela','Camomila'],
      schedule:'Segunda-feira pela manhã',
      timing:'Ideal para iniciar uma nova fase amorosa ou fortalecer relações.',
      instructions:'Esta ficha apenas registra uma associação cultural; não descreve preparo nem recomenda aplicação, ingestão ou inalação.' },
    { name:'Banho de Calma e Purificação',
      purpose:'Associação simbólica de tranquilidade em algumas práticas culturais; não é indicação de tratamento.',
      items:['Lavanda','Camomila','Erva-Cidreira','Jasmim'],
      schedule:'Quarta-feira ao entardecer',
      timing:'Horário simbólico registrado; não é orientação de saúde.',
      instructions:'Esta ficha apenas registra uma associação cultural; não descreve preparo nem recomenda aplicação, ingestão ou inalação.' },
    { name:'Pesquisa visual: plantas e água', purpose:'Atividade educativa de comparação entre partes botânicas por fotografias, sem preparo corporal.', items:['Alecrim','Rosa Branca','Lavanda'], schedule:'Sem calendário específico', timing:'Proposta documental.', instructions:'Compare imagens, nomes e fontes. Registre dúvidas de identificação. Não prepare nem aplique plantas.' },
  ],
  chas: [
    { name:'Registro simbólico: clareza e proteção',
      purpose:'Exemplo de associação simbólica em práticas tradicionais; não é uma recomendação de consumo.',
      items:['Alecrim','Hortelã','Canela'],
      schedule:'Terça-feira pela manhã',
      timing:'Use antes de estudar, trabalhar ou fazer decisões importantes.',
      instructions:'Esta ficha apenas registra uma associação cultural; não descreve preparo nem recomenda aplicação, ingestão ou inalação.' },
    { name:'Registro simbólico: sono tranquilo',
      purpose:'Exemplo de associação simbólica em práticas tradicionais; não é uma recomendação de consumo.',
      items:['Camomila','Lavanda','Erva-Cidreira'],
      schedule:'Noite de sexta-feira',
      timing:'Horário simbólico registrado; não é orientação de consumo.',
      instructions:'Esta ficha apenas registra uma associação cultural; não descreve preparo nem recomenda aplicação, ingestão ou inalação.' },
    { name:'Registro simbólico: prosperidade e boa sorte',
      purpose:'Exemplo de associação simbólica em práticas tradicionais; não é uma recomendação de consumo.',
      items:['Canela','Erva-Doce','Manjericão'],
      schedule:'Quinta-feira pela manhã',
      timing:'Horário simbólico registrado; não é orientação de consumo.',
      instructions:'Esta ficha apenas registra uma associação cultural; não descreve preparo nem recomenda aplicação, ingestão ou inalação.' },
    { name:'Caderno de referências sobre chás', purpose:'Atividade de pesquisa de nomes botânicos, partes vegetais e fontes publicadas; não recomenda consumo.', items:['Camomila','Hortelã','Erva-Cidreira'], schedule:'Sem calendário específico', timing:'Atividade de leitura e anotação.', instructions:'Registre espécie, parte da planta e referência. Não prepare nem consuma infusões com base nesta atividade.' },
    { name:'Chá de camomila', traditionalUse:'Associada a momentos de pausa, acolhimento e serenidade em práticas domésticas e culturais.', benefits:'Benefício simbólico proposto: criar um momento de calma e cuidado pessoal.', source:'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:154715-2', items:['Camomila'], schedule:'Sem calendário específico', timing:'Ficha cultural; não indica horário de consumo.', instructions:'Registro cultural e simbólico. Esta ficha não apresenta receita nem recomenda ingestão.' },
    { name:'Chá de erva-cidreira', traditionalUse:'Associada simbolicamente a tranquilidade, harmonia e acolhimento.', benefits:'Benefício simbólico proposto: representar descanso e equilíbrio no cotidiano.', source:'https://powo.science.kew.org/taxon/450084-1', items:['Erva-Cidreira'], schedule:'Sem calendário específico', timing:'Ficha cultural; não indica horário de consumo.', instructions:'Registro cultural e simbólico. Esta ficha não apresenta receita nem recomenda ingestão.' },
    { name:'Chá de hortelã', traditionalUse:'Associada a frescor, renovação e clareza em algumas representações culturais.', benefits:'Benefício simbólico proposto: evocar leveza e renovação.', source:'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:451162-1', items:['Hortelã'], schedule:'Sem calendário específico', timing:'Ficha cultural; não indica horário de consumo.', instructions:'Registro cultural e simbólico. Esta ficha não apresenta receita nem recomenda ingestão.' },
    { name:'Chá de alecrim', traditionalUse:'Associado simbolicamente a clareza, proteção e lembrança em diferentes tradições.', benefits:'Benefício simbólico proposto: representar foco, memória e renovação.', source:'https://powo.science.kew.org/taxon/457138-1', items:['Alecrim'], schedule:'Sem calendário específico', timing:'Ficha cultural; não indica horário de consumo.', instructions:'Registro cultural e simbólico. Esta ficha não apresenta receita nem recomenda ingestão.' }

  ],
  defumacao: [
    { name:'Defumação de Limpeza Profunda',
      purpose:'Renova a energia do ambiente e elimina vibrações negativas.',
      items:['Guiné','Arruda','Alecrim','Incenso (Olíbano)'],
      schedule:'Sábado de manhã',
      timing:'Use antes de iniciar trabalhos espirituais ou após discussões intensas.',
      instructions:'Esta ficha apenas registra uma associação cultural; não descreve preparo nem recomenda aplicação, ingestão ou inalação.' },
    { name:'Defumação de Prosperidade',
      purpose:'Aumenta a atração de abundância e afasta bloqueios financeiros.',
      items:['Canela','Cravo','Manjericão','Mirra'],
      schedule:'Sexta-feira à tarde',
      timing:'Ideal antes de fazer contas ou pedidos de prosperidade.',
      instructions:'Esta ficha apenas registra uma associação cultural; não descreve preparo nem recomenda aplicação, ingestão ou inalação.' },
    { name:'Defumação de Paz e Harmonia',
      purpose:'Suaviza tensões e traz serenidade ao lar.',
      items:['Jasmim','Lavanda','Benjoim-de-Cheiro'],
      schedule:'Domingo ao entardecer',
      timing:'Use depois de um dia cansativo.',
      instructions:'Esta ficha apenas registra uma associação cultural; não descreve preparo nem recomenda aplicação, ingestão ou inalação.' },
    { name:'Pesquisa de resinas e aromas', purpose:'Atividade de identificação de resinas e materiais aromáticos por imagens e fontes documentais.', items:['Olíbano','Mirra','Benjoim-de-Cheiro'], schedule:'Sem calendário específico', timing:'Proposta educativa sem queima de materiais.', instructions:'Pesquise nomes, origem e formas comerciais em fontes confiáveis. Não queime nem inale fumaça ou vapores.' },
  ],
  simbolicos: [
    { name:'Caderno das estações',
      purpose:'Exercício editorial de observação e registro, sem vínculo com uma tradição religiosa específica.',
      items:['Cúrcuma-da-Terra','Casca de Laranja','Casca de Limão'],
      schedule:'Sem calendário específico',
      timing:'Pode ser feito como atividade de escrita e memória botânica.',
      instructions:'Use fotografias ou escreva apenas os nomes dos itens. Registre cores, lembranças e perguntas. Não é necessário preparar, consumir, queimar ou aplicar plantas.' },
    { name:'Mesa de objetos botânicos',
      purpose:'Atividade de observação sobre a diferença entre plantas e produtos florais.',
      items:['Água de Rosas','Água de Flor de Laranjeira','Hidrolato de Lavanda'],
      schedule:'Sem calendário específico',
      timing:'Proposta educativa; não representa uma prática religiosa tradicional.',
      instructions:'Observe os rótulos ou use imagens do catálogo. Se usar embalagens, mantenha-as fechadas e fora do alcance de crianças e animais. Não ingerir, inalar ou aplicar os produtos.' },
    { name:'Roda de cores e lembranças',
      purpose:'Exercício contemplativo autoral para organizar memórias e associações pessoais.',
      items:['Alecrim','Rosa Branca','Lavanda','Cúrcuma-da-Terra'],
      schedule:'Sem calendário específico',
      timing:'Atividade opcional, sem promessa de resultado ou efeito terapêutico.',
      instructions:'Escolha imagens dos itens, associe cada cor a uma lembrança e anote o que deseja guardar ou pesquisar. Não requer contato, preparo, ingestão ou queima de materiais.' }
  ]
};

// ── Estado ─────────────────────────────────────────────────────
let activeTab        = 'ervas';
let selectedHerbIds  = new Set();
let lastFocusedCard  = null;
let lastFocusedCardId = null;
let fetchTimer       = null;
let loadedHerbs = [];
const catalogFilters = { q:'search', temp:'filter-temp', elem:'filter-elem', cat:'filter-cat', orixa:'filter-orixa', review:'filter-review', detail:'filter-detail' };
let collection = '';
let visibleLimit = 24;
let requestVersion = 0;
let filterOrixa = '';
let restoredSelection = false;

// ── Init ───────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  setupTabs();
  setupFilters();
  setupCatalogNavigation();
  setupModal();
  setupCompare();
  applyFilters();
  const detailId = new URLSearchParams(location.search).get('erva');
  if (/^\d+$/.test(detailId || '')) openModal(Number(detailId));
});

// ── Tabs ───────────────────────────────────────────────────────
function setupTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeTab = btn.dataset.tab;
      selectedHerbIds.clear();
      applyFilters();
    });
  });
}

// ── Filtros ────────────────────────────────────────────────────
function setupFilters() {
  const params = new URLSearchParams(location.search);
  const initialCollection = params.get('colecao');
  collection = Object.hasOwn(catalogCollections, initialCollection) ? initialCollection : '';
  filterOrixa = params.get('orixa') || '';
  for (const [key, id] of Object.entries(catalogFilters)) {
    const field = document.getElementById(id);
    if (key !== 'orixa') {
      if (field.type === 'checkbox') field.checked = params.get(key) === '1';
      else field.value = params.get(key) || '';
    }
    field.addEventListener('input', debounceFilter);
    field.addEventListener('change', debounceFilter);
  }
  catalogRows().then(rows => {
    const names = [...new Set(rows.flatMap(row => [
      row.name, row.sci, ...(row.aliases || []), ...(row.orixas || [])
    ]).filter(value => typeof value === 'string' && value.trim()).map(value => value.trim()))]
      .sort((a, b) => a.localeCompare(b, 'pt-BR')).slice(0, 200);
    const suggestions = document.getElementById('search-suggestions');
    suggestions.replaceChildren(...names.map(name => new Option(name, name)));
    const orixas = [...new Set(rows.flatMap(row => row.orixas))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
    const select = document.getElementById('filter-orixa');
    select.append(...orixas.map(name => new Option(name, name)));
    if (!select.value) select.value = filterOrixa;
  }).catch(() => {});
}

function setupCatalogNavigation() {
  document.getElementById('clear-filters').addEventListener('click', () => {
    for (const id of Object.values(catalogFilters)) {
      const field = document.getElementById(id);
      if (field.type === 'checkbox') field.checked = false;
      else field.value = '';
    }
    filterOrixa = '';
    collection = '';
    applyFilters();
  });
  document.getElementById('load-more').addEventListener('click', () => {
    const firstNew = visibleLimit;
    visibleLimit += 24;
    renderHerbs(loadedHerbs);
    document.querySelectorAll('#herb-grid .herb-card')[firstNew]?.focus();
  });
  function submitSearch() {
    clearTimeout(fetchTimer);
    document.querySelector('.tab-btn[data-tab="ervas"]').click();
  }
  document.querySelector('.search-submit').addEventListener('click', submitSearch);
  document.getElementById('search').addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      document.querySelector('.search-submit').click();
    }
  });
}

function debounceFilter() {
  clearTimeout(fetchTimer);
  fetchTimer = setTimeout(applyFilters, 250);
}

function applyFilters() {
  const filterSection = document.getElementById('filter-section');
  const comparePanel  = document.getElementById('compare-panel');
  const herbGrid      = document.getElementById('herb-grid');
  const ritualGrid    = document.getElementById('ritual-grid');

  const isHerbTab    = activeTab === 'ervas';
  const isRitualOnly = ['rituais'].includes(activeTab);
  const isSubRitual  = ['banho','chas','defumacao'].includes(activeTab);

  if (filterSection) filterSection.style.display = isHerbTab ? '' : 'none';
  if (comparePanel)  comparePanel.classList.toggle('hidden', !isHerbTab);
  if (herbGrid)      herbGrid.classList.toggle('hidden', !isHerbTab);
  if (ritualGrid)    ritualGrid.classList.toggle('hidden', isHerbTab);

  document.querySelector('.catalog-more').hidden = !isHerbTab;
  if (isHerbTab) {
    fetchHerbs();
  } else if (isRitualOnly) {
    renderAllRituals();
  } else if (isSubRitual) {
    renderRituals(activeTab);
  }
}

// ── Fetch ervas via API ────────────────────────────────────────
function fetchHerbs() {
  const version = ++requestVersion;
  const params = new URLSearchParams();
  for (const [key, id] of Object.entries(catalogFilters)) {
    const field = document.getElementById(id);
    const value = key === 'orixa' && field.options.length === 1 ? filterOrixa : field.type === 'checkbox' ? (field.checked ? '1' : '') : field.value.trim();
    if (value) params.set(key, value);
  }
  if (collection) params.set('colecao', collection);
  const current = new URL(location.href);
  for (const key of [...Object.keys(catalogFilters), 'colecao']) {
    current.searchParams.delete(key);
    if (params.has(key)) current.searchParams.set(key, params.get(key));
  }
  history.replaceState(null, '', current);

  const activeCollection = document.getElementById('active-collection');
  activeCollection.textContent = catalogCollections[collection]?.label || '';
  activeCollection.hidden = !collection;
  visibleLimit = 24;
  catalogRequest('/api/ervas?' + params)
    .then(r => r.json())
    .then(herbs => {
      if (version !== requestVersion) return;
      loadedHerbs = herbs;
      const restoreSharedReading = !restoredSelection && new URL(location.href).searchParams.has('itens');
      if (!restoredSelection) {
        const url = new URL(location.href);
        const ids = (url.searchParams.get('itens') || '').split(',').map(Number).filter(Number.isInteger);
        selectedHerbIds = new Set(ids.filter(id => herbs.some(herb => herb.id === id)).slice(0, 7));
        const ritualType = url.searchParams.get('tipo');
        if (['banho','cha','defumacao'].includes(ritualType)) document.getElementById('compare-type').value = ritualType;
        restoredSelection = true;
      }
      renderHerbs(herbs);
      if (restoreSharedReading && selectedHerbIds.size >= 2) compareSelectedItems();
    })
    .catch(() => {
      if (version !== requestVersion) return;
      document.getElementById('load-more').hidden = true;
      document.getElementById('herb-grid').innerHTML = '<div class="no-results">Erro ao carregar itens. Tente recarregar a página.</div>';
    });
}

function detailHref(id) {
  const url = new URL(location.href);
  url.searchParams.set('erva', id);
  return url.pathname + url.search + '#catalogo';
}

// ── Renderizar cards ────────────────────────────────────────────
function renderHerbs(herbs) {
  const grid = document.getElementById('herb-grid');
  if (!grid) return;

  const shown = Math.min(visibleLimit, herbs.length);
  document.getElementById('showing-count').textContent = shown + ' de ' + herbs.length;
  document.getElementById('load-more').hidden = shown >= herbs.length;

  if (!herbs.length) {
    grid.innerHTML = '<div class="no-results">Nenhum item encontrado. Tente outros filtros ou termos.</div>';
    updateComparePanel([]);
    return;
  }

  grid.innerHTML = herbs.slice(0, visibleLimit).map(herbCardHTML).join('');

  grid.querySelectorAll('.herb-card').forEach(card => {
    const id = Number(card.dataset.id);

    const cb = card.querySelector('.card-select input');
    if (cb) {
      cb.disabled = !selectedHerbIds.has(id) && selectedHerbIds.size >= 7;
      cb.addEventListener('change', () => toggleHerbSelection(id, herbs));
    }

    card.addEventListener('click', e => {
      if (e.target.closest('.card-select, .image-credit, .detail-link')) return;
      openModal(id);
    });
    card.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('.card-select, .detail-link, .image-credit')) {
        e.preventDefault();
        openModal(id);
      }
    });
  });

  updateComparePanel(herbs);
}

function herbCardHTML(h) {
  const tempKey = String(h.temp || '').trim().toLocaleLowerCase('pt-BR');
  const tempLabel = ({quente:'🔥 Quente · atribuição',fria:'💧 Fria · atribuição',morna:'🌡️ Morna · atribuição',neutra:'🌬️ Neutra · atribuição'})[tempKey] || (h.temp ? `${h.temp} · atribuição` : '');
  const sourceUrl = commonsFilePageUrl(h.img_url);
  const imgHtml = h.img_url
    ? `<img src="${escHtml(h.img_url)}" alt="${escHtml(h.name)} — ${escHtml(h.sci||'')}" loading="lazy" decoding="async"
            onerror="handleImageError(this)">`
    : `<div class="card-placeholder"><div class="placeholder-emoji">${escHtml(h.emoji)}</div></div>`;
  const creditHtml = sourceUrl ? `<a class="image-credit" href="${escHtml(sourceUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Ver autoria e licença da imagem no Wikimedia Commons">Foto · Wikimedia Commons ↗</a>` : '';

  const bathTags = h.bath_uses?.length ? '<span class="tag">Registro cultural: banho</span>' : '';
  const teaTag = h.tea_uses?.length ? '<span class="tag cha">Registro cultural: chá</span>' : '';
  const fumTag = h.can_fumigate ? '<span class="tag fumigar">Registro cultural: defumação</span>' : '';
  const leafTag = h.img_leaf_url || h.img_detail_url ? '<span class="tag botanical-pair-tag">Inclui foto complementar</span>' : '';
  const reviewLabel = ({documented_local:'Fonte cultural local registrada',pending_source:'Fonte cultural pendente',no_attribution:'Sem atribuição documentada'})[h.culture_review_status] || 'Revisão cultural pendente';
  const reviewTag = `<span class="tag review-status-tag status-${escHtml(h.culture_review_status || 'pending_source')}">${reviewLabel}</span>`;
  const orixas   = (h.orixas||[]).map(o =>
    `<span class="orixa-dot" style="background:${ORIXA_COLORS[o]||'#5a8a68'}" title="${escHtml(o)}"></span>`
  ).join('');
  const sel     = selectedHerbIds.has(h.id) ? ' selected' : '';
  const selCtrl = `<label class="card-select">
    <input type="checkbox" ${selectedHerbIds.has(h.id)?'checked':''} aria-label="Selecionar ${escHtml(h.name)} para comparar">
    <span>Selecionar</span>
  </label>`;

  return `<article class="herb-card${sel}" data-id="${h.id}" role="button" tabindex="0"
                   aria-label="Abrir detalhes de ${escHtml(h.name)}">
    <div class="card-media">
      ${imgHtml}
      ${creditHtml}
      <span class="temp-badge temp-${h.temp}" title="Classificação cultural atribuída ao registro; não é propriedade física confirmada.">${tempLabel}</span>
    </div>
    <div class="card-body">
      <div class="card-name">${escHtml(h.name)}</div>
      ${h.sci ? `<div class="card-sci">${escHtml(h.sci)}</div>` : ''}
      ${h.aliases?.length ? `<div class="card-aliases">Também conhecida como: ${escHtml(h.aliases.join(', '))}</div>` : ''}
      <div class="card-desc">${escHtml(h.desc||'')}</div>
      <div class="card-tags">${bathTags}${teaTag}${fumTag}${leafTag}${reviewTag}</div>
      ${selCtrl}
    </div>
    <div class="card-footer">
      <div class="orixas-list">
        ${orixas}
        <span class="orixas-text">${escHtml((h.orixas||[]).join(', '))}</span>
      </div>
      <span class="tag badge-cat">${escHtml(categoryLabel(h.cat))}</span>
      <a class="detail-link" href="${escHtml(detailHref(h.id))}">Ver ficha completa <span aria-hidden="true">→</span></a>
    </div>
  </article>`;
}

// ── Seleção e comparação ────────────────────────────────────────
function toggleHerbSelection(id, herbs) {
  document.getElementById('compare-result')?.replaceChildren();
  const url = new URL(location.href); url.searchParams.delete('itens'); url.searchParams.delete('tipo'); history.replaceState(null, '', url);
  if (selectedHerbIds.has(id)) {
    selectedHerbIds.delete(id);
  } else {
    if (selectedHerbIds.size >= 7) return;
    selectedHerbIds.add(id);
  }
  renderHerbs(herbs);
}

function setupCompare() {
  const btn = document.getElementById('compare-button');
  const clearBtn = document.getElementById('clear-compare-selection');
  if (btn) btn.addEventListener('click', compareSelectedItems);
  if (clearBtn) clearBtn.addEventListener('click', () => {
    selectedHerbIds.clear();
    const url = new URL(location.href); url.searchParams.delete('itens'); url.searchParams.delete('tipo'); history.replaceState(null, '', url);
    document.getElementById('compare-result')?.replaceChildren();
    renderHerbs(loadedHerbs);
  });
}

function updateComparePanel(herbs) {
  const container = document.getElementById('compare-selected-items');
  const btn       = document.getElementById('compare-button');
  const clearBtn  = document.getElementById('clear-compare-selection');
  const selected  = [...selectedHerbIds].map(id => herbs.find(h => h.id === id)).filter(Boolean);

  if (container) {
    container.innerHTML = selected.length
      ? selected.map(h => `<span class="compare-chip">✅ ${escHtml(h.name)}</span>`).join('')
      : '<span class="compare-placeholder">Selecione de 2 a 7 itens para ver a leitura.</span>';
  }
  if (btn) btn.disabled = selected.length < 2;
  if (clearBtn) clearBtn.disabled = selected.length === 0;
}

function spiritualMeaning(value) {
  const text = String(value || '').trim();
  if (/a descrição anterior continha alegação de saúde ou eficácia/i.test(text)) return '';
  return text
    .replace(/^Atribuição do acervo\s*[—-]\s*fonte cultural\/comunitária específica pendente;\s*não é universal:\s*/i, '')
    .split(/\s*Descrição anterior do acervo \(não validada\):/i)[0]
    .trim();
}

function compareSelectedItems() {
  const ids = [...selectedHerbIds];
  const result = document.getElementById('compare-result');
  const ritualType = document.getElementById('compare-type')?.value || 'banho';
  if (!result || ids.length < 2 || ids.length > 7) return;

  result.innerHTML = '<p class="compare-loading">Organizando as associações espirituais registradas…</p>';
  const shareUrl = new URL(location.href); shareUrl.searchParams.set('itens', ids.join(',')); shareUrl.searchParams.set('tipo', ritualType); history.replaceState(null, '', shareUrl);

  catalogRequest('/api/comparar', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ids, ritualType})
  })
  .then(r => r.json())
  .then(data => {
    if (data.error) { result.innerHTML = `<p class="compare-error">${escHtml(data.error)}</p>`; return; }

    const typeName = data.ritualLabel.toLocaleLowerCase('pt-BR');
    const combined = data.allAssociations.length
      ? `<p>Pelas atribuições espirituais registradas para ${escHtml(typeName)}, este conjunto reúne: <strong>${escHtml(data.allAssociations.join(', '))}</strong>.</p>`
      : data.ritualType === 'defumacao'
        ? `<p>O acervo registra defumação em ${data.modeCoverage} de ${data.individual.length} fichas. Ainda não há uma finalidade espiritual conjunta cadastrada para esta seleção; veja abaixo a associação de cada erva.</p>`
        : `<p>O acervo ainda não registra associações de ${escHtml(typeName)} para esta seleção. As atribuições espirituais individuais estão listadas abaixo.</p>`;
    const shared = data.sharedAssociations.length
      ? `<p><strong>Em comum entre todas:</strong> ${escHtml(data.sharedAssociations.join(', '))}.</p>`
      : '<p><strong>Em comum entre todas:</strong> nenhuma associação específica está registrada em todas as fichas selecionadas.</p>';
    const compatibility = data.modeCoverage < data.individual.length
      ? `<section class="compatibility-summary" aria-label="Compatibilidade cultural"><strong>Compatibilidade cultural: não foi possível confirmar.</strong><p>${data.individual.length - data.modeCoverage} ficha(s) não têm registro para ${escHtml(typeName)}. A falta de registro não significa incompatibilidade.</p></section>`
      : data.sharedAssociations.length
        ? `<section class="compatibility-summary" aria-label="Compatibilidade cultural"><strong>Afinidade de finalidade registrada no acervo.</strong><p>As fichas compartilham ${escHtml(data.sharedAssociations.join(', '))}. Isso indica uma afinidade temática cultural registrada, não uma validação universal da combinação nem segurança de uso.</p></section>`
        : '<section class="compatibility-summary" aria-label="Compatibilidade cultural"><strong>Compatibilidade cultural não confirmada.</strong><p>As fichas não compartilham uma finalidade específica registrada para este tipo. Isso não prova incompatibilidade; a referência depende da comunidade e da tradição consultadas.</p></section>';

    const cards = data.individual.map(item => {
      const modeRecords = item.ritualRecords.length
        ? escHtml(item.ritualRecords.join(', '))
        : 'Sem registro para este tipo no acervo.';
      const meaning = spiritualMeaning(item.spiritual);
      const spiritual = meaning
        ? escHtml(meaning)
        : 'Sem significado espiritual específico revisado nesta ficha.';
      const reviewText = ({documented_local:'Fonte cultural local registrada; não universal.',pending_source:'Fonte comunitária específica pendente.',no_attribution:'Sem atribuição específica documentada.'})[item.cultureReviewStatus] || 'Fonte comunitária específica pendente.';
      const sourceLink = item.cultureSourceUrl && /^https:\/\//i.test(item.cultureSourceUrl)
        ? `<p><strong>Referência cultural:</strong> <a href="${escHtml(item.cultureSourceUrl)}" target="_blank" rel="noopener noreferrer">Consultar fonte ↗</a></p>`
        : `<p><strong>Referência cultural:</strong> ${reviewText}</p>`;
      return `
        <article class="compare-card">
          <div class="compare-card-header">
            <span class="compare-herb-mark" aria-hidden="true">❧</span>
            <div><strong>${escHtml(item.name)}</strong><small>Atribuição cultural do acervo; pode variar entre comunidades</small></div>
          </div>
          <div class="compare-card-details">
            <p><strong>Registro de ${escHtml(data.ritualLabel.toLocaleLowerCase('pt-BR'))}:</strong> ${modeRecords}</p>
            <p><strong>Significado espiritual:</strong> ${spiritual}</p>
            ${sourceLink}
          </div>
        </article>`;
    }).join('');

    result.innerHTML = `
      <section class="spiritual-summary" aria-labelledby="spiritual-summary-title">
        <span class="spiritual-eyebrow">${escHtml(data.ritualLabel)} · LEITURA DO ACERVO</span>
        <h4 id="spiritual-summary-title">O que este conjunto representa</h4>
        ${combined}
        ${shared}
        ${compatibility}
        <p class="spiritual-scope">${data.modeCoverage} de ${data.individual.length} fichas selecionadas têm registro relacionado a ${escHtml(data.ritualLabel.toLocaleLowerCase('pt-BR'))}. A leitura reúne atribuições culturais; não confirma uma prática universal, segurança, eficácia medicinal nem modo de preparo, ingestão, aplicação ou queima. Confirme práticas com a liderança da sua comunidade.</p>
      </section>
      <h4 class="individual-title">O que cada item representa</h4>
      <div class="compare-summary compare-spiritual-list">${cards}</div>
      <div class="compare-tools"><button class="action-btn" type="button" id="share-comparison">Copiar link desta leitura</button><button class="action-btn" type="button" id="print-comparison">Imprimir leitura</button><span id="compare-tool-status" role="status" aria-live="polite"></span></div>`;
    document.getElementById('share-comparison')?.addEventListener('click', async () => {
      const link = location.href;
      const status = document.getElementById('compare-tool-status');
      try {
        if (navigator.share) await navigator.share({title:'Leitura do acervo Ervas Sagradas',url:link});
        else { await navigator.clipboard.writeText(link); status.textContent='Link copiado.'; }
      } catch (_) { status.textContent='Não foi possível compartilhar agora. Copie o endereço da página.'; }
    });
    document.getElementById('print-comparison')?.addEventListener('click', () => {
      document.body.classList.add('print-comparison');
      window.addEventListener('afterprint', () => document.body.classList.remove('print-comparison'), {once:true});
      window.print();
    });
  })
  .catch(() => {
    result.innerHTML = '<p class="compare-error">Não foi possível organizar a leitura. Tente novamente.</p>';
  });
}

// ── Registros culturais e editoriais ────────────────────────────
function renderRitualCard(record, label) {
  const citedNames = Array.isArray(record.items) && record.items.length
    ? `<div class="ritual-meta"><strong>Nomes citados no exemplo (não indicam combinação recomendada):</strong>${ritualItemsHTML(record.items)}</div>`
    : '';
  return `<article class="ritual-card">
    <div class="ritual-card-header">
      <strong>${escHtml(record.name)}</strong>
      <span class="tag badge-cat">${escHtml(label)}</span>
    </div>
    <p class="ritual-purpose">Exemplo editorial para organizar pesquisa. Não representa rito universal, receita, recomendação de uso ou tratamento; fonte comunitária específica não indicada.</p>
    ${teaDetailsHTML(record)}
    ${citedNames}
    <div class="ritual-instructions">
      <strong>Limite do registro:</strong>
      <p>Não descreve preparo ou modo de uso. Não ingerir, aplicar na pele, queimar ou inalar materiais com base neste exemplo.</p>
    </div>
  </article>`;
}

function renderRituals(type) {
  const grid = document.getElementById('ritual-grid');
  if (!grid) return;
  const list = RITUALS[type] || [];
  if (!list.length) {
    grid.innerHTML = '<div class="no-results">Nenhum registro nesta categoria.</div>';
    return;
  }
  const label = {banho:'Registro cultural relacionado a banho',chas:'Registro cultural relacionado a chá',defumacao:'Registro cultural relacionado a defumação'}[type] || 'Registro editorial';
  grid.innerHTML = list.map(record => renderRitualCard(record, label)).join('');
}

function teaDetailsHTML(record) {
  if (!record.traditionalUse && !record.benefits && !record.source) return '';
  return `<div class="ritual-tea-details">
    ${record.traditionalUse ? `<p><strong>Atribuição registrada no acervo (fonte específica pendente):</strong> ${escHtml(record.traditionalUse)}</p>` : ''}
    ${record.benefits ? `<p><strong>Nota simbólica editorial; não descreve benefício de saúde:</strong> ${escHtml(record.benefits)}</p>` : ''}
    ${record.source ? `<a href="${escHtml(record.source)}" target="_blank" rel="noopener noreferrer">Conferir referência taxonômica no Kew ↗</a><p>A referência botânica não comprova uso cultural ou efeito medicinal.</p>` : ''}
  </div>`;
}

function renderAllRituals() {
  const grid = document.getElementById('ritual-grid');
  if (!grid) return;
  const sections = [
    ['banho', 'Registros culturais relacionados a banho'],
    ['chas', 'Associações culturais relacionadas a chá'],
    ['defumacao', 'Registros culturais relacionados a defumação'],
    ['simbolicos', 'Atividades simbólicas e educativas do acervo'],
  ];
  grid.innerHTML = sections.map(([type, title]) => {
    const list = RITUALS[type] || [];
    const cards = list.map(record => renderRitualCard(record, title)).join('');
    return `<h3 style="color:var(--accent);font-size:1rem;padding:.4rem 0">${escHtml(title)}</h3>${cards}`;
  }).join('');
}

// ── Modal ───────────────────────────────────────────────────────
function setupModal() {
  document.getElementById('modal-overlay')?.addEventListener('click', e => {
    if (e.target.id === 'modal-overlay') closeModal();
  });
  document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    const overlay = document.getElementById('modal-overlay');
    if (!overlay?.classList.contains('open')) return;
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key !== 'Tab') return;
    const dialog = document.getElementById('modal-content');
    const focusable = [...dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
      .filter(el => !el.hidden && el.getClientRects().length);
    if (!focusable.length) { e.preventDefault(); dialog.focus(); return; }
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

function openModal(id) {
  lastFocusedCardId = id;
  lastFocusedCard = document.querySelector(`.herb-card[data-id="${id}"]`) || document.activeElement;
  catalogRequest(`/api/ervas/${id}`)
    .then(r => r.json())
    .then(h => renderModal(h))
    .catch(() => {});
}

function renderModal(h) {
  // Imagens botânicas: planta inteira e, quando disponível, detalhe da folha.
  const imgWrap = document.getElementById('modal-image');
  const mainSourceUrl = commonsFilePageUrl(h.img_url);
  const leafSourceUrl = commonsFilePageUrl(h.img_leaf_url);
  imgWrap.classList.toggle('has-image-pair', Boolean(h.img_leaf_url || h.img_detail_url));
  const photoFigure = (imageUrl, sourceUrl, alt, label, credit) => `
    <figure class="modal-photo">
      <img src="${escHtml(imageUrl)}" alt="${escHtml(alt)}" decoding="async" loading="lazy"
           onerror="handleImageError(this)">
      <figcaption>
        <span class="modal-photo-label">${escHtml(label)}</span>
        ${sourceUrl ? `<a class="modal-photo-credit" href="${escHtml(sourceUrl)}" target="_blank" rel="noopener noreferrer">${escHtml(credit || 'Autoria e licença da imagem')} ↗</a>` : ''}
      </figcaption>
    </figure>`;
  const photos = [];
  if (h.img_url) photos.push(photoFigure(
    h.img_url, mainSourceUrl, `${h.name} — planta inteira; ${h.sci||''}`, 'Planta inteira', h.img_credit
  ));
  if (h.img_leaf_url) photos.push(photoFigure(
    h.img_leaf_url, leafSourceUrl, `${h.name} — detalhe da folha; ${h.sci||''}`, 'Detalhe da folha', h.img_leaf_credit
  ));
  if (h.img_detail_url) photos.push(photoFigure(
    h.img_detail_url, commonsFilePageUrl(h.img_detail_url), `${h.name} — ${h.img_detail_label || 'detalhe botânico'}; ${h.sci||''}`, h.img_detail_label || 'Detalhe botânico', h.img_detail_credit
  ));
  imgWrap.innerHTML = photos.length
    ? photos.join('')
    : `<div class="modal-emoji">${escHtml(h.emoji||'🌿')}</div>`;
  imgWrap.innerHTML += `<div class="modal-temp-bar"
    style="position:absolute;bottom:0;left:0;right:0;height:4px;
           background:linear-gradient(90deg,${tempColor(h.temp)},transparent)"></div>`;

  document.getElementById('modal-name').textContent = h.name || '';
  document.getElementById('modal-sci').textContent  = h.sci  || '';

  // Badges
  const elemClass = {'fogo':'badge-elem-fogo','água':'badge-elem-água','terra':'badge-elem-terra','ar':'badge-elem-ar'}[h.elem]||'badge-cat';
  document.getElementById('modal-badges').innerHTML = [
    `<span class="modal-badge ${elemClass}">Elemento atribuído: ${escHtml(h.elem||'')}</span>`,
    `<span class="modal-badge badge-cat">${escHtml(categoryLabel(h.cat))}</span>`,
    `<span class="modal-badge badge-temp">Temperatura atribuída: ${escHtml(h.temp||'')}</span>`,
  ].join('');

  const botany = sectionHTML('Nome científico', h.sci || 'Identificação não registrada.')
    + sectionHTML('Parte ou categoria', categoryLabel(h.cat) || 'Não registrada.')
    + (h.aliases?.length ? sectionHTML('Nomes relacionados nesta ficha', h.aliases.join(', ')) : '');
  let culture = h.desc ? sectionHTML('Descrição do registro', h.desc) : '';
  if (h.spiritual) culture += sectionHTML('Atribuição cultural registrada (pode variar entre comunidades)', h.spiritual);
  const reviewLabels = {documented_local:'Fonte cultural local registrada; não representa todas as comunidades.',pending_source:'Atribuição do acervo ainda sem fonte comunitária específica identificada.',no_attribution:'Nenhuma atribuição espiritual específica documentada nas referências consultadas.'};
  culture += sectionHTML('Situação da revisão cultural', reviewLabels[h.culture_review_status] || reviewLabels.pending_source);
  if (h.culture_source_url && /^https:\/\//i.test(h.culture_source_url)) culture += `<div class="modal-section"><h3>Referência cultural</h3><p><a href="${escHtml(h.culture_source_url)}" target="_blank" rel="noopener noreferrer">Abrir estudo ou fonte comunitária ↗</a></p><p>O contexto e os limites da fonte aparecem no texto da ficha.</p></div>`;
  if (h.bath_uses.length) culture += sectionHTML('Associações culturais relacionadas a banho (não são instrução ou recomendação)', h.bath_uses.join(', '));
  if (h.tea_uses.length) culture += sectionHTML('Associações culturais relacionadas a chá (não são recomendação de consumo)', h.tea_uses.join(', '));
  if (h.can_fumigate) culture += sectionHTML('Registro cultural de defumação', 'Atribuição do acervo. Esta ficha não descreve preparo nem recomenda queima ou inalação.');
  if (h.orixas.length) culture += badgeSection('Orixás citados no registro', h.orixas.map(o => ({label:o, color:ORIXA_COLORS[o]||'#5a8a68'})));
  if (h.compat.length || h.incompat.length) culture += compatSection(h.compat, h.incompat);
  const sources = h.medical_sources || 'Sem referência específica revisada para esta espécie.';
  const links = escHtml(sources).replace(/https:\/\/[^\s<]+/g, escaped => {
    const href = escaped.replace(/[.,;]+$/, '');
    return '<a href="' + href + '" target="_blank" rel="noopener noreferrer">' + href + '</a>' + escaped.slice(href.length);
  });
  const safety = sectionHTML('Limites e segurança', h.contraindications || 'Segurança de uso não avaliada.')
    + '<p class="source-scope">Este acervo não fornece receitas nem recomenda ingestão, aplicação na pele, queima ou inalação. Fontes taxonômicas ajudam a conferir o nome da espécie; não comprovam eficácia medicinal nem representam todas as tradições.</p>'
    + '<div class="modal-section"><h3>Fontes da ficha</h3><p class="herb-sources">' + links + '</p></div>';
  document.getElementById('modal-sections').innerHTML =
    '<section class="ficha-group"><h3>Identificação botânica</h3>' + botany + '</section>'
    + '<section class="ficha-group"><h3>Registros culturais e contexto</h3>' + (culture || '<p>Sem registro cultural documentado nesta ficha.</p>') + '</section>'
    + '<section class="ficha-group"><h3>Fontes e segurança</h3>' + safety + '</section>';

  const overlay = document.getElementById('modal-overlay');
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.getElementById('modal-close-btn')?.focus();
  document.body.style.overflow = 'hidden';
  lastFocusedCard = document.activeElement;
  document.getElementById('modal-close-btn')?.focus();
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay?.classList.contains('open')) return;
  const url = new URL(location.href);
  if (url.searchParams.has('erva')) {
    url.searchParams.delete('erva');
    history.replaceState(null, '', url);
  }
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  const focusTarget = lastFocusedCard?.querySelector('.detail-link') || lastFocusedCard || document.querySelector(`.herb-card[data-id="${lastFocusedCardId}"] .detail-link`);
  lastFocusedCard = null;
  lastFocusedCardId = null;
  setTimeout(() => { if (focusTarget?.isConnected) focusTarget.focus({ preventScroll: true }); }, 350);
}

// ── Helpers de renderização ─────────────────────────────────────
function tempColor(t) {
  return {quente:'#e05c2a',fria:'#4a9aba',morna:'#d4882a',neutra:'#7a9e7e'}[t]||'#5a8a68';
}
function categoryLabel(category) {
  return ({liquido:'Líquido / hidrolato'})[category] || category || '';
}
function sectionHTML(title, text) {
  return `<div class="modal-section"><h3>${title}</h3><p>${escHtml(text)}</p></div>`;
}
function listSection(title, items, cls) {
  return `<div class="modal-section"><h3>${title}</h3><div class="uses-list">
    ${items.map(i=>`<span class="${cls}">${escHtml(i)}</span>`).join('')}
  </div></div>`;
}
function badgeSection(title, items) {
  return `<div class="modal-section"><h3>${title}</h3><div class="orixa-chips">
    ${items.map(i=>`<span class="orixa-chip"
      style="background:${i.color}33;border:1px solid ${i.color}55;color:${i.color}"
    >${escHtml(i.label)}</span>`).join('')}
  </div></div>`;
}
function compatSection(compat, incompat) {
  const notes = [
    ...(compat || []).map(item => `<span class="compat-chip">Afinidade anotada: ${escHtml(item)}</span>`),
    ...(incompat || []).map(item => `<span class="compat-chip incompat-chip">Divergência anotada: ${escHtml(item)}</span>`)
  ];
  return `<div class="modal-section"><h3>Anotações antigas de combinação</h3>
    <p>Estas notas não identificam uma fonte comunitária específica e ainda não confirmam compatibilidade ou incompatibilidade.</p>
    ${notes.length ? `<div class="compat-list">${notes.join('')}</div>` : ''}
  </div>`;
}

// ── Utilitário ─────────────────────────────────────────────────
function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;').replace(/'/g,'&#039;');
}

function commonsFilePageUrl(imageUrl) {
  if (!imageUrl) return '';
  try {
    const image = new URL(imageUrl, window.location.href);
    if (image.hostname === 'commons.wikimedia.org' && image.pathname.includes('/wiki/Special:FilePath/')) {
      const filename = decodeURIComponent(image.pathname.split('/').pop()).replace(/ /g, '_');
      return 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(filename);
    }
    if (!['upload.wikimedia.org', 'thumb.wikimedia.org'].includes(image.hostname)) return '';
    const segments = image.pathname.split('/');
    const filename = decodeURIComponent(image.pathname.includes('/thumb/') ? segments.at(-2) : segments.at(-1)).replace(/ /g, '_');
    return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(filename)}`;
  } catch (_) {
    return '';
  }
}

function handleImageError(img) {
  if (!img.dataset.originalFallback) {
    try {
      const imageUrl = new URL(img.src, window.location.href);
      if (['upload.wikimedia.org', 'thumb.wikimedia.org'].includes(imageUrl.hostname) && imageUrl.pathname.includes('/thumb/')) {
        const filename = decodeURIComponent(imageUrl.pathname.split('/').at(-2));
        img.dataset.originalFallback = '1';
        img.src = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}`;
        return;
      }
    } catch (_) { /* usa o estado visual de imagem indisponível */ }
  }
  img.hidden = true;
  img.parentElement?.classList.add('image-unavailable');
}

function ritualItemsHTML(items) {
  return `<div class="ritual-items">${items.map(name => {
    const herb = loadedHerbs.find(item => item.name.toLocaleLowerCase('pt-BR') === name.toLocaleLowerCase('pt-BR'));
    if (!herb?.img_url) return `<span class="ritual-item"><span class="ritual-item-fallback">🌿</span>${escHtml(name)}</span>`;
    return `<span class="ritual-item"><img src="${escHtml(herb.img_url)}" alt="" loading="lazy" decoding="async" onerror="handleImageError(this)">${escHtml(name)}</span>`;
  }).join('')}</div>`;
}
