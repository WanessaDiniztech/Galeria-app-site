// Dados dos aplicativos e arquivos para download
const appData = [
  {
    id: 1,
    name: "Assistente Cristão",
    description: "é um aplicativo desenvolvido para auxiliar cristãos no dia a dia, oferecendo conversas interativas, orientações bíblicas, versículos inspiradores e apoio espiritual.",
    icon: "./images/criao.PNG",
    fallbackIcon: "💻",
    downloadUrl: "https://expo.dev/accounts/wanessaimdb/projects/Assistente-Cristao/builds/ed8f0c0f-0b58-40d5-a842-92132b40fc0f",
    fileName: "vscode-setup.exe"
  },
  {
    id: 2,
    name: "EM BREVE......",
    description: "EM BREVE......",
    icon: "",
    fallbackIcon: "",
    downloadUrl: "",
    fileName: "figma-desktop.dmg"
  },
  {
    id: 3,
    name: "EM BREVE......",
    description: "EM BREVE......",
    icon: "",
    fallbackIcon: "",
    downloadUrl: "",
    fileName: "vlc-media-player.exe"
  },
  {
    id: 4,
    name: "EM BREVE......",
    description: "EM BREVE......",
    icon: "",
    fallbackIcon: "",
    downloadUrl: "",
    fileName: "chrome-installer.exe"
  },
  {
    id: 5,
    name: "EM BREVE......",
    description: "EM BREVE......",
    icon: "",
    fallbackIcon: "",
    downloadUrl: "",
    fileName: "discord-setup.exe"
  },
  {
    id: 6,
    name: "EM BREVE......",
    description: "EM BREVE......s",
    icon: "",
    fallbackIcon: "",
    downloadUrl: "https://www.libreoffice.org/download/download/",
    fileName: "libreoffice-installer.msi"
  },
  {
    id: 7,
    name: "EM BREVE......",
    description: "EM BREVE......",
    icon: "",
    fallbackIcon: "",
    downloadUrl: "https://www.gimp.org/downloads/",
    fileName: "gimp-installer.exe"
  },
  {
    id: 8,
    name: "EM BREVE......",
    description: "EM BREVE......",
    icon: "",
    fallbackIcon: "",
    downloadUrl: "https://www.spotify.com/download/",
    fileName: "spotify-installer.exe"
  },
  {
    id: 9,
    name: "EM BREVE......",
    description: "EM BREVE......s",
    icon: "",
    fallbackIcon: "",
    downloadUrl: "https://www.dropbox.com/downloading",
    fileName: "dropbox-installer.exe"
  },
  {
    id: 10,
    name: "EM BREVE......",
    description: "EM BREVE......",
    icon: "",
    fallbackIcon: "",
    downloadUrl: "https://git-scm.com/downloads",
    fileName: "git-installer.exe"
  },
  {
    id: 11,
    name: "EM BREVE......",
    description: "EM BREVE......s",
    icon: "",
    fallbackIcon: "",
    downloadUrl: "https://github.com/microsoft/terminal/releases/latest",
    fileName: "windows-terminal.msixbundle"
  },
  {
    id: 12,
    name: "EM BREVE......",
    description: "EM BREVE......s",
    icon: "",
    fallbackIcon: "",
    downloadUrl: "https://www.openshot.org/download/",
    fileName: "openshot-video-editor.exe"
  }
];

// Elementos DOM
const galleryGrid = document.getElementById('galleryGrid');
const loadingModal = document.getElementById('loadingModal');

// Função para criar um card de aplicativo
function createAppCard(app) {
  const card = document.createElement('div');
  card.className = 'app-card';
  card.setAttribute('data-app-id', app.id);

  card.innerHTML = `
    <div class="app-icon">
      <div class="icon-container">
        <img src="${app.icon}" alt="${app.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="fallback-icon" style="display: none;">${app.fallbackIcon}</div>
      </div>
    </div>
    <h3 class="app-name">${app.name}</h3>
    <p class="app-description">${app.description}</p>
    <button class="download-btn" onclick="downloadApp(${app.id})">
      📥 Baixar Agora
    </button>
  `;

  return card;
}

