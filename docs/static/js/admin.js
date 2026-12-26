const authForm = document.getElementById('auth-form');
const adminCatalog = document.getElementById('admin-catalog');
const editor = document.getElementById('editor');
const statusText = document.getElementById('admin-status');
const searchInput = document.getElementById('admin-search');
const deleteButton = document.getElementById('delete-herb');
const list = document.getElementById('admin-list');
const editorFields = document.getElementById('editor-fields');
const fields = {
  name:'Nome', sci:'Nome científico', emoji:'Ícone', temp:'Temperatura', elem:'Elemento',
  cat:'Categoria', desc:'Descrição', spiritual:'Associações espirituais',
  bath_uses:'Associações com banho', tea_uses:'Associações com chá', can_fumigate:'Defumação registrada',
  fumig:'Registro de defumação', orixas:'Orixás', colors:'Cores', compat:'Compatibilidades culturais',
  incompat:'Incompatibilidades culturais', preparo:'Observação histórica', img_url:'URL da foto',
  recommended:'Tipos de associação', contraindications:'Limites e segurança', medical_sources:'Fontes botânicas e outras',
  culture_review_status:'Situação da revisão cultural', culture_source_url:'URL da referência cultural',
  img_detail_url:'URL da foto complementar', img_detail_label:'Legenda da foto complementar', img_detail_credit:'Crédito da foto complementar',
  aliases:'Nomes também registrados', is_brazil_native:'Espécie nativa do Brasil (fonte taxonômica)'
};
const options = {
  temp:['quente','fria','morna','neutra'],
  elem:['fogo','água','terra','ar'],
  cat:['erva','folha','flor','raiz','casca','resina','semente','fruto','liquido'],
  culture_review_status:['pending_source','documented_local','no_attribution']
};
const longFields = new Set(['desc','spiritual','fumig','preparo','contraindications','medical_sources']);
const statusLabels = {pending_source:'Fonte cultural pendente',documented_local:'Fonte local registrada',no_attribution:'Sem atribuição documentada'};
let sessionToken;
let sessionUserId;
let records = [];
let currentId;

for (const [name, caption] of Object.entries(fields)) {
  const label = document.createElement('label');
  label.textContent = caption + (listFields.includes(name) ? ' (um por linha)' : '');
  const input = document.createElement(options[name] ? 'select' : longFields.has(name) || listFields.includes(name) ? 'textarea' : 'input');
  input.name = name;
  if (options[name]) {
    for (const value of ['', ...options[name]]) input.add(new Option(value ? (name === 'culture_review_status' ? statusLabels[value] : value) : 'Sem classificação', value));
  } else if (name === 'can_fumigate' || name === 'is_brazil_native') input.type = 'checkbox';
  else if (['img_url','culture_source_url','img_detail_url'].includes(name)) input.type = 'url';
  if (name === 'name') { input.required = true; input.maxLength = 120; }
  if (['img_url','culture_source_url','img_detail_url'].includes(name)) input.maxLength = 1200;
  label.append(input);
  editorFields.append(label);
}

function showEditor(row = {}) {
  currentId = row.id;
  document.getElementById('editor-title').textContent = currentId ? 'Editar ficha' : 'Nova ficha';
  deleteButton.hidden = !currentId;
  for (const name of Object.keys(fields)) {
    const input = editor.elements.namedItem(name);
    if (name === 'can_fumigate' || name === 'is_brazil_native') input.checked = Boolean(row[name]);
    else if (listFields.includes(name)) input.value = (row[name] || []).join('\n');
    else input.value = row[name] ?? '';
  }
  editor.hidden = false;
  editor.elements.namedItem('name').focus();
}

function showList() {
  const term = normalizeCatalog(searchInput.value.trim());
  const items = records.filter(row => [row.name,row.sci,...row.aliases,...row.orixas].some(value => normalizeCatalog(value).includes(term)));
  list.replaceChildren(...items.map(row => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'action-btn';
    button.textContent = row.name;
    button.addEventListener('click', () => showEditor(row));
    item.append(button);
    return item;
  }));
}

