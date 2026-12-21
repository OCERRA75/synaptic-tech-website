/* ==========================================================================
   SYNAPTIC TECH - INTERACTIVIDAD Y EFECTOS DE INTERFAZ (JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Efecto Scroll en la Cabecera (Header Scroll Glow)
  const header = document.getElementById('main-header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Simulador Financiero Interactivo del Combo POS Premium
  const slider = document.getElementById('finance-slider');
  const initialPercentText = document.getElementById('initial-percentage-text');
  const initialValueText = document.getElementById('display-initial-investment');
  const financedValueText = document.getElementById('display-financed-balance');
  
  const TOTAL_PRICE = 6850000; // $6.850.000 COP

  // Función para formatear números a formato de moneda COP
  function formatCOP(amount) {
    return '$' + amount.toLocaleString('de-DE') + ' COP';
  }

  function updateCalculator() {
    const percent = parseInt(slider.value);
    
    // Calcular valores
    const initialPayment = TOTAL_PRICE * (percent / 100);
    const financedBalance = TOTAL_PRICE - initialPayment;
    
    // Actualizar textos en la interfaz
    initialPercentText.textContent = `${percent}% Inicial`;
    initialValueText.textContent = formatCOP(initialPayment);
    financedValueText.textContent = formatCOP(financedBalance);
  }

  if (slider) {
    slider.addEventListener('input', updateCalculator);
    // Inicializar calculadora
    updateCalculator();
  }

  // 3. Revelado de Elementos al Hacer Scroll (Fade-In & Slide-Up)
  // Crear una clase dinámica para los elementos que queremos revelar
  const revealElements = [
    document.getElementById('card-virtualization'),
    document.getElementById('card-erp'),
    document.getElementById('card-security'),
    document.getElementById('card-analytics'),
    document.getElementById('pos-premium-offer-card'),
    document.getElementById('pos-description-paragraph'),
    document.getElementById('adv-trayectoria'),
    document.getElementById('adv-monitoreo'),
    document.getElementById('adv-flexibilidad'),
    document.getElementById('leader-professional-card'),
    document.getElementById('main-contact-form'),
    document.getElementById('email-contact-link'),
    document.getElementById('location-contact-info')
  ];

  // Aplicar estilos iniciales de ocultación de forma segura por JS 
  // para evitar fallos si el usuario no tiene JS activado
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  revealElements.forEach(el => {
    if (el && !reduceMotion) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    }
  });

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // Se activa cuando el 15% del elemento está en pantalla
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
        // Dejar de observar una vez que ha aparecido
        observer.unobserve(el);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    if (el) observer.observe(el);
  });

  // 4. Navegación con Scroll Suave Activa (Highlight Active Link)
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      // Determinar qué sección está actualmente en el viewport
      if (window.scrollY >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      // Comparar el hash del link con el ID de la sección actual
      if (link.getAttribute('href').substring(1) === current) {
        link.classList.add('active');
        link.style.color = 'var(--color-accent)';
      } else {
        link.style.color = ''; // Resetear al valor del CSS
      }
    });
  });

  // 5. Pestañas (cada grupo .ps-tabs-container es independiente; accesibles por teclado)
  document.querySelectorAll('.ps-tabs-container').forEach(group => {
    const btns = Array.from(group.querySelectorAll('.ps-tab-btn'));
    const panes = Array.from(group.querySelectorAll('.ps-tab-pane'));

    const activate = (btn, focus) => {
      btns.forEach(b => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.tabIndex = on ? 0 : -1;
      });
      panes.forEach(p => p.classList.toggle('active', p.id === btn.getAttribute('data-tab')));
      if (focus) btn.focus();
    };

    btns.forEach((btn, i) => {
      btn.addEventListener('click', () => activate(btn, false));
      btn.addEventListener('keydown', e => {
        let n = null;
        if (e.key === 'ArrowRight') n = (i + 1) % btns.length;
        else if (e.key === 'ArrowLeft') n = (i - 1 + btns.length) % btns.length;
        else if (e.key === 'Home') n = 0;
        else if (e.key === 'End') n = btns.length - 1;
        if (n !== null) { e.preventDefault(); activate(btns[n], true); }
      });
    });
  });

  // 5b. Menú móvil
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('navbar-menu');
  if (navToggle && navMenu) {
    const setNav = open => {
      navMenu.classList.toggle('open', open);
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };
    navToggle.addEventListener('click', () => setNav(!navMenu.classList.contains('open')));
    navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setNav(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setNav(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 768) setNav(false); });
  }

  // 6. Agregar la Suite PSKloud al Intersection Observer de Scroll
  const psSuiteHeader = document.getElementById('pskloud-suite-title');
  const psTabsContainer = document.querySelector('.ps-tabs-container');

  if (psSuiteHeader) {
    psSuiteHeader.style.opacity = '0';
    psSuiteHeader.style.transform = 'translateY(30px)';
    psSuiteHeader.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(psSuiteHeader);
  }
  
  if (psTabsContainer) {
    psTabsContainer.style.opacity = '0';
    psTabsContainer.style.transform = 'translateY(30px)';
    psTabsContainer.style.transition = 'opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s';
    observer.observe(psTabsContainer);
  }
});


// Antispam: bloquea envíos inmediatos (bots) o con el campo trampa lleno
(function () {
  const form = document.getElementById('main-contact-form');
  if (!form) return;
  const loadedAt = Date.now();
  form.addEventListener('submit', e => {
    const trap = form.querySelector('input[name="_gotcha"]');
    if ((trap && trap.value) || Date.now() - loadedAt < 3000) e.preventDefault();
  });
})();
