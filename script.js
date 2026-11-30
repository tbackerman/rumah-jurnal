const root=document.documentElement;document.getElementById('theme').onclick=()=>{root.classList.toggle('dark');document.getElementById('theme').textContent=root.classList.contains('dark')?'☾':'☼'};document.getElementById('hamb').onclick=()=>document.getElementById('nav').classList.toggle('open');
// Appwrite authentication (aktif setelah nilai pada appwrite-config.js diisi)
(function () {
  const cfg = window.APPWRITE_CONFIG;
  if (!cfg || cfg.projectId.startsWith('GANTI_') || !window.Appwrite) return;
  const client = new Appwrite.Client().setEndpoint(cfg.endpoint).setProject(cfg.projectId);
  const account = new Appwrite.Account(client);
  const message = (id, text, error = false) => { const el = document.getElementById(id); if (el) { el.textContent = text; el.style.color = error ? '#b42318' : '#26734d'; } };
  document.getElementById('loginForm')?.addEventListener('submit', async (event) => {
    event.preventDefault(); message('loginMessage', 'Memproses...');
    try { await account.createEmailPasswordSession(document.getElementById('loginEmail').value, document.getElementById('loginPassword').value); message('loginMessage', 'Login berhasil.'); }
    catch (error) { message('loginMessage', error.message || 'Login gagal.', true); }
  });
  document.getElementById('githubLogin')?.addEventListener('click', () => account.createOAuth2Session('github', window.location.origin + '/#login-success', window.location.origin + '/#login-error'));
  document.getElementById('registerForm')?.addEventListener('submit', async (event) => {
    event.preventDefault(); message('registerMessage', 'Memproses...');
    try { await account.create(Appwrite.ID.unique(), document.getElementById('registerEmail').value, document.getElementById('registerPassword').value, document.getElementById('registerName').value); message('registerMessage', 'Akun dibuat. Silakan login.'); }
    catch (error) { message('registerMessage', error.message || 'Registrasi gagal.', true); }
  });
})();
