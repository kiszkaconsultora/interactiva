// Site-wide constants. All values come from docs/ (see odd/tasks/astro-site.md, D3/D4).
export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

// Prioridad comercial: 1) Coworking (lo que más se consulta), 2) Stream, 3) Hub de innovación
// (agrupa las unidades en desarrollo para no confundir a quien viene por un espacio).
export const navLinks: NavLink[] = [
  { label: 'Coworking', href: '/coworking' },
  { label: 'Stream', href: '/stream' },
  {
    label: 'Hub de innovación',
    href: '/hub',
    children: [
      { label: 'Gimnasio de Innovación', href: '/gimnasio' },
      { label: 'Kiszka Consultora', href: '/kiszka' },
      { label: 'Sesiones de Proyecto', href: '/sesiones-de-proyecto' },
      { label: 'Productora', href: '/productora' },
      { label: 'Radar', href: '/radar' },
    ],
  },
  { label: 'Contacto', href: '/contacto' },
];

export const contact = {
  address: 'Av. Edison 636, Resistencia, Chaco',
  hours: 'Lun a Vie · 9:00 a 18:00 hs',
  phone: '3624261185',
  phoneDisplay: '3624-261185',
  phoneHref: 'tel:+543624261185',
  whatsappHref: 'https://wa.me/543624261185',
  mainEmail: 'interactivacoworking@gmail.com',
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Av.+Edison+636,+Resistencia,+Chaco',
} as const;

/** Link de WhatsApp con un mensaje precargado. */
export const whatsappLink = (text: string) => `${contact.whatsappHref}?text=${encodeURIComponent(text)}`;

export const coworkingWhatsapp = (room?: string) =>
  whatsappLink(
    room
      ? `Hola! Quiero consultar disponibilidad de ${room}. Fecha: ___ Horario: ___ Cantidad de personas: ___`
      : 'Hola! Quiero consultar disponibilidad del coworking. Fecha: ___ Horario: ___ Cantidad de personas: ___',
  );

export interface UnitEmail {
  label: string;
  email: string;
}

// One entry per email address, labeled by unit/program (D4).
export const emails: UnitEmail[] = [
  { label: 'Interactiva Coworking', email: 'interactivacoworking@gmail.com' },
  { label: 'GII 5.0, magIA y Productora', email: 'interactiva5.0@gmail.com' },
  { label: 'Kiszka Consultora I+D+i+V', email: 'kiskza.consultora@gmail.com' },
  { label: 'Sesiones de Proyecto', email: 'sesionesdeproyecto@gmail.com' },
  { label: 'Desafío Emprendedor e Interactiva Diario', email: 'desafioemprendedor.ok@gmail.com' },
  { label: 'Error 404', email: 'error404stream.ok@gmail.com' },
];

export const nasa = (id: string) => `https://images-assets.nasa.gov/image/${id}/${id}~medium.jpg`;
export const nasaImages = {
  earth: nasa('as17-148-22727'),
  astronaut: nasa('s84-27017'),
  astronautLunar: nasa('as11-40-5903'),
};