async function refreshCatalog() {
  catalogLoad = null;
  records = await catalogRows();
  showList();
  refreshCultureReview();
}

authForm.addEventListener('submit', async event => {
  event.preventDefault();
  const form = new FormData(authForm);
  statusText.textContent = 'Entrando…';
  try {
    const session = await supabaseRequest('/auth/v1/token?grant_type=password', {
      method:'POST', body:JSON.stringify({email:form.get('email'), password:form.get('password')})
    });
    if (session.user.app_metadata.ervas_admin !== true) throw new Error('Acesso ao catálogo não autorizado para esta conta.');
    await refreshCatalog();
    sessionToken = session.access_token;
    sessionUserId = session.user.id;
    await refreshSuggestions();
    await refreshCultureReview();
    authForm.hidden = true;
    adminCatalog.hidden = false;
    statusText.textContent = '';
  } catch (error) {
    statusText.textContent = error.message;
  } finally {
    authForm.reset();
  }
});

document.getElementById('sign-out').addEventListener('click', async () => {
  const token = sessionToken;
  sessionToken = null;
  sessionUserId = null;
  adminCatalog.hidden = true;
  editor.hidden = true;
  authForm.hidden = false;
  statusText.textContent = 'Sessão encerrada neste navegador.';
  try { await supabaseRequest('/auth/v1/logout?scope=local', { method:'POST', token }); }
  catch { /* O token em memória já foi removido. */ }
});

document.getElementById('new-herb').addEventListener('click', () => showEditor());
searchInput.addEventListener('input', showList);
document.getElementById('culture-review-filter')?.addEventListener('change', refreshCultureReview);

async function mutate(method, id, payload) {
  const data = await supabaseRequest('/rest/v1/ervas_fichas' + (id ? '?id=eq.' + id : ''), {
    token:sessionToken, method, headers:{ Prefer:'return=representation' },
    ...(payload ? { body:JSON.stringify(payload) } : {})
  });
  if (!Array.isArray(data) || data.length !== 1) throw new Error('A operação não alterou uma ficha.');
  editor.hidden = true;
  statusText.textContent = method === 'DELETE' ? 'Ficha excluída.' : 'Ficha salva.';
  try { await refreshCatalog(); }
  catch { statusText.textContent += ' Recarregue a página para atualizar a lista.'; }
}

editor.addEventListener('submit', async event => {
  event.preventDefault();
  if (!sessionToken) return;
  const submitter = event.submitter;
  if (submitter) submitter.disabled = true;
  try {
    const payload = {};
    for (const name of Object.keys(fields)) {
      const input = editor.elements.namedItem(name);
      const value = input.value.trim();
      if (['img_url','culture_source_url','img_detail_url'].includes(name) && value && !value.startsWith('https://')) throw new Error('Use endereços HTTPS para fontes e fotos.');
      if (name === 'aliases') payload[name] = value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
      else if (name === 'can_fumigate') payload[name] = input.checked ? 1 : 0;
      else if (name === 'is_brazil_native') payload[name] = input.checked;
      else if (listFields.includes(name)) payload[name] = JSON.stringify(value.split(/\r?\n/).map(line => line.trim()).filter(Boolean));
      else payload[name] = value || null;
    }
    if (!payload.name) throw new Error('Informe o nome da ficha.');
    if (payload.culture_review_status === 'documented_local' && !payload.culture_source_url) throw new Error('Inclua a referência cultural antes de marcar a fonte local como registrada.');
    if (!currentId) payload.is_custom = 1;
    await mutate(currentId ? 'PATCH' : 'POST', currentId, payload);
  } catch (error) {
    statusText.textContent = error.message;
  } finally {
    if (submitter) submitter.disabled = false;
  }
});

