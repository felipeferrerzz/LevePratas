export type Category = 'Colares' | 'Pulseiras' | 'An\u00e9is' | 'Brincos' | 'Conjuntos';

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  images: { src: string; alt: string; label: string }[];
  featured?: boolean;
}

type ProductInput = Omit<Product, 'images'> & { images?: Product['images'] };

// Fotos, nomes e precos do Catalogo_Leve_Pratas_.pdf enviado pela loja.
// Para incluir uma joia, adicione seus dados e fotos em public/images/.
const productData: ProductInput[] = [
  { id: 'colar-papoula', name: 'Colar Papoula', category: 'Colares', price: 139.9, description: 'A delicadeza de uma flor, em um colar de prata 925 para iluminar o seu dia.', featured: true },
  { id: 'brinco-argola-cravejada', name: 'Argola Cravejada', category: 'Brincos', price: 89.9, description: 'Prata 925 e o brilho delicado das zirc\u00f4nias. Um cl\u00e1ssico para todos os momentos.', featured: true },
  { id: 'anel-no-slim', name: 'Anel N\u00f3 Slim', category: 'An\u00e9is', price: 69.9, description: 'Um pequeno n\u00f3, um detalhe cheio de significado. Leveza em prata 925.', featured: true },
  { id: 'pulseira-elo-perolas', name: 'Pulseira Elo com P\u00e9rolas', category: 'Pulseiras', price: 95, description: 'Uma corrente delicada com o encanto das p\u00e9rolas e o brilho da prata 925.', featured: true },
  { id: 'conjunto-zirconia-azul', name: 'Conjunto Zirc\u00f4nia Azul', category: 'Conjuntos', price: 119.9, description: 'Colar e brincos em prata 925 com um toque de azul para compor a sua hist\u00f3ria.', featured: true },
  { id: 'pulseira-margarida', name: 'Pulseira Margarida', category: 'Pulseiras', price: 157, description: 'Pequenas margaridas e uma corrente em prata 925. Leve como um dia de sol.', featured: true },
  { id: 'anel-margarida', name: 'Anel Margarida', category: 'An\u00e9is', price: 92, description: 'Uma margarida para florescer com voc\u00ea. Um toque de delicadeza em prata 925.', featured: true },
  { id: 'brinco-flor', name: 'Brinco Flor', category: 'Brincos', price: 79.9, description: 'Flores com detalhes luminosos em prata 925 para dar um brilho sutil ao seu look.', featured: true },
  { id: 'pulseira-mix-bolinhas', name: 'Pulseira Mix Bolinhas', category: 'Pulseiras', price: 59.9, description: 'Bolinhas delicadas em uma corrente de prata 925. Linda sozinha ou no seu mix favorito.' },
  { id: 'pulseira-coracao', name: 'Pulseira Cora\u00e7\u00e3o', category: 'Pulseiras', price: 59.9, description: 'Elos em formato de cora\u00e7\u00e3o em prata 925. Um detalhe para levar afeto com voc\u00ea.' },
  { id: 'pulseira-circulo-veneziana', name: 'Pulseira C\u00edrculo Veneziana', category: 'Pulseiras', price: 89.9, description: 'Linhas delicadas e um c\u00edrculo de prata 925 em uma composi\u00e7\u00e3o minimalista.' },
  { id: 'pulseira-pedras-naturais', name: 'Pulseira Pedras Naturais', category: 'Pulseiras', price: 89.9, description: 'A beleza das pequenas pedras em uma pulseira delicada com prata 925.' },
  { id: 'anel-navete-zirconia', name: 'Anel Navete Zirc\u00f4nia', category: 'An\u00e9is', price: 89.9, description: 'Zirc\u00f4nias em formato navete e prata 925 para um brilho elegante e delicado.' },
  { id: 'anel-mix-bolinhas', name: 'Anel Mix Bolinhas Zirc\u00f4nia', category: 'An\u00e9is', price: 96, description: 'Pequenos detalhes de zirc\u00f4nia e prata 925 em um anel que encanta de perto.' },
  { id: 'anel-dois-coracoes', name: 'Anel Dois Cora\u00e7\u00f5es', category: 'An\u00e9is', price: 75.9, description: 'Dois cora\u00e7\u00f5es com zirc\u00f4nias em prata 925. Delicado e cheio de carinho.' },
  { id: 'anel-prego', name: 'Anel Prego', category: 'An\u00e9is', price: 69.9, description: 'Um design de personalidade, com linhas limpas e o brilho da prata 925.' },
  { id: 'anel-centro', name: 'Anel Centro', category: 'An\u00e9is', price: 89.9, description: 'Um desenho delicado com formas entrela\u00e7adas em prata 925 para o seu dia a dia.' },
  { id: 'anel-coracao-zirconia', name: 'Anel Cora\u00e7\u00e3o Zirc\u00f4nia', category: 'An\u00e9is', price: 129.9, description: 'Um cora\u00e7\u00e3o em tom rosado cercado de brilho, com a delicadeza da prata 925.' },
  { id: 'brinco-ondulado-corrente', name: 'Brinco Ondulado Corrente', category: 'Brincos', price: 84.9, description: 'Curvas e movimento em prata 925. Um brinco leve com presen\u00e7a na medida certa.' },
  { id: 'brinco-argola-perolas', name: 'Argola P\u00e9rolas', category: 'Brincos', price: 119.9, description: 'O encontro das argolas em prata 925 com a beleza atemporal das p\u00e9rolas.' },
  { id: 'brinco-coracao-zirconia', name: 'Brinco Cora\u00e7\u00e3o Zirc\u00f4nia', category: 'Brincos', price: 99.9, description: 'Cora\u00e7\u00f5es vazados com zirc\u00f4nias em prata 925. Um brilho para guardar perto.' },
  { id: 'brinco-onda', name: 'Brinco Onda', category: 'Brincos', price: 59.9, description: 'Curvas suaves em prata 925, inspirando uma composi\u00e7\u00e3o leve e descomplicada.' },
  { id: 'brinco-j-liso', name: 'Brinco J Liso', category: 'Brincos', price: 59.9, description: 'Design liso e minimalista em prata 925. Um essencial que combina com voc\u00ea.' },
  { id: 'brinco-sol', name: 'Brinco Sol', category: 'Brincos', price: 59.9, description: 'Um desenho vazado em prata 925 para levar um pouquinho de luz a cada momento.' },
  { id: 'brinco-trio-zirconia', name: 'Trio Zirc\u00f4nia', category: 'Brincos', price: 69.9, description: 'Tr\u00eas pares de pontos de luz em prata 925 para criar a sua combina\u00e7\u00e3o favorita.' },
  { id: 'colar-circular-vazado', name: 'Colar Circular Vazado', category: 'Colares', price: 125, description: 'Um c\u00edrculo de linhas delicadas em prata 925. Simplicidade que faz a diferen\u00e7a.' },
  { id: 'corrente-coracao', name: 'Corrente Cora\u00e7\u00e3o', category: 'Colares', price: 85, description: 'Uma sequ\u00eancia de pequenos cora\u00e7\u00f5es em prata 925 para um toque de afeto.' },
  { id: 'corrente-bolinhas', name: 'Corrente Bolinhas', category: 'Colares', price: 89.9, description: 'Pequenas bolinhas distribu\u00eddas em uma corrente de prata 925, delicada e vers\u00e1til.' },
  { id: 'colar-nylon-gota', name: 'Colar Nylon Gota', category: 'Colares', price: 59.9, description: 'Uma gota de brilho em fio de nylon, com detalhes em prata 925. Quase invis\u00edvel, sempre especial.' },
  { id: 'conjunto-coracao-branco', name: 'Conjunto Cora\u00e7\u00e3o Branco', category: 'Conjuntos', price: 119.9, description: 'Colar e brincos em prata 925, com cora\u00e7\u00f5es brancos que combinam delicadeza e brilho.' },
];

export const products: Product[] = productData.map((product) => ({
  ...product,
  images: product.images ?? [
    { src: `/images/${product.id}.webp`, alt: `${product.name} em prata 925, foto original do cat\u00e1logo`, label: 'Foto original' },
    { src: `/images/${product.id}-detalhe.webp`, alt: `Detalhe ampliado de ${product.name}`, label: 'Detalhe ampliado' },
  ],
}));

export const categories: ('Todas' | Category)[] = ['Todas', 'Colares', 'Pulseiras', 'An\u00e9is', 'Brincos', 'Conjuntos'];

export const formatPrice = (price: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(price);