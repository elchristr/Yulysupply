import { Service, Testimonial, PortfolioItem, ServiceType } from './types';

export const COMPANY_INFO = {
  name: 'Yuly Suplimax',
  phone: '+1 (829) 438-7195',
  phoneClean: '18294387195',
  address: 'Los Andinos No.11, Santo Domingo 11404, República Dominicana',
  email: 'info@yulysuplimax.com', // Placeholder
  logoUrl: 'https://i.postimg.cc/HxxWHBh6/Screenshot-2025-11-21-193505-removebg-preview.png',
  whatsappUrl: 'https://wa.me/18294387195',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.567725329388!2d-69.99577562499386!3d18.50329968258854!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8ea55f624798180d%3A0x77216756116636f0!2sLos%20Andinos%2011%2C%20Santo%20Domingo%2011404%2C%20Dominican%20Republic!5e0!3m2!1sen!2sus!4v1716400000000!5m2!1sen!2sus'
};

export const SERVICES: Service[] = [
  {
    id: 'dtf',
    title: 'Impresión DTF',
    description: 'Tecnología de vanguardia para estampados duraderos, vibrantes y de alta resolución en cualquier tipo de tela.',
    iconName: 'Printer'
  },
  {
    id: 'embroidery',
    title: 'Bordado Computarizado',
    description: 'Personalización elegante y resistente para uniformes, gorras y prendas exclusivas con acabado profesional.',
    iconName: 'Needle' // Conceptual mapping
  },
  {
    id: 'sublimation',
    title: 'Sublimación',
    description: 'Impresión total sobre poliéster con colores intensos que no se desgastan ni pierden brillo con el tiempo.',
    iconName: 'Shirt'
  },
  {
    id: 'screen-printing',
    title: 'Serigrafía',
    description: 'La técnica ideal para grandes volúmenes, garantizando calidad y economía en tus producciones textiles.',
    iconName: 'Layers'
  },
  {
    id: 'tailoring',
    title: 'Confección a Medida',
    description: 'Creamos patrones únicos y confeccionamos prendas desde cero adaptadas a tus necesidades específicas.',
    iconName: 'Scissors'
  },
  {
    id: 'design',
    title: 'Diseño Gráfico',
    description: 'Nuestro equipo creativo transforma tus ideas abstractas en diseños visuales listos para producción.',
    iconName: 'PenTool'
  }
];

export const WHY_CHOOSE_US = [
  { title: '+20 Años de Experiencia', desc: 'Dos décadas perfeccionando el arte textil en RD.' },
  { title: 'Equipo Cualificado', desc: 'Personal experto en cada técnica de impresión y confección.' },
  { title: 'Designers Internos', desc: 'No necesitas traer el arte, nosotros lo creamos contigo.' },
  { title: 'Alcance Internacional', desc: 'Atendemos clientes locales e internacionales con la misma calidad.' },
  { title: 'Capacidad de Producción', desc: 'Desde pedidos unitarios hasta grandes volúmenes corporativos.' },
  { title: 'Calidad y Precio', desc: 'La mejor relación costo-beneficio del mercado.' }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { id: '1', imageUrl: 'https://i.postimg.cc/15qyBgFp/Custom-Embroidery-Polo-Shirts-3XL.jpg', category: 'Uniformes' },
  { id: '2', imageUrl: 'https://i.postimg.cc/YC7jmNPT/Personalized-Embroidered-Polo-Shirt-Custom-Logo-Business-Apparel.jpg', category: 'Bordados' },
  { id: '3', imageUrl: 'https://i.postimg.cc/1X43sJfR/X.jpg', category: 'DTF' },
  { id: '4', imageUrl: 'https://i.postimg.cc/4xFkTspY/Manufacturing-Special-Uniform-Set-For-The-20th-Anniversary-Establishment-Development-Of-Tan-Phu-Di.jpg', category: 'Eventos' },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: '1', name: 'Carlos Rodriguez', role: 'Gerente de Marketing', text: 'Increíble calidad en los uniformes de nuestra empresa. El bordado es impecable y la entrega fue justo a tiempo.' },
  { id: '2', name: 'Ana Martinez', role: 'Diseñadora Independiente', text: 'La impresión DTF que realizan es la mejor de Santo Domingo. Los colores quedan exactamente como en mi diseño digital.' },
  { id: '3', name: 'Luis Pimentel', role: 'Organizador de Eventos', text: 'Yuly Suplimax nos salvó con un pedido urgente de camisetas sublimadas. Servicio rápido y profesional.' },
];

export const NAV_LINKS = [
  { name: 'Inicio', href: '#home' },
  { name: 'Servicios', href: '#services' },
  { name: 'Nosotros', href: '#about' },
  { name: 'Portafolio', href: '#portfolio' },
  { name: 'Contacto', href: '#contact' },
];

export const SERVICE_TYPES_OPTIONS = Object.values(ServiceType);