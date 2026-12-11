// Static section content: the contract for what each TuPanel paragraph
// provides, and the fallback while TuPanel is offline or a section is not
// there yet. Components only know these types.
//
// Rule from the brief: never invent prices, warranties, numbers or reviews.
// Unconfirmed facts are `null` (rendered as a visible TODO marker) or flagged
// with `draft: true`.
import type { IconName } from '@/components/ui/icons';

export type Img = { src: string; alt: string };

export type HeroContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryLabel: string;
  secondaryLabel: string;
  /** Best real photo of a finished job. Several rotate. Empty = graphic only. */
  images: Img[];
};

export type Service = {
  id: string;
  title: string;
  icon: IconName;
  summary: string;
  benefits: string[];
  /** Prefilled WhatsApp text for this service. */
  whatsappMessage: string;
  /** Unconfirmed content (shown with a TODO marker). */
  todo?: string;
};

export type Benefit = { title: string; icon: IconName; todo?: string };

export type Work = {
  title: string;
  service: string;
  image: Img;
  /** With a "before" photo the tile becomes a before/after slider. */
  before?: Img;
};

export type Step = { title: string; text?: string };

export type Faq = { question: string; answer: string; draft?: boolean };

export type Section<T> = { heading: string; intro?: string; items: T[] };

export const hero: HeroContent = {
  eyebrow: 'Polarizado · Envelopamiento',
  title: 'Tu auto, protegido y con estilo',
  subtitle: 'Polarizado y envelopamiento automotivo en Encarnación. Precisión en cada corte.',
  primaryLabel: 'Pedir presupuesto por WhatsApp',
  secondaryLabel: 'Ver trabajos',
  images: [
    {
      src: '/trabajos/bmw-amarillo-calle.jpg',
      alt: 'BMW Serie 4 Cabrio con envelopamiento amarillo brillo, frente al local de Coyot Films en Encarnación',
    },
  ],
};

export const services: Section<Service> = {
  heading: 'Servicios',
  intro: 'Trabajamos con película y vinil para proteger tu auto y darle el estilo que buscás.',
  items: [
    {
      id: 'polarizado',
      title: 'Polarizado',
      icon: 'sun-dim',
      summary: 'Película para vidrios que mejora la privacidad y el confort dentro del auto.',
      benefits: ['Más privacidad', 'Menos calor en el habitáculo', 'Protección contra rayos UV'],
      whatsappMessage: 'Hola, quiero presupuesto de polarizado. Mi auto es: ',
      todo: 'Confirmar niveles de tonalidad disponibles',
    },
    {
      id: 'envelopamiento',
      title: 'Envelopamiento',
      icon: 'layers',
      summary: 'Vinil para cambiar el color de tu auto o personalizar partes.',
      benefits: [
        'Cambio de color completo',
        'Acabados brillo, mate o satinado',
        'Personalización parcial: techo, retrovisores, capó',
      ],
      whatsappMessage: 'Hola, quiero presupuesto de envelopamiento. Mi auto es: ',
    },
    // PPF: TODO only if the client confirms they offer it.
  ],
};

export const benefits: Section<Benefit> = {
  heading: 'Beneficios',
  items: [
    { title: 'Protección UV', icon: 'shield-check' },
    { title: 'Menos calor', icon: 'thermometer' },
    { title: 'Privacidad', icon: 'eye-off' },
    { title: 'Garantía', icon: 'badge-check' },
  ],
};

export const works: Section<Work> = {
  heading: 'Trabajos',
  intro: 'Algunos autos que pasaron por el taller.',
  // Photos cropped so the old logo (circular seal / "Film's" lettering) on the
  // shop wall never shows. TODO: confirm car models and services.
  items: [
    {
      title: 'BMW Serie 4 Cabrio',
      service: 'Antes del envelopamiento',
      image: { src: '/trabajos/bmw-antes.jpg', alt: 'BMW Serie 4 Cabrio negro en el taller, antes del envelopamiento' },
    },
    {
      title: 'BMW Serie 4 Cabrio',
      service: 'Envelopamiento en proceso',
      image: { src: '/trabajos/bmw-proceso.jpg', alt: 'Aplicación de vinil amarillo sobre un BMW Serie 4 Cabrio negro' },
    },
    {
      title: 'BMW Serie 4 Cabrio',
      service: 'Envelopamiento amarillo brillo',
      image: { src: '/trabajos/bmw-amarillo.jpg', alt: 'BMW Serie 4 Cabrio con envelopamiento amarillo brillo terminado' },
    },
    {
      title: 'Toyota Voxy',
      service: 'Polarizado',
      image: { src: '/trabajos/toyota-voxy.jpg', alt: 'Toyota Voxy blanca con vidrios polarizados en el taller' },
    },
    {
      title: 'BMW Serie 4 Cabrio',
      service: 'Envelopamiento terminado',
      image: {
        src: '/trabajos/bmw-amarillo-calle.jpg',
        alt: 'BMW Serie 4 Cabrio amarillo brillo estacionado en la calle después del envelopamiento',
      },
    },
    {
      title: 'Nissan Tiida',
      service: 'Polarizado',
      image: { src: '/trabajos/nissan-tiida.jpg', alt: 'Nissan Tiida azul con vidrios polarizados en el taller' },
    },
  ],
};

export const steps: Section<Step> = {
  heading: 'Cómo funciona',
  items: [
    { title: 'Enviás una foto de tu auto por WhatsApp' },
    { title: 'Te pasamos opciones y presupuesto' },
    { title: 'Agendás el día' },
    { title: 'Retirás tu auto listo' },
  ],
};

// TODO: every answer is a neutral draft; validate with the client.
export const faqs: Section<Faq> = {
  heading: 'Preguntas frecuentes',
  items: [
    {
      question: '¿Cuánto tiempo lleva el trabajo?',
      answer: 'Depende del servicio y del auto. Te confirmamos el tiempo estimado junto con el presupuesto.',
      draft: true,
    },
    {
      question: '¿El trabajo tiene garantía?',
      answer: 'Sí. Tenés 3 meses de garantía por defectos de fabricación.',
    },
    {
      question: '¿Qué cuidados tengo que tener después del polarizado?',
      answer:
        'Los primeros días conviene no bajar los vidrios ni lavarlos por dentro, para que la película termine de adherirse. Te pasamos las indicaciones al retirar el auto.',
      draft: true,
    },
    {
      question: '¿El polarizado está permitido en Paraguay?',
      answer:
        'Existen límites de tonalidad según la normativa vigente. Te orientamos para elegir una opción que cumpla con la ley.',
      draft: true,
    },
    {
      question: '¿El envelopamiento daña la pintura?',
      answer:
        'Aplicado y retirado correctamente sobre pintura original en buen estado, el vinil no debería dañarla. Revisamos el estado de la pintura antes de empezar.',
      draft: true,
    },
    {
      question: '¿Qué formas de pago aceptan?',
      answer: 'Consultanos por WhatsApp las formas de pago disponibles.',
      draft: true,
    },
  ],
};

export const finalCta = { heading: '¿Listo para renovar tu auto?', label: 'Escribinos por WhatsApp' };
