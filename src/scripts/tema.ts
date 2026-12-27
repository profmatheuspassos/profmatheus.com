const botao = document.querySelector<HTMLButtonElement>('#tema')!;
const raiz = document.documentElement;
const sistema = matchMedia('(prefers-color-scheme: dark)');

function escuro() {
  return raiz.dataset.theme ? raiz.dataset.theme === 'dark' : sistema.matches;
}

function atualizar() {
  botao.setAttribute('aria-pressed', String(escuro()));
}

botao.addEventListener('click', () => {
  const tema = escuro() ? 'light' : 'dark';
  raiz.dataset.theme = tema;
  atualizar();
  try {
    localStorage.setItem('tema', tema);
  } catch {
    // A escolha continua válida nesta página.
  }
});

sistema.addEventListener('change', atualizar);
window.addEventListener('pageshow', atualizar);
atualizar();
botao.hidden = false;
