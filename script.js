// Menu mobile toggle
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

if (menuBtn && nav) {
  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    nav.classList.toggle('show');
  });
  
  // Fecha o menu ao clicar em um link
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('show'));
  });
}

// Preencher ano no footer
const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Formulário de contato com validação e feedback
const form = document.getElementById('contactForm');
const statusDiv = document.getElementById('formStatus');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = form.querySelector('input[name="name"]').value.trim();
    const email = form.querySelector('input[name="email"]').value.trim();
    const message = form.querySelector('textarea[name="message"]').value.trim();
    
    // Validação dos campos
    if (!name || !email || !message) {
      statusDiv.textContent = '⚠️ Por favor, preencha todos os campos.';
      statusDiv.style.color = '#dc2626';
      setTimeout(() => {
        if (statusDiv) statusDiv.style.color = '#16a34a';
      }, 2000);
      return;
    }
    
    // Validação básica de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      statusDiv.textContent = '⚠️ Por favor, insira um e-mail válido.';
      statusDiv.style.color = '#dc2626';
      setTimeout(() => {
        if (statusDiv) statusDiv.style.color = '#16a34a';
      }, 2000);
      return;
    }
    
    // Simulação de envio
    statusDiv.textContent = '📨 Enviando mensagem...';
    statusDiv.style.color = '#2563eb';
    
    setTimeout(() => {
      statusDiv.textContent = '✅ Mensagem enviada! Obrigado, em breve retorno.';
      statusDiv.style.color = '#16a34a';
      form.reset();
      
      // Limpa a mensagem após 4 segundos
      setTimeout(() => {
        if (statusDiv) statusDiv.textContent = '';
      }, 4000);
    }, 900);
    
    // Para integração real com backend, descomente o código abaixo:
    /*
    fetch('https://formspree.io/f/seu-id', {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    })
    .then(response => {
      if (response.ok) {
        statusDiv.textContent = '✅ Mensagem enviada com sucesso!';
        statusDiv.style.color = '#16a34a';
        form.reset();
        setTimeout(() => {
          if (statusDiv) statusDiv.textContent = '';
        }, 4000);
      } else {
        throw new Error('Erro no envio');
      }
    })
    .catch(error => {
      statusDiv.textContent = '❌ Erro ao enviar mensagem. Tente novamente.';
      statusDiv.style.color = '#dc2626';
      setTimeout(() => {
        if (statusDiv) statusDiv.textContent = '';
      }, 4000);
    });
    */
  });
}

// Suavizar rolagem para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const hash = this.getAttribute('href');
    if (hash === "#" || hash === "") return;
    
    const target = document.querySelector(hash);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Atualiza URL sem recarregar a página
      history.pushState(null, null, hash);
    }
  });
});

// Garantir que o logo e links principais tenham rolagem suave
const logoLink = document.querySelector('.logo');
if (logoLink && logoLink.getAttribute('href') === '#home') {
  logoLink.addEventListener('click', (e) => {
    e.preventDefault();
    const heroSection = document.getElementById('home');
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// Adicionar classe active ao menu conforme rolagem (opcional)
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav a');

function updateActiveLink() {
  const scrollPosition = window.scrollY + 100;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionBottom = sectionTop + section.offsetHeight;
    const sectionId = section.getAttribute('id');
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

// Adicionar estilo para link ativo no CSS
const style = document.createElement('style');
style.textContent = `
  .nav a.active {
    color: #2563eb;
    font-weight: 600;
  }
`;
document.head.appendChild(style);

// Evento de scroll para atualizar link ativo
window.addEventListener('scroll', updateActiveLink);
updateActiveLink(); // Chamada inicial