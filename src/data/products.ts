// Product Images
import vestidoMidiFloralll from '@/assets/products/product-1.jpg';
import conjuntoLinho from '@/assets/products/product-2.jpg';
import blusaCetimRosa from '@/assets/products/product-3.jpg';
import calcaAlfaiataria from '@/assets/products/product-4.jpg';
import vestidoLongoFesta from '@/assets/products/product-5.jpg';
import blusaRendaBranca from '@/assets/products/product-6.jpg';
import conjuntoMoletom from '@/assets/products/product-7.jpg';
import calcaJeansWide from '@/assets/products/product-8.jpg';
import vestidoTricot from '@/assets/products/product-9.jpg';
import blusaCroppedBasica from '@/assets/products/product-10.jpg';
import conjuntoSaiaBlusa from '@/assets/products/product-11.jpg';
import calcaLeggingCouro from '@/assets/products/product-12.jpg';
import calcaLeggingCouro1 from '@/assets/products/product-13.jpg';
import calcaLeggingCouro2 from '@/assets/products/product-14.jpg';
import calcaLeggingCouro3 from '@/assets/products/product-15.jpg';
import calcaLeggingCouro4 from '@/assets/products/product-16.jpg';
import calcaLeggingCouro5 from '@/assets/products/product-17.jpg';
import calcaLeggingCouro6 from '@/assets/products/product-18.jpg';
import calcaLeggingCouro7 from '@/assets/products/product-19.jpg';
import calcaLeggingCouro8 from '@/assets/products/product-20.jpg';
import calcaLeggingCouro9 from '@/assets/products/product-21.jpg';
import calcaLeggingCouro10 from '@/assets/products/product-22.jpg';
import calcaLeggingCouro11 from '@/assets/products/product-23.jpg';
import calcaLeggingCouro12 from '@/assets/products/product-24.jpg';
import calcaLeggingCouro13 from '@/assets/products/product-25.jpg';
import calcaLeggingCouro14 from '@/assets/products/product-26.jpg';
import calcaLeggingCouro15 from '@/assets/products/product-27.jpg';
import calcaLeggingCouro16 from '@/assets/products/product-28.jpg';
import calcaLeggingCouro17 from '@/assets/products/product-29.jpg';
import calcaLeggingCouro18 from '@/assets/products/product-30.jpg';
import calcaLeggingCouro19 from '@/assets/products/product-31.jpg';
import calcaLeggingCouro20 from '@/assets/products/product-32.jpg';
import calcaLeggingCouro21 from '@/assets/products/product-33.jpg';
import calcaLeggingCouro22 from '@/assets/products/product-34.jpg';
import calcaLeggingCouro23 from '@/assets/products/product-35.jpg';




export interface Product {
  id: string;
  name: string;
  brand: 'lore' | 'razzo' | 'bfly' | 'coutz' | 'dress-to' | 'lança-perfume' | 'ademar' | 'paetê' | 'cleo' | 'manie' | 'trimix' | 'jeanseria' | 'fleche-dor' | 'gule' | string;
  price: number;
  description: string;
  details: string[];
  sizes: string[];
  image: string;
}

