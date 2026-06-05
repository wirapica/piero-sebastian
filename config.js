/**
 * CONFIGURACIÓN DE LA INVITACIÓN DIGITAL
 * Modifica los campos de este archivo para personalizar la invitación.
 */
const CONFIG = {
  // Temática de la invitación
  // Opciones: 'default', 'minecraft', 'sonic', 'mario', 'roblox', 'spiderman', 'hotwheels', 'dinosaurs'
  theme: 'mario',

  // Datos del cumpleañero
  kidName: "Piero Sebastián",
  kidAge: 6,

  // Fecha y hora de la cuenta regresiva (Formato: YYYY-MM-DDTHH:mm:ss)
  // Ejemplo: "2026-07-15T16:00:00" (4:00 PM del 15 de Julio de 2026)
  eventDate: "2026-07-15T16:00:00",

  // Etiquetas de fecha y hora para mostrar a los invitados
  dateLabel: "Sábado, 14 de Julio de 2026",
  timeLabel: "4:00 PM ",

  // Datos del lugar
  locationName: "Salón de Eventos Magic World",
  locationAddress: "Mz e lote 17 - Chiclayo",

  // URL de inserción de Google Maps (Iframe)
  // Para obtenerlo: Ve a Google Maps -> Comparte la ubicación -> Pestaña "Insertar un mapa" -> Copia el valor del atributo src del iframe
  googleMapsIframe: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.836932408381!2d-77.0371583!3d-12.1223456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c7fe00000001%3A0x1234567890abcdef!2sMiraflores%2C%20Lima!5e0!3m2!1ses!2spe!4v1700000000000!5m2!1ses!2spe",

  // Enlace directo para abrir la ubicación en Google Maps
  googleMapsLink: "https://maps.app.goo.gl/tUvV5w3C3uP2YJ1e8",

  // Confirmación de Asistencia (WhatsApp)
  // El número de teléfono debe incluir el código de país sin símbolos "+" ni espacios. Ejemplo: 51999999999 (Perú)
  whatsappNumber: "51999999999",
  whatsappMessage: "Hola. Confirmo mi asistencia al cumpleaños de Piero Sebastián.\n\nMi nombre es:\nCantidad de asistentes:\n\nNos vemos en la celebración.",

  // Enlace opcional a Google Forms para RSVP adicional (si se deja vacío, se ocultará esta tarjeta)
  googleFormsLink: "https://docs.google.com/forms/d/e/1FAIpQLSfD5P3K46mC0Z0X3zP-Qp3w78A9sUe6H_z5L-YF_r6p7g1r8Q/viewform?usp=sf_link",

  // Recomendaciones para los invitados
  recommendations: [
    {
      icon: "fas fa-tshirt",
      title: "Vestimenta",
      desc: "Sport elegante o con algún detalle del personaje favorito."
    },
    {
      icon: "fas fa-gift",
      title: "Regalos",
      desc: "Lluvia de sobres o un detalle para alegrar mi día especial."
    },
    {
      icon: "fas fa-clock",
      title: "Puntualidad",
      desc: "Llega a tiempo para no perderte de ningún juego ni sorpresa."
    }
  ],

  // Música de fondo
  // Ruta relativa al archivo de audio. Puede ser .mp3, .ogg o .wav
  musicPath: "assets/audio/background-music.wav",

  // Galería de fotos del cumpleañero
  // Agrega las imágenes que desees en la carpeta `assets/img/` y colócalas en este arreglo
  // Si dejas el arreglo vacío o con archivos inexistentes, se mostrarán ilustraciones del tema elegido
  galleryImages: [
    "assets/img/gallery-1.png",
    "assets/img/gallery-2.png",
    "assets/img/gallery-3.png",
    "assets/img/gallery-4.png"
  ]
};
