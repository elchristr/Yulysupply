export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
}

export interface PortfolioItem {
  id: string;
  imageUrl: string;
  category: string;
}

export interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  message: string;
}

export enum ServiceType {
  DTF = 'Impresión DTF',
  Embroidery = 'Bordado',
  Sublimation = 'Sublimación',
  ScreenPrinting = 'Serigrafía',
  Tailoring = 'Confección a Medida',
  GraphicDesign = 'Diseño Gráfico',
  Other = 'Otro'
}