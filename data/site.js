// Datos de contacto e información general del centro.
// Fuente única: cambia aquí y se actualiza en todo el sitio
// (header, hero, tarjetas de contacto, botones y footer).

const address =
  'Libramiento Poniente Norte Núm. 13, Col. 5 de Mayo, Ocozocoautla de Espinosa, Chiapas, C.P. 29140';

export const site = {
  name: 'Unidos Para Siempre',
  yearsOfService: 26,

  phone: '968 688 15 94',
  phoneHref: 'tel:9686881594',

  whatsapp: '968 119 80 32',
  whatsappHref: 'https://wa.me/529681198032',

  address,
  // Pin exacto de la ficha de Google Maps del centro (/g/11bxfq5_nl).
  coords: { lat: 16.7595066, lng: -93.3831759 },
  mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=16.7595066,-93.3831759',
  mapsEmbed: 'https://www.google.com/maps?q=16.7595066,-93.3831759&z=17&hl=es&output=embed',

  hours: '24 horas · 7 días',

  facebook: 'https://www.facebook.com/RehabilitaciondeadiccionesUPS',

  // Terapia en línea: Traxenda, comunidad terapéutica en línea del mismo equipo.
  traxenda: {
    url: 'https://www.traxenda.com',
    freeTalksUrl: 'https://www.traxenda.com/free',
  },
};
