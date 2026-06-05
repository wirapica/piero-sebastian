/* ==========================================
   LÓGICA PRINCIPAL - INVITACIÓN DIGITAL
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. APLICACIÓN DE CONFIGURACIONES Y TEMA
  initApp();

  // 2. CONTROL DEL AUDIO Y BIENVENIDA
  initWelcomeAndAudio();

  // 3. CUENTA REGRESIVA
  initCountdown();

  // 4. GALERÍA Y LIGHTBOX
  initGallery();

  // 5. EFECTOS AMBIENTALES DE CELEBRACIÓN (CANVAS PARTICLES)
  initCelebrationEffect();
});

/**
 * Carga e inyecta la configuración del archivo config.js
 */
function initApp() {
  if (typeof CONFIG === 'undefined') {
    console.error('No se encontró el objeto CONFIG en config.js');
    return;
  }

  // Aplicar clase de tema al body
  const themeClass = `theme-${CONFIG.theme || 'default'}`;
  document.body.classList.add(themeClass);

  // Inyectar datos generales en el HTML
  document.querySelectorAll('.kid-name-placeholder').forEach(el => {
    el.textContent = CONFIG.kidName;
  });

  const ageNumberEl = document.getElementById('age-number');
  if (ageNumberEl) ageNumberEl.textContent = CONFIG.kidAge;

  // Detalles del evento
  const datePlaceholder = document.getElementById('event-date-text');
  if (datePlaceholder) datePlaceholder.textContent = CONFIG.dateLabel;

  const timePlaceholder = document.getElementById('event-time-text');
  if (timePlaceholder) timePlaceholder.textContent = CONFIG.timeLabel;

  const locNamePlaceholder = document.getElementById('event-location-name');
  if (locNamePlaceholder) locNamePlaceholder.textContent = CONFIG.locationName;

  const locAddressPlaceholder = document.getElementById('event-location-address');
  if (locAddressPlaceholder) locAddressPlaceholder.textContent = CONFIG.locationAddress;

  // Inyectar Iframe de Google Maps
  const mapContainer = document.getElementById('google-map-iframe');
  if (mapContainer && CONFIG.googleMapsIframe) {
    mapContainer.src = CONFIG.googleMapsIframe;
  }

  // Enlace del Botón de Google Maps
  const mapButton = document.getElementById('google-map-btn');
  if (mapButton && CONFIG.googleMapsLink) {
    mapButton.href = CONFIG.googleMapsLink;
  }

  // Generar enlace dinámico de WhatsApp para Confirmación
  const whatsappBtn = document.getElementById('confirm-whatsapp-btn');
  if (whatsappBtn) {
    const phone = CONFIG.whatsappNumber.replace(/\D/g, ''); // Limpiar caracteres no numéricos
    const encodedText = encodeURIComponent(CONFIG.whatsappMessage);
    whatsappBtn.href = `https://wa.me/${phone}?text=${encodedText}`;
  }

  // Tarjeta de Google Forms
  const googleFormsCard = document.getElementById('google-forms-section');
  const googleFormsBtn = document.getElementById('google-forms-btn');
  if (googleFormsCard) {
    if (CONFIG.googleFormsLink && CONFIG.googleFormsLink.trim() !== "") {
      if (googleFormsBtn) googleFormsBtn.href = CONFIG.googleFormsLink;
    } else {
      googleFormsCard.style.display = 'none'; // Ocultar si no se proporciona enlace
    }
  }

  // Inyectar Recomendaciones
  const recommendationsContainer = document.getElementById('recommendations-container');
  if (recommendationsContainer && CONFIG.recommendations && CONFIG.recommendations.length > 0) {
    recommendationsContainer.innerHTML = ''; // Limpiar placeholders estáticos
    CONFIG.recommendations.forEach(rec => {
      const card = document.createElement('div');
      card.className = 'recom-card';
      card.innerHTML = `
        <div class="recom-icon">
          <i class="${rec.icon}"></i>
        </div>
        <div class="recom-info">
          <h4 class="recom-info-title">${rec.title}</h4>
          <p class="recom-info-desc">${rec.desc}</p>
        </div>
      `;
      recommendationsContainer.appendChild(card);
    });
  }

  // Cargar Audio
  const audioSource = document.getElementById('bg-music-source');
  const audioElement = document.getElementById('bg-music');
  if (audioSource && audioElement && CONFIG.musicPath) {
    audioSource.src = CONFIG.musicPath;
    audioElement.load();
  }
}

/**
 * Controla la pantalla de bienvenida, el desvanecimiento y la inicialización del audio.
 */
