import { taskTypes, formatKr } from './kontakt';

export const heroSlides = [
  { src: '/images/terrasse-trappe.webp', type: 'Terrasse', title: 'Hævet terrasse med trappe', place: 'Hørsholm' },
  { src: '/images/facade-beklaedning.webp', type: 'Beklædning', title: 'Facade med træbeklædning', place: 'Gentofte' },
  { src: '/images/projekt-carport-tag.webp', type: 'Carport og skur', title: 'Skur og carport', place: 'Birkerød' },
];

export const steps = [
  { n: '01', title: 'Henvendelse', benefit: '24 t', text: 'Du skriver eller ringer, og du får svar inden for 24 timer.' },
  { n: '02', title: 'Besøg', benefit: 'Gratis rådgivning', text: 'Jeg kommer ud og ser på opgaven. Som bygningskonstruktør vurderer jeg også konstruktion og materialer.' },
  { n: '03', title: 'Tilbud', benefit: 'På skrift', text: 'Et overskueligt tilbud med pris, materialer og forventet tidsplan.' },
  { n: '04', title: 'Udførelse og aflevering', benefit: '1 kontakt', text: 'Den samme person hele vejen. Til sidst gennemgår vi arbejdet sammen.' },
];

const fra = (id) => {
  const t = taskTypes.find((t) => t.id === id);
  return `${formatKr(t.price[0])} kr./${t.unit}`;
};

export const specialties = [
  { href: '/ydelser#terrasser', icon: 'ruler', title: 'Terrasser og trædæk', price: fra('terrasse') },
  { href: '/ydelser#hegn', icon: 'fence', title: 'Hegn, carport og skur', price: fra('hegn') },
  { href: '/ydelser#beklaedning', icon: 'house', title: 'Udvendig beklædning', price: fra('beklaedning') },
];

export const otherWork = {
  href: '/ydelser',
  icon: 'hammer',
  title: 'Andet tømrerarbejde',
  text: 'Vinduer og døre, gulve og indvendigt, reparation og vedligehold.',
};

export const featuredWork = [
  { src: '/images/carport-skur.webp', type: 'Carport og skur', title: 'Carport med skur i Holte', text: 'Carport med lukket skur i lodret beklædning.', size: 'large' },
  { src: '/images/plankegulv.webp', type: 'Gulve', title: 'Plankegulv ved trappe, Hellerup', text: 'Bredt plankegulv i fyr lagt i entré og op til trappen.', size: 'wide' },
  { src: '/images/hoveddoer.webp', type: 'Vinduer og døre', title: 'Dobbelt hoveddør i Charlottenlund', text: 'Ny fyldingsdør med overvindue og nye lysninger.', size: 'small' },
  { src: '/images/renovering.webp', type: 'Andet', title: 'Andet tømrerarbejde', text: 'Gulve, døre, renovering og meget mere.', size: 'small' },
];