export const brands = [
  { id: 'todos', label: 'Todos' },
  { id: 'lore', label: 'Lore' },
  { id: 'razzo', label: 'Razzo' },
  { id: 'bfly', label: 'Bfly' },
  { id: 'coutz', label: 'Coutz' },
  { id: 'dress-to', label: 'Dress To' },
  { id: 'lança-perfume', label: 'Lança Perfume' },
  { id: 'ademar', label: 'Ademar' },
  { id: 'paetê', label: 'Paetê' },
  { id: 'cleo', label: 'Cléo' },
  { id: 'manie', label: 'Manie' },
  { id: 'trimix', label: 'Trimix' },
  { id: 'jeanseria', label: 'Jeanseria' },
  { id: 'fleche-dor', label: 'Fleche D\'or' },
  { id: 'gule', label: 'Gule' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Vestido Coutz',
    brand: 'coutz',
    price: 600.00,
    description: 'Vestido Coutz elegante e sofisticado.',
    details: ['Apenas esse disponível'],
    sizes: ['M'],
    image: vestidoMidiFloralll,
  },
  {
    id: '2',
    name: 'Conjunto Dress To',
    brand: 'dress-to',
    price: 801.00,
    description: 'Conjunto Dress To moderno e versátil.',
    details: ['Apenas esse disponível'],
    sizes: ['P'],
    image: conjuntoLinho,
  },
  {
    id: '3',
    name: 'Vestido Dress To',
    brand: 'dress-to',
    price: 560.00,
    description: 'Vestido Dress To elegante e versátil.',
    details: ['Apenas esse disponível'],
    sizes: ['M'],
    image: blusaCetimRosa,
  },
  {
    id: '4',
    name: 'Vestido Trimix',
    brand: 'trimix',
    price: 1054.00,
    description: 'Vestido Trimix sofisticado.',
    details: ['Disponível em Bege e Preto'],
    sizes: ['M', 'G'],
    image: calcaAlfaiataria,
  },
  {
    id: '5',
    name: 'Vestido Lore',
    brand: 'lore',
    price: 1190.00,
    description: 'Vestido Lore elegante e moderno.',
    details: ['Disponível em Bege e Vermelho'],
    sizes: ['P', 'G'],
    image: vestidoLongoFesta,
  },
  {
    id: '6',
    name: 'Conjunto em Renda',
    brand: 'dress-to',
    price: 1268.00,
    description: 'Conjunto delicado em renda, perfeito para looks românticos.',
    details: ['Disponível em Rosa Bebê'],
    sizes: ['P'],
    image: blusaRendaBranca,
  },
  {
    id: '7',
    name: 'Vestido Bfly',
    brand: 'bfly',
    price: 1100.00,
    description: 'Vestido Bfly elegante e sofisticado.',
    details: ['Disponível no Off White'],
    sizes: ['M'],
    image: conjuntoMoletom,
  },
  {
    id: '8',
    name: 'Vestido Cléo',
    brand: 'cleo',
    price: 900.00,
    description: 'Vestido Cléo moderno e versátil.',
    details: ['Apenas esse disponível'],
    sizes: ['40'],
    image: calcaJeansWide,
  },
  {
    id: '9',
    name: 'Vestido Lança Perfume',
    brand: 'lança-perfume',
    price: 1117.00,
    description: 'Vestido Lança Perfume elegante.',
    details: ['Apenas esse disponível'],
    sizes: ['P'],
    image: vestidoTricot,
  },
  {
    id: '10',
    name: 'Vestido Lança Perfume',
    brand: 'lança-perfume',
    price: 553.00,
    description: 'Vestido Lança Perfume casual e versátil.',
    details: ['Apenas esse disponível'],
    sizes: ['G'],
    image: blusaCroppedBasica,
  },
  {
    id: '11',
    name: 'Conjunto Ademar',
    brand: 'ademar',
    price: 429.90,
    description: 'Conjunto Ademar moderno e confortável.',
    details: ['Tamanho Único', 'Cropped disponível por 463,00'],
    sizes: ['Único'],
    image: conjuntoSaiaBlusa,
  },
  {
    id: '12',
    name: 'Vestido Manie',
    brand: 'manie',
    price: 880.00,
    description: 'Vestido Manie elegante e sofisticado.',
    details: ['Disponível no Preto'],
    sizes: ['M'],
    image: calcaLeggingCouro,
  },
  {
    id: '13',
    name: 'Vestido Lore',
    brand: 'lore',
    price: 1349.00,
    description: 'Vestido Lore elegante e sofisticado.',
    details: ['Disponível no Azul Marinho'],
    sizes: ['G'],
    image: calcaLeggingCouro1,
  },
  {
    id: '14',
    name: 'Conjunto Lança Perfume',
    brand: 'lança-perfume',
    price: 963.00,
    description: 'Conjunto Lança Perfume moderno e versátil.',
    details: ['Apenas esse disponível'],
    sizes: ['M'],
    image: calcaLeggingCouro2,
  },
  {
    id: '15',
    name: 'Vestido Ademar',
    brand: 'ademar',
    price: 429.00,
    description: 'Vestido Ademar casual e confortável.',
    details: ['Apenas esse disponível', 'Tamanho Único'],
    sizes: ['Único'],
    image: calcaLeggingCouro3,
  },
  {
    id: '16',
    name: 'Macacão Razzo',
    brand: 'razzo',
    price: 1426.00,
    description: 'Macacão Razzo moderno e elegante.',
    details: ['Disponível no Amarelo e Preto'],
    sizes: ['38'],
    image: calcaLeggingCouro4,
  },
  {
    id: '17',
    name: 'Vestido Dress To',
    brand: 'dress-to',
    price: 640.00,
    description: 'Vestido Dress To versátil e moderno.',
    details: ['Apenas esse disponível'],
    sizes: ['P'],
    image: calcaLeggingCouro5,
  },
  {
    id: '18',
    name: 'Blusa Paetê',
    brand: 'paetê',
    price: 455.00,
    description: 'Blusa Paetê moderna e estilosa.',
    details: ['Disponível no Preto e Vermelho'],
    sizes: ['G'],
    image: calcaLeggingCouro6,
  },
  {
    id: '19',
    name: 'Vestido Casual',
    brand: 'ademar',
    price: 396.00,
    description: 'Vestido casual e confortável.',
    details: ['Apenas esse disponível', 'Tamanho Único'],
    sizes: ['Único'],
    image: calcaLeggingCouro7,
  },
  {
    id: '20',
    name: 'Vestido Lança Perfume',
    brand: 'lança-perfume',
    price: 1445.00,
    description: 'Vestido Lança Perfume elegante e sofisticado.',
    details: ['Apenas esse disponível'],
    sizes: ['P'],
    image: calcaLeggingCouro8,
  },
  {
    id: '21',
    name: 'Vestido Casual',
    brand: 'ademar',
    price: 382.00,
    description: 'Vestido casual disponível em várias cores.',
    details: ['Disponível no Preto e Vermelho', 'Tamanho Único'],
    sizes: ['Único'],
    image: calcaLeggingCouro9,
  },
  {
    id: '22',
    name: 'Blusa Básica',
    brand: 'lança-perfume',
    price: 118.00,
    description: 'Blusa básica disponível em várias cores.',
    details: ['Disponível na cor amarelo manteiga, off white e preta', 'Calça disponível do 38 ao 44, 464,00'],
    sizes: ['G'],
    image: calcaLeggingCouro10,
  },
  {
    id: '23',
    name: 'Vestido Casual',
    brand: 'ademar',
    price: 330.00,
    description: 'Vestido casual e versátil.',
    details: ['Apenas esse disponível', 'Tamanho Único'],
    sizes: ['Único'],
    image: calcaLeggingCouro11,
  },
  {
    id: '24',
    name: 'Vestido Casual',
    brand: 'ademar',
    price: 309.00,
    description: 'Vestido casual disponível em várias cores.',
    details: ['Disponível em Azul, Vermelho e Off White', 'Tamanho Único'],
    sizes: ['Único'],
    image: calcaLeggingCouro12,
  },
  {
    id: '25',
    name: 'Vestido Casual',
    brand: 'ademar',
    price: 398.00,
    description: 'Vestido casual e confortável.',
    details: ['Apenas esse disponível', 'Tamanho Único'],
    sizes: ['Único'],
    image: calcaLeggingCouro13,
  },
  {
    id: '26',
    name: 'Vestido Casual',
    brand: 'ademar',
    price: 420.00,
    description: 'Vestido casual elegante.',
    details: ['Apenas esse disponível', 'Tamanho Único'],
    sizes: ['Único'],
    image: calcaLeggingCouro14,
  },
  {
    id: '27',
    name: 'Vestido Casual',
    brand: 'ademar',
    price: 380.00,
    description: 'Vestido casual versátil.',
    details: ['Apenas esse disponível', 'Tamanho Único'],
    sizes: ['Único'],
    image: calcaLeggingCouro15,
  },
  {
    id: '28',
    name: 'Vestido Manie',
    brand: 'manie',
    price: 1058.00,
    description: 'Vestido Manie elegante e sofisticado.',
    details: ['Apenas esse disponível'],
    sizes: ['M'],
    image: calcaLeggingCouro16,
  },
  {
    id: '29',
    name: 'Vestido Manie',
    brand: 'manie',
    price: 792.00,
    description: 'Vestido Manie moderno e elegante.',
    details: ['Apenas esse disponível'],
    sizes: ['P'],
    image: calcaLeggingCouro17,
  },
  {
    id: '30',
    name: 'Vestido Manie',
    brand: 'manie',
    price: 968.00,
    description: 'Vestido Manie sofisticado.',
    details: ['Apenas esse disponível'],
    sizes: ['P'],
    image: calcaLeggingCouro18,
  },
  {
    id: '31',
    name: 'Conjunto Manie',
    brand: 'manie',
    price: 882.00,
    description: 'Conjunto Manie moderno e versátil.',
    details: ['Apenas esse disponível'],
    sizes: ['P'],
    image: calcaLeggingCouro19,
  },
  {
    id: '32',
    name: 'Vestido Bfly',
    brand: 'bfly',
    price: 990.00,
    description: 'Vestido Bfly elegante e sofisticado.',
    details: ['Apenas esse disponível'],
    sizes: ['M'],
    image: calcaLeggingCouro20,
  },
  {
    id: '33',
    name: 'Conjunto Manie',
    brand: 'manie',
    price: 849.00,
    description: 'Conjunto Manie estiloso e moderno.',
    details: ['Apenas esse disponível'],
    sizes: ['P'],
    image: calcaLeggingCouro21,
  },
  {
    id: '34',
    name: 'Conjunto Manie',
    brand: 'manie',
    price: 620.00,
    description: 'Conjunto Manie versátil e elegante.',
    details: ['Apenas esse disponível'],
    sizes: ['P', 'G'],
    image: calcaLeggingCouro22,
  },
  {
    id: '35',
    name: 'Calça Jeanseria',
    brand: 'jeanseria',
    price: 358.00,
    description: 'Calça Jeanseria confortável e moderna.',
    details: ['Apenas esse disponível'],
    sizes: ['42'],
    image: calcaLeggingCouro23,
  },
  {
    id: '36',
    name: 'Conjunto Dress To',
    brand: 'dress-to',
    price: 920.00,
    description: 'Conjunto Dress To elegante com top em mostarda e saia em branco e mostarda.',
    details: ['Apenas esse disponível'],
    sizes: ['M'],
    image: conjuntoLinho,
  },
  {
    id: '37',
    name: 'Vestido Dress To',
    brand: 'dress-to',
    price: 600.00,
    description: 'Vestido Dress To maxi em pêssego/bege com decote V e detalhes elegantes.',
    details: ['Apenas esse disponível'],
    sizes: ['M'],
    image: blusaCetimRosa,
  },
  {
    id: '38',
    name: 'Conjunto Bfly',
    brand: 'bfly',
    price: 1100.00,
    description: 'Conjunto Bfly elegante com detalhes em renda branca.',
    details: ['Disponível também no G cor terracota'],
    sizes: ['P', 'G'],
    image: conjuntoMoletom,
  },
  {
    id: '39',
    name: 'Conjunto Dress To',
    brand: 'dress-to',
    price: 719.00,
    description: 'Conjunto Dress To em amarelo vibrante com estampa floral em azul claro.',
    details: ['Apenas esse disponível'],
    sizes: ['P'],
    image: conjuntoLinho,
  },
  {
    id: '40',
    name: 'Conjunto Fleche D\'or',
    brand: 'fleche-dor',
    price: 907.00,
    description: 'Conjunto Fleche D\'or em rosa claro com top e shorts combinados.',
    details: ['Apenas esse disponível'],
    sizes: ['38'],
    image: conjuntoSaiaBlusa,
  },
  {
    id: '41',
    name: 'Blusa Lore',
    brand: 'lore',
    price: 558.00,
    description: 'Blusa Lore elegante com detalhes em babados e cinto dourado.',
    details: ['Disponível na cor Branca tamanho P', 'Disponível na cor Bege tamanho M', 'Disponível na cor Azul tamanho G'],
    sizes: ['P', 'M', 'G'],
    image: blusaRendaBranca,
  },
  {
    id: '42',
    name: 'Conjunto Lore',
    brand: 'lore',
    price: 1380.00,
    description: 'Conjunto Lore em bege com blusa amarrada na cintura e calça estilo jogger.',
    details: ['Apenas esse disponível'],
    sizes: ['P'],
    image: conjuntoLinho,
  },
  {
    id: '43',
    name: 'Conjunto Lore',
    brand: 'lore',
    price: 1390.00,
    description: 'Conjunto Lore em branco com blusa sem mangas e calça estilo jogger com fivela prateada.',
    details: ['Apenas esse disponível'],
    sizes: ['G'],
    image: conjuntoSaiaBlusa,
  },
  {
    id: '44',
    name: 'Conjunto Gule',
    brand: 'gule',
    price: 984.00,
    description: 'Conjunto Gule em rosa poeira com top de zíper e shorts combinados em linho.',
    details: ['Apenas esse disponível'],
    sizes: ['G'],
    image: conjuntoLinho,
  },
  {
    id: '45',
    name: 'Conjunto Bfly',
    brand: 'bfly',
    price: 880.00,
    description: 'Conjunto Bfly em branco com estampa pêssego/terracota e calça wide-leg.',
    details: ['Apenas esse disponível'],
    sizes: ['M'],
    image: conjuntoMoletom,
  },
  {
    id: '46',
    name: 'Vestido Dress To',
    brand: 'dress-to',
    price: 500.00,
    description: 'Vestido Dress To maxi com estampa geométrica em marrom e branco e detalhes em rosa.',
    details: ['Apenas esse disponível'],
    sizes: ['P'],
    image: blusaCetimRosa,
  },
  {
    id: '47',
    name: 'Conjunto Lança Perfume',
    brand: 'lança-perfume',
    price: 630.00,
    description: 'Conjunto Lança Perfume em azul royal com top assimétrico e calça flare em textura canelada.',
    details: ['Apenas esse disponível'],
    sizes: ['P'],
    image: calcaLeggingCouro2,
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsByBrand = (brand: string): Product[] => {
  if (brand === 'todos') return products;
  return products.filter(product => product.brand === brand);
};

export const getBrandLabel = (brandId: string): string => {
  const brand = brands.find(b => b.id === brandId);
  return brand?.label || brandId;
};