let audioContextStarted = false;
function initWelcomeAndAudio() {
  const welcomeOverlay = document.getElementById('welcome-overlay');
  const enterBtn = document.getElementById('enter-invitation-btn');
  const musicWidget = document.getElementById('music-player-widget');
  const musicToggle = document.getElementById('music-toggle-btn');
  const audioElement = document.getElementById('bg-music');
  const musicIcon = document.getElementById('music-icon');

  if (!welcomeOverlay || !enterBtn || !audioElement) return;

  // Función para reproducir el audio
  const startAudio = () => {
    audioElement.play()
      .then(() => {
        musicWidget.classList.add('playing');
        if (musicIcon) {
          musicIcon.className = 'fas fa-pause';
        }
      })
      .catch(err => {
        console.log("Error al reproducir audio automáticamente:", err);
      });
  };

  // Botón de Entrar
  enterBtn.addEventListener('click', () => {
    // Ocultar pantalla de bienvenida con transición
    welcomeOverlay.classList.add('fade-out');
    
    // Iniciar audio
    if (CONFIG.musicAutoplay) {
      startAudio();
    }

    // Activar los efectos de partículas
    isCelebrationActive = true;
  });

  // Botón flotante Play/Pause
  if (musicToggle) {
    musicToggle.addEventListener('click', () => {
      if (audioElement.paused) {
        audioElement.play()
          .then(() => {
            musicWidget.classList.add('playing');
            musicIcon.className = 'fas fa-pause';
          });
      } else {
        audioElement.pause();
        musicWidget.classList.remove('playing');
        musicIcon.className = 'fas fa-play';
      }
    });
  }
}

/**
 * Lógica del Temporizador de Cuenta Regresiva
 */
function initCountdown() {
  if (typeof CONFIG === 'undefined') return;

  const daysVal = document.getElementById('days-val');
  const hoursVal = document.getElementById('hours-val');
  const minutesVal = document.getElementById('minutes-val');
  const secondsVal = document.getElementById('seconds-val');

  if (!daysVal || !hoursVal || !minutesVal || !secondsVal) return;

  const targetDate = new Date(CONFIG.eventDate).getTime();

  const updateTimer = () => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      // Evento ya ocurrió o está ocurriendo
      daysVal.textContent = '00';
      hoursVal.textContent = '00';
      minutesVal.textContent = '00';
      secondsVal.textContent = '00';
      
      const countdownTitle = document.getElementById('countdown-title');
      if (countdownTitle) countdownTitle.textContent = "¡Llegó el gran día!";
      
      clearInterval(timerInterval);
      return;
    }

    // Cálculos de tiempo
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    // Formatear a dos dígitos
    daysVal.textContent = String(days).padStart(2, '0');
    hoursVal.textContent = String(hours).padStart(2, '0');
    minutesVal.textContent = String(minutes).padStart(2, '0');
    secondsVal.textContent = String(seconds).padStart(2, '0');
  };

  // Ejecutar inicialmente y luego cada segundo
  updateTimer();
  const timerInterval = setInterval(updateTimer, 1000);
}

/**
 * Lógica del Carrusel o Grid de Galería y Lightbox
 */
