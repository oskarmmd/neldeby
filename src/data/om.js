import { site } from './site';

export const facts = [
  { label: 'Rolle', value: 'Tømrer og indehaver' },
  { label: 'Uddannelse', value: 'Bygningskonstruktør og tømrer' },
  { label: 'Område', value: site.area },
];

export const timeline = [
  { year: '2021', title: 'Uddannet bygningskonstruktør', text: 'Byggeteknisk uddannelse i konstruktion, materialer og projektering.' },
  { year: '2024', title: 'Svendebrev som tømrer', text: 'Uddannet hos en tømrermester i Hørsholm.' },
  { year: '2026 – i dag', title: 'Neldeby Tømrerfirma', text: `Egen virksomhed for private boligejere i ${site.area}.`, current: true },
];

export const gallery = [
  { src: '/images/projekt-carport.webp', alt: 'Carport med lodret beklædning i trykimprægneret træ' },
  { src: '/images/projekt-plankegulv.webp', alt: 'Nyt plankegulv i fyr i en entré' },
  { src: '/images/projekt-doer.webp', alt: 'Dobbelt hoveddør med overvindue' },
];
