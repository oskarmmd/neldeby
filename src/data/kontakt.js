export const taskTypes = [
  {
    id: 'terrasse',
    name: 'Terrasser og trædæk',
    icon: 'ruler',
    unit: 'm²',
    sizeLabel: 'Areal',
    min: 5,
    max: 100,
    def: 25,
    price: [1200, 2400],
  },
  {
    id: 'hegn',
    name: 'Hegn',
    icon: 'fence',
    unit: 'm',
    sizeLabel: 'Længde',
    min: 3,
    max: 80,
    def: 15,
    price: [900, 2000],
  },
  {
    id: 'beklaedning',
    name: 'Udvendig beklædning',
    icon: 'house',
    unit: 'm²',
    sizeLabel: 'Facadeareal',
    min: 10,
    max: 250,
    def: 60,
    price: [800, 1500],
  },
  {
    id: 'carport',
    name: 'Carport og skur',
    icon: 'hammer',
    noSize: true,
    noPrice: true,
  },
  {
    id: 'vinduer',
    name: 'Vinduer og døre',
    icon: 'door-open',
    unit: 'stk',
    sizeLabel: 'Antal',
    min: 1,
    max: 20,
    def: 4,
    price: [8000, 20000],
  },
  {
    id: 'gulv',
    name: 'Gulve og indvendigt',
    icon: 'layers',
    unit: 'm²',
    sizeLabel: 'Areal',
    min: 5,
    max: 150,
    def: 40,
    price: [500, 1400],
  },
  {
    id: 'andet',
    name: 'Reparation og vedligehold',
    icon: 'wrench',
    noSize: true,
    noPrice: true,
  },
];

export const formatKr = (n) => Math.round(n).toLocaleString('da-DK');

export function estimate(type, size) {
  if (!type || type.noPrice) return null;
  return [Math.floor((type.price[0] * size) / 1000) * 1000, Math.ceil((type.price[1] * size) / 1000) * 1000];
}
