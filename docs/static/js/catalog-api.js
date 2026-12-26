const supabaseUrl = "https://cuczsrmhvuolqepqsxgn.supabase.co";
const supabaseKey = "sb_publishable_Tf7NR2BkgiOuhfLKQurGPQ_CquOCFla";
const listFields = ['bath_uses','tea_uses','orixas','colors','compat','incompat','recommended','aliases'];

async function supabaseRequest(path, { token, ...options } = {}) {
  const response = await fetch(supabaseUrl + path, {
    ...options,
    headers: {
      apikey: supabaseKey,
      'Content-Type': 'application/json',
      ...(token ? { Authorization: 'Bearer ' + token } : {}),
      ...options.headers
    }
  });
  const data = response.status === 204 ? null : await response.json();
  if (!response.ok) throw new Error(data?.message || data?.msg || 'Falha ao acessar o catálogo.');
  return data;
}

function parseHerb(row) {
  for (const field of listFields) {
    if (Array.isArray(row[field])) continue;
    try { row[field] = JSON.parse(row[field]) || []; }
    catch { row[field] = []; }
  }
  return row;
}

let catalogLoad;
function catalogRows() {
  if (!catalogLoad) catalogLoad = (async () => {
    const rows = [];
    for (let offset = 0; ; offset += 500) {
      const page = await supabaseRequest('/rest/v1/ervas_fichas?select=*&order=name.asc,id.asc&limit=500&offset=' + offset);
      rows.push(...page.map(parseHerb));
      if (page.length < 500) return rows;
    }
  })().catch(error => { catalogLoad = null; throw error; });
  return catalogLoad;
}

function updateCatalogStats(rows) {
  const publicRows = rows.filter(row => !row.canonical_id);
  const stats = {
    total: publicRows.length,
    banho: publicRows.filter(row => row.bath_uses.length).length,
    cha: publicRows.filter(row => row.tea_uses.length).length,
    defumacao: publicRows.filter(row => row.can_fumigate).length
  };
  for (const [id, value] of Object.entries(stats)) {
    const item = document.getElementById('dash-' + id);
    if (item) item.textContent = value;
  }
}

function compareRecords(a, b) {
  const shared = a.orixas.filter(name => b.orixas.includes(name));
  const fromA = a.compat.includes(b.name);
  const fromB = b.compat.includes(a.name);
  if (fromA && fromB) return 'Compatibilidade cultural registrada em ambas as fichas. O registro não avalia segurança de uso.';
  if (fromA || fromB) return 'Uma das fichas registra compatibilidade cultural.';
  if (a.incompat.includes(b.name) || b.incompat.includes(a.name)) return 'O catálogo registra incompatibilidade cultural.';
  if (shared.length) return 'Referências espirituais em comum: ' + shared.join(', ') + '.';
  const uses = a.recommended.filter(item => b.recommended.includes(item));
  if (uses.length) return 'Associações tradicionais em comum: ' + uses.join(', ') + '.';
  return 'Sem afinidade cultural ou conflito registrado no catálogo.';
}

function normalizeCatalog(value) {
  return String(value ?? '').toLocaleLowerCase('pt-BR').normalize('NFD').replace(/\p{M}/gu, '');
}

const catalogCollections = {
  'folhas-flores': { label:'Folhas e flores', categories:['folha','flor'] },
  'cascas-resinas': { label:'Cascas e resinas', categories:['casca','resina'] },
  'raizes-sementes': { label:'Raízes e sementes', categories:['raiz','semente'] },
  orixas: { label:'Registros por orixá', hasOrixas:true },
  brasil: { label:'Nativas do Brasil', brazilNative:true }
};

