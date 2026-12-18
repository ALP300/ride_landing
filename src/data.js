export const PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.lacasainformatica.ridedelivery';
export const APP_STORE_URL = 'https://apps.apple.com/us/app/ride-delivery/id6819781793';

export const services = [
  {
    id: 'economy',
    tab: 'Economy',
    title: 'Ride Economy',
    text: 'El viaje de todos los días: cómodo, directo y al mejor precio para moverte por la ciudad.',
    points: ['Ideal para ir al trabajo o la universidad', 'Hasta 4 pasajeros', 'Precio claro antes de pedir'],
    img: '/img/photos/car-economy.jpg',
    chips: ['Mejor precio', 'Directo'],
  },
  {
    id: 'comfort',
    tab: 'Comfort',
    title: 'Ride Comfort',
    text: 'Autos más amplios y nuevos, para cuando quieres llegar con más espacio y tranquilidad.',
    points: ['Vehículos más espaciosos', 'Conductores muy bien calificados', 'Perfecto para ocasiones especiales'],
    img: '/img/photos/car-comfort.jpg',
    chips: ['Más espacio', 'Mejor calificados'],
  },
  {
    id: 'xl',
    tab: 'XL',
    title: 'Ride XL',
    text: 'Más asientos y más maletera para viajar en grupo, con familia o con equipaje.',
    points: ['Espacio para más pasajeros', 'Maletera grande', 'Ideal para aeropuerto y paseos'],
    img: '/img/photos/car-xl.jpg',
    chips: ['Más asientos', 'Maletera grande'],
  },
];

export const steps = [
  {
    n: '01',
    title: 'Indica a dónde vas',
    text: 'Elige tu punto de recojo y tu destino directamente en el mapa o escribiendo la dirección.',
    icon: 'pin',
  },
  {
    n: '02',
    title: 'Elige tu viaje',
    text: 'Compara los tipos de vehículo y mira el precio antes de confirmar. Sin sorpresas.',
    icon: 'car',
  },
  {
    n: '03',
    title: 'Sigue tu viaje en vivo',
    text: 'Mira a tu conductor llegar en el mapa, chatea o llámalo dentro de la app y paga a tu manera.',
    icon: 'route',
  },
];

export const safety = [
  {
    title: 'Botón de emergencia SOS',
    text: 'Pide ayuda y comparte tu situación con un toque durante el viaje.',
    icon: 'sos',
  },
  {
    title: 'Comparte tu viaje',
    text: 'Envía tu recorrido en tiempo real a quien tú quieras para que te acompañe.',
    icon: 'share',
  },
  {
    title: 'Llamadas y chat privados',
    text: 'Habla con tu conductor desde la app sin compartir tu número de teléfono.',
    icon: 'chat',
  },
  {
    title: 'Conductores verificados',
    text: 'Revisamos los documentos de cada conductor antes de que pueda aceptar viajes.',
    icon: 'shield',
  },
];

export const faqs = [
  {
    q: '¿Cómo descargo la app de Ride?',
    a: 'Busca “Ride Delivery” en Google Play si usas Android o en la App Store si usas iPhone, o toca los botones de descarga de esta página. También puedes escanear el código QR desde tu celular.',
  },
  {
    q: '¿Cómo pago mi viaje?',
    a: 'Dentro de la app eliges tu método de pago preferido antes de pedir el viaje. Puedes cambiarlo cuando quieras desde la sección de métodos de pago.',
  },
  {
    q: '¿Puedo pedir un viaje sin crear una cuenta?',
    a: 'Puedes explorar la app como invitado, pero para pedir un viaje necesitas registrarte con tu correo y tu teléfono. Toma solo un minuto.',
  },
  {
    q: '¿Qué hago si tengo una emergencia durante el viaje?',
    a: 'Usa el botón SOS dentro del viaje en curso. Desde ahí puedes pedir ayuda y compartir tu viaje con tus contactos.',
  },
  {
    q: '¿Cómo me convierto en conductor?',
    a: 'Descarga la app, regístrate y entra a “Ser conductor”. Allí subes tus documentos y los de tu vehículo para que los verifiquemos.',
  },
];
