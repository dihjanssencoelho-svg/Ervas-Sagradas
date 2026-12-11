const requestForm = document.getElementById('recovery-request');
const resetForm = document.getElementById('recovery-reset');
const recoveryStatus = document.getElementById('recovery-status');
const fragment = new URLSearchParams(location.hash.slice(1));
const callbackUrl = new URL('./recuperar.html', location.href);
let recoveryToken = fragment.get('type') === 'recovery' ? fragment.get('access_token') : null;

if (location.hash || location.search) history.replaceState(null, '', callbackUrl.pathname);
if (fragment.has('error')) {
  recoveryStatus.textContent = 'O link expirou ou já foi utilizado. Solicite um novo.';
}
requestForm.hidden = Boolean(recoveryToken);
resetForm.hidden = !recoveryToken;

requestForm.addEventListener('submit', async event => {
  event.preventDefault();
  const button = event.submitter;
  const email = new FormData(requestForm).get('email').trim();
  button.disabled = true;
  try {
    await supabaseRequest('/auth/v1/recover?redirect_to=' + encodeURIComponent(callbackUrl.href), {
      method: 'POST', body: JSON.stringify({ email })
    });
    recoveryStatus.textContent = 'Se o e-mail estiver cadastrado, o link chegará à sua caixa de entrada. Confira também o spam.';
    requestForm.reset();
  } catch {
    recoveryStatus.textContent = 'Não foi possível enviar o link agora. Aguarde alguns minutos e tente novamente.';
  } finally {
    button.disabled = false;
  }
});

resetForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (!recoveryToken) return;
  const button = event.submitter;
  const data = new FormData(resetForm);
  if (data.get('password') !== data.get('confirmation')) {
    recoveryStatus.textContent = 'As senhas digitadas precisam coincidir.';
    return;
  }
  button.disabled = true;
  try {
    await supabaseRequest('/auth/v1/user', {
      method: 'PUT', token: recoveryToken,
      body: JSON.stringify({ password: data.get('password') })
    });
    const token = recoveryToken;
    recoveryToken = null;
    resetForm.reset();
    resetForm.hidden = true;
    recoveryStatus.textContent = 'Senha atualizada. Volte ao painel e entre com a nova senha.';
    try { await supabaseRequest('/auth/v1/logout?scope=local', { method: 'POST', token }); }
    catch { /* O token em memória já foi descartado. */ }
  } catch {
    recoveryStatus.textContent = 'Não foi possível atualizar a senha. Confira os requisitos ou solicite um novo link.';
    requestForm.hidden = false;
  } finally {
    button.disabled = false;
  }
});