async function catalogRequest(path, options) {
  const url = new URL(path, location.origin);
  const rows = await catalogRows();
  updateCatalogStats(rows);
  let data;
  if (url.pathname === '/api/comparar') {
    const { ids, ritualType = 'banho' } = JSON.parse(options.body);
    const uniqueIds = [...new Set(ids)];
    const herbs = uniqueIds.map(id => rows.find(row => row.id === id)).filter(Boolean);
    if (herbs.length !== uniqueIds.length || herbs.length < 2 || herbs.length > 7) {
      return { json: async () => ({ error: 'Selecione de duas a sete fichas válidas.' }) };
    }
    if (!['banho', 'cha', 'defumacao'].includes(ritualType)) {
      return { json: async () => ({ error: 'Escolha banho, chá ou defumação.' }) };
    }
    const ritualLabels = { banho:'Banho', cha:'Chá', defumacao:'Defumação' };
    const usesFor = herb => {
      if (ritualType === 'banho') return herb.bath_uses || [];
      if (ritualType === 'cha') return herb.tea_uses || [];
      return herb.can_fumigate ? ['Registro cultural de defumação presente'] : [];
    };
    const modeUses = ritualType === 'defumacao' ? [] : herbs.flatMap(usesFor);
    const allAssociations = [...new Map(
      modeUses.filter(Boolean).map(item => [normalizeCatalog(item), item])
    ).values()];
    const firstUses = ritualType === 'defumacao' ? [] : usesFor(herbs[0]);
    const sharedAssociations = firstUses.filter(item =>
      item && herbs.slice(1).every(herb =>
        usesFor(herb).some(other => normalizeCatalog(other) === normalizeCatalog(item))
      )
    );
    const individual = herbs.map(herb => ({
      id: herb.id,
      name: herb.name,
      spiritual: herb.spiritual || '',
      cultureReviewStatus: herb.culture_review_status || 'pending_source',
      cultureSourceUrl: herb.culture_source_url || '',
      ritualRecords: usesFor(herb)
    }));
    data = {
      herbs,
      ritualType,
      ritualLabel: ritualLabels[ritualType],
      allAssociations,
      sharedAssociations,
      individual,
      modeCoverage: individual.filter(item => item.ritualRecords.length).length
    };
  } else if (url.pathname.startsWith('/api/ervas/')) {
    const requested = rows.find(row => row.id === Number(url.pathname.split('/').pop()));
    data = requested?.canonical_id ? rows.find(row => row.id === requested.canonical_id) : requested;
    if (!data) throw new Error('Ficha não encontrada.');
  } else {
    const term = normalizeCatalog(url.searchParams.get('q'));
    const filterOrixa = url.searchParams.get('orixa');
    const collection = catalogCollections[url.searchParams.get('colecao')];
    const reviewFilter = url.searchParams.get('review');
    const detailFilter = url.searchParams.get('detail') === '1';
    data = rows.filter(row => !row.canonical_id
      && (!reviewFilter || row.culture_review_status === reviewFilter)
      && (!detailFilter || Boolean(row.img_detail_url || row.img_leaf_url))
      && (!filterOrixa || row.orixas.includes(filterOrixa))
      && (!collection?.categories || collection.categories.includes(row.cat))
      && (!collection?.hasOrixas || row.orixas.length)
      && (!collection?.brazilNative || row.is_brazil_native)
      && ['temp','elem','cat'].every(field => {
      const value = url.searchParams.get(field);
      return !value || row[field] === value;
    }) && [row.name,row.sci,row.desc,row.spiritual,...row.aliases,...row.bath_uses,...row.tea_uses,...row.orixas]
      .some(value => normalizeCatalog(value).includes(term)));
  }
  return { json: async () => data };
}


const contributionForm = document.getElementById('contribution-form');
if (contributionForm) {
  const status = document.getElementById('contribution-status');
  contributionForm.addEventListener('submit', async event => {
    event.preventDefault();
    const form = new FormData(contributionForm);
    if (String(form.get('company') || '').trim()) {
      status.textContent = 'Sugestão enviada para revisão.';
      contributionForm.reset();
      return;
    }
    let lastSent = 0;
    try { lastSent = Number(localStorage.getItem('ervas_suggestion_last_sent') || 0); } catch {}
    if (Date.now() - lastSent < 30000) {
      status.textContent = 'Aguarde alguns segundos antes de enviar outra sugestão.';
      return;
    }
    const payload = {};
    for (const key of ['suggestion_type','herb_name','suggested_name','scientific_name','source_url','image_url','image_author','image_license','message']) {
      const value = String(form.get(key) || '').trim();
      payload[key] = value || null;
    }
    payload.message = payload.message || '';
    if (payload.suggestion_type === 'foto') {
      if (!payload.image_url?.startsWith('https://') || !payload.source_url?.startsWith('https://')
        || !payload.image_author || !payload.image_license) {
        status.textContent = 'Para sugerir uma foto, informe os links, a autoria e a licença.';
        return;
      }
    }
    if (payload.source_url && !payload.source_url.startsWith('https://')) {
      status.textContent = 'Use links HTTPS para as fontes.';
      return;
    }
    const submit = contributionForm.querySelector('button[type="submit"]');
    submit.disabled = true;
    status.textContent = 'Enviando para revisão…';
    try {
      await supabaseRequest('/rest/v1/catalog_suggestions', {
        method:'POST',
        headers:{ Prefer:'return=minimal' },
        body:JSON.stringify(payload)
      });
      try { localStorage.setItem('ervas_suggestion_last_sent', String(Date.now())); } catch {}
      contributionForm.reset();
      status.textContent = 'Sugestão recebida. Ela ficará privada até a revisão administrativa.';
    } catch (error) {
      status.textContent = error.message;
    } finally {
      submit.disabled = false;
    }
  });
}