function initGallery() {
  const galleryGrid = document.getElementById('gallery-grid');
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-image');
  const lightboxClose = document.getElementById('lightbox-close');

  if (!galleryGrid || !lightbox || !lightboxImg || !lightboxClose) return;

  // Cargar imágenes desde la configuración
  const images = CONFIG.galleryImages || [];
  
  // Filtrar si tienen formato correcto o si están vacías
  const validImages = images.filter(img => img && img.trim() !== "");

  if (validImages.length === 0) {
    // Si no hay fotos, mostrar tarjetas ilustrativas del tema
    galleryGrid.innerHTML = '';
    
    // Generar 3 tarjetas con detalles temáticos
    const placeholderTitles = {
      default: ["¡Habrá Diversión!", "¡Deliciosa Torta!", "¡Juegos Increíbles!"],
      mario: ["¡Super Juegos!", "¡Monedas Doradas!", "¡Mundo Champiñón!"],
      sonic: ["¡Velocidad Sonic!", "¡Anillos de Oro!", "¡Esferas del Caos!"],
      minecraft: ["¡Bloques Locos!", "¡Fiesta de Creepers!", "¡Mundo de Aventura!"],
      roblox: ["¡Obby Cumpleañero!", "¡Robux Party!", "¡Construye Diversión!"],
      spiderman: ["¡Fiesta Araña!", "¡Redes de Diversión!", "¡Super Poderes!"],
      hotwheels: ["¡Pista Acrobática!", "¡Velocidad Extrema!", "¡Super Motores!"],
      dinosaurs: ["¡Era Jurásica!", "¡Aventura T-Rex!", "¡Huevo Sorpresa!"]
    };

    const icons = {
      default: "fas fa-birthday-cake",
      mario: "fas fa-gamepad",
      sonic: "fas fa-bolt",
      minecraft: "fas fa-cubes",
      roblox: "fas fa-shapes",
      spiderman: "fas fa-spider",
      hotwheels: "fas fa-car",
      dinosaurs: "fas fa-dragon"
    };

    const activeTheme = CONFIG.theme || 'default';
    const titles = placeholderTitles[activeTheme] || placeholderTitles['default'];
    const iconClass = icons[activeTheme] || icons['default'];

    for (let i = 0; i < 3; i++) {
      const card = document.createElement('div');
      card.className = 'theme-placeholder-card';
      card.innerHTML = `
        <div>
          <i class="${iconClass}"></i>
          <h5>${titles[i]}</h5>
          <p class="small mb-0">¡Ven y descúbrelo!</p>
        </div>
      `;
      galleryGrid.appendChild(card);
    }
  } else {
    // Si hay imágenes, renderizarlas
    galleryGrid.innerHTML = '';
    validImages.forEach(imgSrc => {
      const item = document.createElement('div');
      item.className = 'gallery-item';
      item.innerHTML = `
        <img src="${imgSrc}" class="gallery-image" alt="Piero Sebastián Foto" onerror="handleImageError(this)">
        <div class="gallery-overlay">
          <i class="fas fa-search-plus"></i>
        </div>
      `;

      // Evento para abrir lightbox
      item.addEventListener('click', () => {
        lightboxImg.src = imgSrc;
        lightbox.classList.add('active');
      });

      galleryGrid.appendChild(item);
    });
  }

  // Cerrar Lightbox
  lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('active');
  });

  // Cerrar haciendo clic fuera de la foto
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('active');
    }
  });
}

/**
 * Maneja errores de carga de imágenes en la galería
 * reemplazando la foto fallida por una tarjeta ilustrativa
 */
function handleImageError(image) {
  const parent = image.parentElement;
  if (!parent) return;
  
  parent.className = 'theme-placeholder-card';
  parent.style.cursor = 'default';
  
  const activeTheme = CONFIG.theme || 'default';
  const icons = {
    default: "fas fa-birthday-cake",
    mario: "fas fa-gamepad",
    sonic: "fas fa-bolt",
    minecraft: "fas fa-cubes",
    roblox: "fas fa-shapes",
    spiderman: "fas fa-spider",
    hotwheels: "fas fa-car",
    dinosaurs: "fas fa-dragon"
  };
  const iconClass = icons[activeTheme] || icons['default'];

  parent.innerHTML = `
    <div>
      <i class="${iconClass}"></i>
      <h5>¡Fiesta Mágica!</h5>
      <p class="small mb-0">Foto en preparación</p>
    </div>
  `;
}

/**
 * Sistema de Partículas Festivas (Canvas 2D) adaptado a cada Tema.
 * Funciona de manera autónoma y optimizada para móviles.
 */