deleteButton.addEventListener('click', async () => {
  if (!sessionToken || !currentId || !confirm('Excluir esta ficha do catálogo?')) return;
  deleteButton.disabled = true;
  try { await mutate('DELETE', currentId); }
  catch (error) { statusText.textContent = error.message; }
  finally { deleteButton.disabled = false; }
});


const suggestionList = document.getElementById('suggestion-list');

async function refreshSuggestions() {
  if (!suggestionList || !sessionToken) return;
  const rows = await supabaseRequest('/rest/v1/catalog_suggestions?select=*&status=eq.pending&order=created_at.asc&limit=100', { token:sessionToken });
  suggestionList.replaceChildren();
  if (!rows.length) {
    const empty = document.createElement('li');
    empty.textContent = 'Nenhuma sugestão aguardando revisão.';
    suggestionList.append(empty);
    return;
  }
  for (const row of rows) {
    const item = document.createElement('li');
    item.className = 'suggestion-item';
    const title = document.createElement('strong');
    title.textContent = (row.suggestion_type || 'sugestão') + ' · ' + (row.herb_name || 'sem nome');
    const message = document.createElement('p');
    message.textContent = row.message || '';
    item.append(title, message);
    for (const [label, value] of [['Nome sugerido',row.suggested_name],['Nome científico',row.scientific_name],['Autoria da foto',row.image_author],['Licença da foto',row.image_license]]) {
      if (!value) continue;
      const detail = document.createElement('p');
      detail.textContent = label + ': ' + value;
      item.append(detail);
    }
    for (const [label, value] of [['Fonte',row.source_url],['Imagem',row.image_url]]) {
      if (!value || !value.startsWith('https://')) continue;
      const link = document.createElement('a');
      link.href = value;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = label + ' ↗';
      item.append(link);
    }
    const actions = document.createElement('div');
    actions.className = 'form-actions';
    for (const [status,label] of [['applied','Marcar como aplicada'],['rejected','Recusar']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'action-btn';
      button.textContent = label;
      button.addEventListener('click', async () => {
        button.disabled = true;
        try {
          const updated = await supabaseRequest('/rest/v1/catalog_suggestions?id=eq.' + encodeURIComponent(row.id), {
            token:sessionToken, method:'PATCH',
            headers:{ Prefer:'return=representation' },
            body:JSON.stringify({ status, reviewed_at:new Date().toISOString(), reviewed_by:sessionUserId })
          });
          if (!updated?.length) throw new Error('A sugestão não foi atualizada.');
          statusText.textContent = status === 'applied' ? 'Sugestão marcada como aplicada.' : 'Sugestão recusada.';
          await refreshSuggestions();
        } catch (error) {
          statusText.textContent = error.message;
          button.disabled = false;
        }
      });
      actions.append(button);
    }
    item.append(actions);
    suggestionList.append(item);
  }
}

async function refreshCultureReview() {
  const reviewList = document.getElementById('culture-review-list');
  const filter = document.getElementById('culture-review-filter')?.value || '';
  if (!reviewList) return;
  const items = records.filter(row => !row.canonical_id && (!filter || row.culture_review_status === filter));
  reviewList.replaceChildren();
  if (!items.length) {
    const empty = document.createElement('li');
    empty.textContent = 'Nenhuma ficha nesta situação.';
    reviewList.append(empty);
    return;
  }
  for (const row of items) {
    const item = document.createElement('li');
    item.className = 'suggestion-item';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'action-btn';
    button.textContent = (row.name || 'Ficha') + ' · ' + (statusLabels[row.culture_review_status] || 'Fonte cultural pendente');
    button.addEventListener('click', () => showEditor(row));
    item.append(button);
    if (row.culture_source_url) {
      const link = document.createElement('a');
      link.href = row.culture_source_url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Abrir referência cultural ↗';
      item.append(link);
    }
    reviewList.append(item);
  }
}
