# Invitación Digital Interactiva Premium - Piero Sebastián 🎉

¡Bienvenido! Esta es una invitación digital premium, interactiva y totalmente responsive diseñada para el cumpleaños de **Piero Sebastián**. El proyecto está optimizado para su publicación directa en **GitHub Pages** y funciona únicamente con tecnologías del lado del cliente (HTML5, CSS3, JavaScript y Bootstrap 5).

---

## 🚀 Características
* **Diseño Premium**: Interfaz moderna con efectos de desenfoque de fondo (*glassmorphism*), gradientes llamativos y tipografías premium.
* **100% Responsive**: Completamente optimizado para teléfonos móviles, tablets y computadoras de escritorio.
* **Sistema de Temas Dinámicos**: Permite alternar fácilmente la temática de la fiesta desde un archivo de configuración. Soporta temas de:
  - Mario Bros 🍄
  - Sonic the Hedgehog ⚡
  - Minecraft 🟩
  - Roblox 🟥
  - Spider-Man 🕷️
  - Hot Wheels 🏎️
  - Dinosaurios 🦖
  - Tema Premium/Default 🎈
* **Efectos Festivos Integrados**: Canvas interactivo que dibuja confeti, monedas de oro, anillos, cubos pixelados, hojas u globos flotantes según el personaje elegido.
* **Reproductor de Música Personalizado**: Widget flotante interactivo (Play/Pause) que se activa automáticamente al abrir la invitación (respetando las políticas de los navegadores).
* **Cuenta Regresiva**: Contador en tiempo real (Días, Horas, Minutos, Segundos).
* **Galería con Lightbox**: Grid de fotos que se abren en pantalla completa al hacer clic (con fallbacks visuales elegantes si no hay fotos cargadas).
* **Mapa Integrado**: Mapa interactivo de Google Maps más botón directo de navegación.
* **Confirmación por WhatsApp**: Botón de llamada a la acción (CTA) que abre WhatsApp con un mensaje pre-configurado indicando nombre y número de asistentes.
* **RSVP con Google Forms**: Integración sencilla para un formulario de confirmación detallado.

---

## 📂 Estructura del Proyecto
```
piero-sebastian/
├── index.html          # Estructura HTML de la invitación
├── config.js           # Archivo de configuración principal (¡Edita aquí!)
├── README.md           # Documentación
└── assets/
    ├── css/
    │   ├── style.css   # Estilos base y animaciones
    │   └── themes.css  # Definición de variables visuales de cada personaje
    ├── js/
    │   └── main.js     # Lógica interactiva (música, cuenta regresiva, partículas)
    ├── img/
    │   ├── avatar.png  # Foto destacada del cumpleañero
    │   ├── gallery-1.png, gallery-2.png... # Fotos de la galería
    │   └── favicon.png # Icono del sitio
    └── audio/
        └── background-music.wav # Música de fondo por defecto
```

---

## ⚙️ ¿Cómo Personalizar la Invitación?

Toda la personalización se realiza editando el archivo `config.js` en la raíz del proyecto. No es necesario modificar el código HTML ni CSS.

### Opciones de Configuración en `config.js`:

```javascript
const CONFIG = {
  // Temática seleccionada: 'default', 'minecraft', 'sonic', 'mario', 'roblox', 'spiderman', 'hotwheels', 'dinosaurs'
  theme: 'mario', 

  kidName: "Piero Sebastián",
  kidAge: 6,

  // Fecha del evento en formato ISO para la cuenta regresiva
  eventDate: "2026-07-15T16:00:00", 

  dateLabel: "Sábado, 14 de Julio de 2026",
  timeLabel: "4:00 PM ",

  locationName: "Salón de Eventos Magic World",
  locationAddress: "mz e lote 17 - Chiclayo",
  
  // Iframe de inserción y enlace de Google Maps
  googleMapsIframe: "https://www.google.com/maps/embed?pb=...",
  googleMapsLink: "https://maps.app.goo.gl/tUvV5w3C3uP2YJ1e8",

  // Confirmación de WhatsApp
  whatsappNumber: "51999999999", // Número con código de país, sin '+' ni espacios
  whatsappMessage: "Hola. Confirmo mi asistencia...",

  // Enlace a Google Forms (Si se deja vacío, esta sección se oculta automáticamente)
  googleFormsLink: "https://docs.google.com/forms/d/...",

  // Tarjetas de sugerencias/recomendaciones
  recommendations: [
    { icon: "fas fa-tshirt", title: "Vestimenta", desc: "Sport elegante..." },
    ...
  ],

  // Música de fondo (.wav, .mp3)
  musicPath: "assets/audio/background-music.wav",

  // Galería de fotos (Puedes agregar o quitar rutas del arreglo)
  galleryImages: [
    "assets/img/gallery-1.png",
    "assets/img/gallery-2.png",
    ...
  ]
};
```

---

## 🌐 Despliegue en GitHub Pages

Para publicar esta invitación de forma gratuita en internet:

1. Sube todos los archivos de esta carpeta a tu repositorio en GitHub:
   `https://github.com/wirapica/piero-sebastian`
2. En GitHub, ve a la pestaña **Settings** (Configuración) de tu repositorio.
3. En el menú lateral izquierdo, haz clic en **Pages**.
4. En la sección **Build and deployment**, selecciona la rama `main` (o `master`) y la carpeta `/ (root)`.
5. Haz clic en **Save** (Guardar).
6. ¡Listo! En unos minutos, tu invitación estará disponible en la URL proporcionada (ej. `https://wirapica.github.io/piero-sebastian/`).

---

## 🛠️ Desarrollo Local

Si deseas probar la invitación localmente antes de subirla a GitHub:
1. Abre directamente el archivo `index.html` en cualquier navegador web (Chrome, Edge, Firefox, Safari).
2. Recuerda que debido a restricciones de seguridad del navegador para reproducción automática de audio, la música comenzará a sonar una vez hagas clic en el botón **"Abrir Invitación"** en la pantalla de bienvenida.