// Função para renderizar todos os apps
function renderApps() {
  galleryGrid.innerHTML = '';

  appData.forEach((app, index) => {
    const card = createAppCard(app);

    // Adiciona animação de entrada escalonada
    setTimeout(() => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(50px)';
      galleryGrid.appendChild(card);

      // Anima a entrada
      requestAnimationFrame(() => {
        card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      });
    }, index * 80);
  });
}

// Função para mostrar modal de loading
function showLoadingModal() {
  loadingModal.classList.add('show');
}

// Função para esconder modal de loading
function hideLoadingModal() {
  loadingModal.classList.remove('show');
}

// Função para simular download
function downloadApp(appId) {
  const app = appData.find(a => a.id === appId);
  if (!app) {
    alert('Aplicativo não encontrado!');
    return;
  }

  // Mostra loading
  showLoadingModal();

  setTimeout(() => {
    hideLoadingModal();

    // Redireciona o usuário para a página
    window.open(app.downloadUrl, '_blank'); // Abre em nova aba

    // Feedback visual no botão
    const button = event.target;
    const originalText = button.innerHTML;

    button.innerHTML = '✅ Abrindo página!';
    button.style.background = 'linear-gradient(135deg, #10B981, #059669)';

    setTimeout(() => {
      button.innerHTML = originalText;
      button.style.background = '';
    }, 3000);

    // Notificação
    showSuccessNotification(`Página de ${app.name} aberta!`);
  }, 1500);
}

// Função para mostrar notificação de sucesso
function showSuccessNotification(message) {
  // Remove notificação anterior se existir
  const existingNotification = document.querySelector('.success-notification');
  if (existingNotification) {
    existingNotification.remove();
  }

  const notification = document.createElement('div');
  notification.className = 'success-notification';
  notification.innerHTML = `
    <div class="notification-content">
      <span class="notification-icon">🎉</span>
      <span class="notification-message">${message}</span>
    </div>
  `;

  // Adiciona estilos para a notificação
  notification.style.cssText = `
    position: fixed;
    top: 2rem;
    right: 2rem;
    background: linear-gradient(135deg, #10B981, #059669);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(16, 185, 129, 0.3);
    z-index: 1001;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    max-width: 300px;
  `;

  const notificationContent = notification.querySelector('.notification-content');
  notificationContent.style.cssText = `
    display: flex;
    align-items: center;
    gap: 0.75rem;
  `;

  const icon = notification.querySelector('.notification-icon');
  icon.style.fontSize = '1.25rem';

  document.body.appendChild(notification);

  // Anima a entrada
  requestAnimationFrame(() => {
    notification.style.transform = 'translateX(0)';
  });

  // Remove após 4 segundos
  setTimeout(() => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 4000);
}

// Função para adicionar efeitos de hover aos cards
function addHoverEffects() {
  const cards = document.querySelectorAll('.app-card');

  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      // Adiciona um brilho sutil ao card
      card.style.boxShadow = `
        0 20px 60px rgba(139, 92, 246, 0.4),
        0 0 0 1px rgba(139, 92, 246, 0.5),
        inset 0 1px 0 rgba(255, 255, 255, 0.1)
      `;
    });

    card.addEventListener('mouseleave', () => {
      // Remove o brilho
      card.style.boxShadow = '';
    });
  });
}

// Event listener para fechar modal ao clicar fora
loadingModal.addEventListener('click', (e) => {
  if (e.target === loadingModal) {
    hideLoadingModal();
  }
});

// Event listener para tecla ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hideLoadingModal();
  }
});

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  renderApps();

  // Adiciona efeitos após renderizar
  setTimeout(() => {
    addHoverEffects();
  }, 1000);
});

// Adiciona efeito de parallax sutil no header
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const header = document.querySelector('.header');

  if (header) {
    header.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
});