let isCelebrationActive = false;
function initCelebrationEffect() {
  const canvas = document.getElementById('celebration-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Ajustar tamaño del canvas
  const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const particles = [];
  const theme = CONFIG.theme || 'default';

  // Configuración de colores según el tema
  const themeColors = {
    default: ['#FFC107', '#E91E63', '#00BCD4', '#8BC34A', '#9C27B0', '#FF5722'],
    mario: ['#E52521', '#FCD116', '#0078F0', '#43B047', '#FFFFFF'],
    sonic: ['#005EA6', '#FFCC00', '#FF1744', '#00E676', '#FFFFFF'],
    minecraft: ['#5B8731', '#8B5A2B', '#4A90E2', '#3C3C3C', '#228B22'],
    roblox: ['#D41E22', '#111111', '#555555', '#FFFFFF', '#FF3D00'],
    spiderman: ['#E21223', '#113685', '#FFFFFF', '#000000'],
    hotwheels: ['#FF6F00', '#0D47A1', '#FFEB3B', '#FF3D00', '#3E2723'],
    dinosaurs: ['#2E7D32', '#A0522D', '#81C784', '#FCD116', '#4CAF50']
  };

  const colors = themeColors[theme] || themeColors['default'];

  // Clase de Partícula
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      // Las partículas de bienvenida caen de arriba, 
      // si iniciamos a la mitad, algunas aparecen ya en pantalla
      this.y = Math.random() * -canvas.height;
      this.size = Math.random() * 8 + 4;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      
      // Velocidades y rotación
      this.speedY = Math.random() * 2 + 1.5;
      this.speedX = Math.random() * 2 - 1;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = Math.random() * 2 - 1;
      
      // Forma de la partícula según el tema
      this.shape = 'circle'; // Por defecto
      if (theme === 'minecraft' || theme === 'roblox') {
        this.shape = 'square';
      } else if (theme === 'mario') {
        this.shape = Math.random() > 0.5 ? 'coin' : 'star';
      } else if (theme === 'sonic') {
        this.shape = Math.random() > 0.5 ? 'ring' : 'star';
      } else if (theme === 'dinosaurs') {
        this.shape = Math.random() > 0.4 ? 'leaf' : 'circle';
      } else {
        this.shape = Math.random() > 0.6 ? 'balloon' : 'circle';
      }
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX;
      this.rotation += this.rotationSpeed;

      // Si sale por abajo, reiniciar arriba
      if (this.y > canvas.height) {
        this.y = -20;
        this.x = Math.random() * canvas.width;
        this.speedY = Math.random() * 2 + 1.5;
      }

      // Rebotar en los bordes laterales
      if (this.x > canvas.width || this.x < 0) {
        this.speedX = -this.speedX;
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.fillStyle = this.color;
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 2;

      switch (this.shape) {
        case 'square':
          // Minecraft / Roblox: Cubos
          ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
          ctx.strokeStyle = 'rgba(0,0,0,0.3)';
          ctx.strokeRect(-this.size / 2, -this.size / 2, this.size, this.size);
          break;

        case 'coin':
          // Mario: Monedas de oro
          ctx.fillStyle = '#FCD116';
          ctx.beginPath();
          ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#000';
          ctx.stroke();
          // Brillo interior
          ctx.fillStyle = '#FFF';
          ctx.fillRect(-1, -this.size / 4, 2, this.size / 2);
          break;

        case 'ring':
          // Sonic: Anillos de oro
          ctx.beginPath();
          ctx.arc(0, 0, this.size / 1.5, 0, Math.PI * 2);
          ctx.strokeStyle = '#FFCC00';
          ctx.lineWidth = 3;
          ctx.stroke();
          break;

        case 'star':
          // Estrellas
          ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            ctx.lineTo(
              Math.cos(((18 + i * 72) * Math.PI) / 180) * this.size,
              Math.sin(((18 + i * 72) * Math.PI) / 180) * this.size
            );
            ctx.lineTo(
              Math.cos(((54 + i * 72) * Math.PI) / 180) * (this.size / 2),
              Math.sin(((54 + i * 72) * Math.PI) / 180) * (this.size / 2)
            );
          }
          ctx.closePath();
          ctx.fill();
          break;

        case 'leaf':
          // Hojas para dinosaurios
          ctx.beginPath();
          ctx.ellipse(0, 0, this.size, this.size / 2, 0, 0, 2 * Math.PI);
          ctx.fill();
          // Línea central de la hoja
          ctx.beginPath();
          ctx.moveTo(-this.size, 0);
          ctx.lineTo(this.size, 0);
          ctx.strokeStyle = 'rgba(0,0,0,0.2)';
          ctx.stroke();
          break;

        case 'balloon':
          // Globos festivos flotantes
          ctx.beginPath();
          ctx.arc(0, -this.size / 2, this.size, 0, Math.PI * 2);
          ctx.fill();
          // Nudo del globo
          ctx.beginPath();
          ctx.moveTo(0, this.size / 2);
          ctx.lineTo(-2, this.size / 2 + 3);
          ctx.lineTo(2, this.size / 2 + 3);
          ctx.closePath();
          ctx.fill();
          // Cuerda del globo
          ctx.beginPath();
          ctx.moveTo(0, this.size / 2 + 3);
          ctx.quadraticCurveTo(5, this.size + 5, -3, this.size * 2);
          ctx.strokeStyle = 'rgba(255,255,255,0.4)';
          ctx.lineWidth = 1;
          ctx.stroke();
          break;

        default:
          // Confeti redondo estándar
          ctx.beginPath();
          ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
          ctx.fill();
          break;
      }

      ctx.restore();
    }
  }

  // Inicializar conjunto de partículas
  const particleCount = Math.min(65, Math.floor(window.innerWidth / 8)); // Adaptativo para rendimiento móvil
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  // Bucle de animación
  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (isCelebrationActive) {
      particles.forEach(p => {
        p.update();
        p.draw();
      });
    }

    requestAnimationFrame(animate);
  };

  animate();
}
