/* PWA — instalar / desinstalar */
let deferredPrompt = null;

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches
    || window.navigator.standalone === true;
}

function updatePwaButtons() {
  const btnInstall = document.getElementById('btnInstall');
  const btnUninstall = document.getElementById('btnUninstall');
  if (!btnInstall || !btnUninstall) return;

  if (isStandalone()) {
    btnInstall.style.display = 'none';
    btnUninstall.style.display = 'block';
  } else {
    btnUninstall.style.display = 'block';
    // Mostra instalar se o navegador ofereceu o prompt, ou sempre (iOS tem instruções)
    btnInstall.style.display = 'block';
    if (!deferredPrompt && !/iphone|ipad|ipod/i.test(navigator.userAgent)) {
      // Chrome desktop/android sem prompt ainda: mantém botão; ao clicar explica
    }
  }
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  updatePwaButtons();
});

window.addEventListener('appinstalled', () => {
  deferredPrompt = null;
  updatePwaButtons();
  alert('App instalado! Você pode abrir pelo ícone na tela inicial.');
});

async function installApp() {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    deferredPrompt = null;
    if (outcome === 'accepted') {
      updatePwaButtons();
    }
    return;
  }

  const ua = navigator.userAgent || '';
  if (/iphone|ipad|ipod/i.test(ua)) {
    alert(
      'No iPhone/iPad:\n\n' +
      '1. Toque no botão Compartilhar (□↑)\n' +
      '2. Role e toque em "Adicionar à Tela de Início"\n' +
      '3. Confirme em "Adicionar"'
    );
    return;
  }

  if (isStandalone()) {
    alert('O app já está instalado.');
    return;
  }

  alert(
    'Para instalar:\n\n' +
    '• Chrome/Edge no celular: menu ⋮ → "Instalar app" ou "Adicionar à tela inicial"\n' +
    '• Chrome no computador: ícone ⊕ na barra de endereço\n\n' +
    'Se o botão não aparecer sozinho, abra o site em HTTPS (Netlify) e use o menu do navegador.'
  );
}

function uninstallApp() {
  if (isStandalone()) {
    alert(
      'Para desinstalar o app:\n\n' +
      '• Android: mantenha pressionado o ícone → Desinstalar / Remover\n' +
      '• iPhone/iPad: mantenha pressionado o ícone → Remover app\n' +
      '• Windows: Configurações → Aplicativos → YUM! → Desinstalar\n' +
      '• Chrome no PC: chrome://apps → clique com o direito no app → Remover'
    );
    return;
  }

  alert(
    'O app ainda não está aberto em modo instalado.\n\n' +
    'Se você já instalou, remova o ícone:\n' +
    '• Celular: segure o ícone → Desinstalar/Remover\n' +
    '• PC (Chrome): chrome://apps → Remover'
  );
}

// Registrar service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.warn('SW não registrado:', err);
    });
    updatePwaButtons();
  });
} else {
  document.addEventListener('DOMContentLoaded', updatePwaButtons);
}

updatePwaButtons();
