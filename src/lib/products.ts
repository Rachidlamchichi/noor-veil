import type { Product } from "@/types/product"

export const products: Product[] = [
  {
    id: "hijab-jersey-esencial",
    slug: "hijab-jersey-esencial",
    name: "Hijab Jersey Esencial",
    description:
      "Nuestro hijab de jersey se adapta suavemente a tus contornos, aportando comodidad durante todo el día. El tejido modal ofrece caída impecable, ideal para estilos envolventes sin alfileres.",
    price: 24.9,
    category: "hijabs",
    occasion: ["daily"],
    colors: [
      {
        name: "Negro",
        hex: "#1C1A1A",
        images: [
          "https://images.pexels.com/photos/6311002/pexels-photo-6311002.jpeg",
          "https://images.pexels.com/photos/6311673/pexels-photo-6311673.jpeg",
        ],
      },
      {
        name: "Beige",
        hex: "#CAB8A0",
        images: [
          "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800",
          "https://images.unsplash.com/photo-1591035897819-f4bdf739f446?w=800",
        ],
      },
      {
        name: "Terracota",
        hex: "#B86A4B",
        images: [
          "https://images.pexels.com/photos/6311735/pexels-photo-6311735.jpeg",
          "https://images.pexels.com/photos/6311122/pexels-photo-6311122.jpeg",
        ],
      },
    ],
    material: "Jersey 95% Modal, 5% Elastano",
    care: "Lavar a mano o en ciclo delicado con agua fría. Secar en plano y evitar retorcer.",
    inStock: true,
    isNew: true,
    images: [
      "https://images.pexels.com/photos/6311002/pexels-photo-6311002.jpeg",
      "https://images.pexels.com/photos/6311673/pexels-photo-6311673.jpeg",
    ],
    featured: true,
  },
  {
    id: "hijab-seda-premium",
    slug: "hijab-seda-premium",
    name: "Hijab Seda Premium",
    description:
      "Brilla con elegancia en ceremonias y celebraciones. Seda satinada de lujo que permanece en su sitio gracias a su textura ligeramente adherente y brillo sofisticado.",
    price: 45,
    category: "hijabs",
    occasion: ["formal", "evening"],
    colors: [
      {
        name: "Champagne",
        hex: "#E8D8C3",
        images: [
          "https://images.pexels.com/photos/6764448/pexels-photo-6764448.jpeg",
          "https://images.pexels.com/photos/6764382/pexels-photo-6764382.jpeg",
        ],
      },
      {
        name: "Azul Noche",
        hex: "#182B4B",
        images: [
          "https://images.pexels.com/photos/5952248/pexels-photo-5952248.jpeg",
          "https://images.pexels.com/photos/5952235/pexels-photo-5952235.jpeg",
        ],
      },
    ],
    material: "Seda satinada 100%",
    care: "Lavar en seco o a mano con agua fría y detergente delicado. Planchar con vapor suave.",
    inStock: true,
    isNew: false,
    images: [
      "https://images.pexels.com/photos/6764448/pexels-photo-6764448.jpeg",
      "https://images.pexels.com/photos/6764382/pexels-photo-6764382.jpeg",
    ],
    compareAtPrice: 52,
    featured: true,
  },
  {
    id: "hijab-deporte-transpirable",
    slug: "hijab-deporte-transpirable",
    name: "Hijab Deporte Transpirable",
    description:
      "Ligero, anti-humedad y con perforaciones estratégicas para acompañar cada entrenamiento. Ajuste ergonómico pensado para mantenerte fresca y segura.",
    price: 19.9,
    category: "hijabs",
    occasion: ["sport"],
    colors: [
      {
        name: "Negro",
        hex: "#1A1A1A",
        images: [
          "https://images.pexels.com/photos/7241561/pexels-photo-7241561.jpeg",
          "https://images.pexels.com/photos/7241556/pexels-photo-7241556.jpeg",
        ],
      },
      {
        name: "Gris",
        hex: "#A0A0A0",
        images: [
          "https://images.pexels.com/photos/7241493/pexels-photo-7241493.jpeg",
          "https://images.pexels.com/photos/7241573/pexels-photo-7241573.jpeg",
        ],
      },
      {
        name: "Navy",
        hex: "#1E2D4F",
        images: [
          "https://images.pexels.com/photos/4019426/pexels-photo-4019426.jpeg",
          "https://images.pexels.com/photos/4019427/pexels-photo-4019427.jpeg",
        ],
      },
    ],
    material: "Poliéster técnico 92%, Spandex 8%",
    care: "Lavar a máquina en frío. Secar al aire. No usar suavizante.",
    inStock: true,
    isNew: true,
    images: [
      "https://images.pexels.com/photos/7241561/pexels-photo-7241561.jpeg",
      "https://images.pexels.com/photos/7241573/pexels-photo-7241573.jpeg",
    ],
  },
  {
    id: "hijab-chiffon-fluido",
    slug: "hijab-chiffon-fluido",
    name: "Hijab Chiffon Fluido",
    description:
      "Nuestro chiffon premium combina ligereza y agarre sutil. Ideal para drapeados sofisticados que necesitan caída sin perder estructura.",
    price: 32,
    category: "hijabs",
    occasion: ["daily", "formal"],
    colors: [
      {
        name: "Blush",
        hex: "#E3B5B1",
        images: [
          "https://images.pexels.com/photos/6311620/pexels-photo-6311620.jpeg",
          "https://images.pexels.com/photos/6311337/pexels-photo-6311337.jpeg",
        ],
      },
      {
        name: "Menta",
        hex: "#B8D8C7",
        images: [
          "https://images.pexels.com/photos/6311408/pexels-photo-6311408.jpeg",
          "https://images.pexels.com/photos/6311259/pexels-photo-6311259.jpeg",
        ],
      },
      {
        name: "Lavanda",
        hex: "#C9B9E0",
        images: [
          "https://images.pexels.com/photos/6311644/pexels-photo-6311644.jpeg",
          "https://images.pexels.com/photos/6311648/pexels-photo-6311648.jpeg",
        ],
      },
    ],
    material: "Chiffon 100% Poliéster",
    care: "Lavar a mano con agua fría. Colgar para secar a la sombra.",
    inStock: true,
    isNew: false,
    images: [
      "https://images.pexels.com/photos/6311620/pexels-photo-6311620.jpeg",
      "https://images.pexels.com/photos/6311644/pexels-photo-6311644.jpeg",
    ],
    featured: true,
  },
  {
    id: "hijab-instant-easy",
    slug: "hijab-instant-easy",
    name: "Hijab Instant Easy",
    description:
      "Listo en segundos. Diseño preformado con interior suave y broche discreto que garantiza ajuste seguro. Perfecto para rutinas ajetreadas.",
    price: 28,
    category: "hijabs",
    occasion: ["daily"],
    colors: [
      {
        name: "Camel",
        hex: "#B68E5C",
        images: [
          "https://images.pexels.com/photos/6311607/pexels-photo-6311607.jpeg",
          "https://images.pexels.com/photos/6311626/pexels-photo-6311626.jpeg",
        ],
      },
      {
        name: "Marrón",
        hex: "#5F3C2E",
        images: [
          "https://images.pexels.com/photos/6311636/pexels-photo-6311636.jpeg",
          "https://images.pexels.com/photos/6311622/pexels-photo-6311622.jpeg",
        ],
      },
      {
        name: "Negro",
        hex: "#1C1A1A",
        images: [
          "https://images.pexels.com/photos/6311200/pexels-photo-6311200.jpeg",
          "https://images.pexels.com/photos/6311189/pexels-photo-6311189.jpeg",
        ],
      },
    ],
    material: "Jersey 93% Viscosa, 7% Elastano",
    care: "Lavar en agua fría con colores similares. No secar en secadora.",
    inStock: true,
    isNew: true,
    images: [
      "https://images.pexels.com/photos/6311607/pexels-photo-6311607.jpeg",
      "https://images.pexels.com/photos/6311626/pexels-photo-6311626.jpeg",
    ],
  },
  {
    id: "hijab-silk-georgette",
    slug: "hijab-silk-georgette",
    name: "Hijab Silk Georgette",
    description:
      "Textura granulada y translúcida que aporta sofisticación etérea. Combina con outfits de ceremonia y ofrece movimiento ligero.",
    price: 39,
    category: "hijabs",
    occasion: ["formal", "evening"],
    colors: [
      {
        name: "Perla",
        hex: "#F7EFE1",
        images: [
          "https://images.pexels.com/photos/7098131/pexels-photo-7098131.jpeg",
          "https://images.pexels.com/photos/7098121/pexels-photo-7098121.jpeg",
        ],
      },
      {
        name: "Verde Jade",
        hex: "#2D6B59",
        images: [
          "https://images.pexels.com/photos/6625862/pexels-photo-6625862.jpeg",
          "https://images.pexels.com/photos/6625864/pexels-photo-6625864.jpeg",
        ],
      },
    ],
    material: "Georgette de seda 100%",
    care: "Lavar en seco o a mano con detergente neutro. No retorcer.",
    inStock: false,
    isNew: false,
    images: [
      "https://images.pexels.com/photos/7098131/pexels-photo-7098131.jpeg",
      "https://images.pexels.com/photos/7098121/pexels-photo-7098121.jpeg",
    ],
  },
  {
    id: "hijab-lino-safari",
    slug: "hijab-lino-safari",
    name: "Hijab Lino Safari",
    description:
      "Fresco y transpirable, tejido de lino mezclado perfecto para escapadas estivales. Textura natural que mantiene estructura sin esfuerzo.",
    price: 29.5,
    category: "hijabs",
    occasion: ["daily", "evening"],
    colors: [
      {
        name: "Arena",
        hex: "#D9C7A0",
        images: [
          "https://images.pexels.com/photos/7367168/pexels-photo-7367168.jpeg",
          "https://images.pexels.com/photos/7367164/pexels-photo-7367164.jpeg",
        ],
      },
      {
        name: "Oliva",
        hex: "#6B6A3D",
        images: [
          "https://images.pexels.com/photos/7367162/pexels-photo-7367162.jpeg",
          "https://images.pexels.com/photos/7367156/pexels-photo-7367156.jpeg",
        ],
      },
    ],
    material: "Lino 60%, Algodón 40%",
    care: "Lavar a máquina en ciclo delicado. Planchar con vapor medio.",
    inStock: true,
    isNew: false,
    images: [
      "https://images.pexels.com/photos/7367168/pexels-photo-7367168.jpeg",
      "https://images.pexels.com/photos/7367162/pexels-photo-7367162.jpeg",
    ],
  },
  {
    id: "hijab-velvet-luxe",
    slug: "hijab-velvet-luxe",
    name: "Hijab Velvet Luxe",
    description:
      "Tacto intenso y lujoso para noches especiales. El terciopelo elástico aporta calidez y un brillo profundo que realza cada outfit.",
    price: 35,
    category: "hijabs",
    occasion: ["evening"],
    colors: [
      {
        name: "Burdeos",
        hex: "#4E0E1F",
        images: [
          "https://images.pexels.com/photos/6311624/pexels-photo-6311624.jpeg",
          "https://images.pexels.com/photos/6311612/pexels-photo-6311612.jpeg",
        ],
      },
      {
        name: "Esmeralda",
        hex: "#0D4F3A",
        images: [
          "https://images.pexels.com/photos/6311642/pexels-photo-6311642.jpeg",
          "https://images.pexels.com/photos/6311640/pexels-photo-6311640.jpeg",
        ],
      },
    ],
    material: "Terciopelo elástico 92% Poliéster, 8% Elastano",
    care: "Lavar a mano con jabón delicado. Secar en plano.",
    inStock: true,
    isNew: false,
    images: [
      "https://images.pexels.com/photos/6311624/pexels-photo-6311624.jpeg",
      "https://images.pexels.com/photos/6311642/pexels-photo-6311642.jpeg",
    ],
  },
  {
    id: "hijab-cotton-breeze",
    slug: "hijab-cotton-breeze",
    name: "Hijab Cotton Breeze",
    description:
      "Algodón ligero con textura aireada que ofrece cobertura sin sobrecalentar. Esencial para climas cálidos y rutinas urbanas.",
    price: 22,
    category: "hijabs",
    occasion: ["daily"],
    colors: [
      {
        name: "Marfil",
        hex: "#F3ECE0",
        images: [
          "https://images.pexels.com/photos/7305488/pexels-photo-7305488.jpeg",
          "https://images.pexels.com/photos/7305491/pexels-photo-7305491.jpeg",
        ],
      },
      {
        name: "Cielo",
        hex: "#9EC1DC",
        images: [
          "https://images.pexels.com/photos/7305483/pexels-photo-7305483.jpeg",
          "https://images.pexels.com/photos/7305504/pexels-photo-7305504.jpeg",
        ],
      },
    ],
    material: "Algodón 100%",
    care: "Lavar a máquina en frío. Secar al aire y planchar suave.",
    inStock: true,
    isNew: false,
    images: [
      "https://images.pexels.com/photos/7305488/pexels-photo-7305488.jpeg",
      "https://images.pexels.com/photos/7305483/pexels-photo-7305483.jpeg",
    ],
  },
  {
    id: "kaftan-celebrations",
    slug: "kaftan-celebrations",
    name: "Kaftan Celebrations",
    description:
      "Silueta fluida con bordados dorados artesanales inspirados en motivos andalusíes. Perfecto para Eid, bodas y eventos nocturnos.",
    price: 89,
    compareAtPrice: 109,
    category: "kaftans",
    occasion: ["formal", "evening"],
    colors: [
      {
        name: "Marfil Dorado",
        hex: "#E9DFCF",
        images: [
          "https://images.pexels.com/photos/5996885/pexels-photo-5996885.jpeg",
          "https://images.pexels.com/photos/5996887/pexels-photo-5996887.jpeg",
        ],
      },
    ],
    material: "Crepé satinado 80% Poliéster, 20% Viscosa",
    care: "Lavar en seco. Guardar colgado para mantener bordados intactos.",
    inStock: true,
    isNew: true,
    images: [
      "https://images.pexels.com/photos/5996885/pexels-photo-5996885.jpeg",
      "https://images.pexels.com/photos/5996887/pexels-photo-5996887.jpeg",
    ],
    sizes: ["S", "M", "L"],
    featured: true,
  },
  {
    id: "kaftan-everyday-comfort",
    slug: "kaftan-everyday-comfort",
    name: "Kaftan Everyday Comfort",
    description:
      "Corte moderno con costuras minimalistas que definen la figura sin ceñir. Ideal para jornadas laborales o reuniones en familia.",
    price: 65,
    category: "kaftans",
    occasion: ["daily"],
    colors: [
      {
        name: "Azul Ceniza",
        hex: "#5B6C7A",
        images: [
          "https://images.pexels.com/photos/5705494/pexels-photo-5705494.jpeg",
          "https://images.pexels.com/photos/5705486/pexels-photo-5705486.jpeg",
        ],
      },
    ],
    material: "Lenzing modal 70%, Algodón 30%",
    care: "Lavar a máquina en ciclo delicado. Planchar con vapor ligero.",
    inStock: true,
    isNew: false,
    images: [
      "https://images.pexels.com/photos/5705494/pexels-photo-5705494.jpeg",
      "https://images.pexels.com/photos/5705486/pexels-photo-5705486.jpeg",
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "kaftan-summer-breeze",
    slug: "kaftan-summer-breeze",
    name: "Kaftan Summer Breeze",
    description:
      "Lino ligero con bordes bordados a mano. Una prenda versátil para días de playa, iftar al aire libre y escapadas de verano.",
    price: 55,
    category: "kaftans",
    occasion: ["daily"],
    colors: [
      {
        name: "Arena Dorada",
        hex: "#D7BE9D",
        images: [
          "https://images.pexels.com/photos/5705465/pexels-photo-5705465.jpeg",
          "https://images.pexels.com/photos/5705467/pexels-photo-5705467.jpeg",
        ],
      },
    ],
    material: "Lino 55%, Algodón 45%",
    care: "Lavar en agua fría. Planchar con vapor medio.",
    inStock: true,
    isNew: true,
    images: [
      "https://images.pexels.com/photos/5705465/pexels-photo-5705465.jpeg",
      "https://images.pexels.com/photos/5705467/pexels-photo-5705467.jpeg",
    ],
    sizes: ["One Size"],
  },
  {
    id: "kaftan-velvet-moon",
    slug: "kaftan-velvet-moon",
    name: "Kaftan Velvet Moon",
    description:
      "Terciopelo devoré con brillo lunar y cintura ajustable que define silueta. Ideal para celebraciones íntimas y cenas especiales.",
    price: 92,
    category: "kaftans",
    occasion: ["evening", "formal"],
    colors: [
      {
        name: "Negro Cosmos",
        hex: "#151015",
        images: [
          "https://images.pexels.com/photos/6312215/pexels-photo-6312215.jpeg",
          "https://images.pexels.com/photos/6312219/pexels-photo-6312219.jpeg",
        ],
      },
    ],
    material: "Terciopelo devoré 60% Viscosa, 40% Poliéster",
    care: "Limpieza en seco recomendada. Conservar en funda protectora.",
    inStock: true,
    isNew: false,
    images: [
      "https://images.pexels.com/photos/6312215/pexels-photo-6312215.jpeg",
      "https://images.pexels.com/photos/6312219/pexels-photo-6312219.jpeg",
    ],
    sizes: ["S", "M", "L"],
  },
  {
    id: "accesorio-broche-luna",
    slug: "accesorio-broche-luna",
    name: "Broche Luna Safira",
    description:
      "Broche magnético antideslizante con acabado dorado y cristal azul safira. Mantén tu hijab en su sitio sin agujeros ni marcas.",
    price: 12,
    category: "accessories",
    occasion: ["daily", "formal"],
    colors: [
      {
        name: "Dorado",
        hex: "#C9A86A",
        images: [
          "https://images.pexels.com/photos/13915876/pexels-photo-13915876.jpeg",
          "https://images.pexels.com/photos/13915877/pexels-photo-13915877.jpeg",
        ],
      },
    ],
    material: "Aleación hipoalergénica con cristal",
    care: "Limpiar con paño suave después de cada uso. Guardar en estuche seco.",
    inStock: true,
    isNew: true,
    images: [
      "https://images.pexels.com/photos/13915876/pexels-photo-13915876.jpeg",
      "https://images.pexels.com/photos/13915877/pexels-photo-13915877.jpeg",
    ],
  },
  {
    id: "accesorio-agujas-oro",
    slug: "accesorio-agujas-oro",
    name: "Set Agujas Oro Silente",
    description:
      "Pack de cuatro agujas con punta redondeada para asegurar capas delicadas. Revestimiento dorado mate que combina con cualquier estilo.",
    price: 9,
    category: "accessories",
    occasion: ["daily"],
    colors: [
      {
        name: "Oro Mate",
        hex: "#D3B370",
        images: [
          "https://images.pexels.com/photos/7164378/pexels-photo-7164378.jpeg",
          "https://images.pexels.com/photos/7164382/pexels-photo-7164382.jpeg",
        ],
      },
    ],
    material: "Acero inoxidable con baño dorado",
    care: "Secar si entra en contacto con humedad. Guardar en bolsa incluida.",
    inStock: true,
    isNew: false,
    images: [
      "https://images.pexels.com/photos/7164378/pexels-photo-7164378.jpeg",
      "https://images.pexels.com/photos/7164382/pexels-photo-7164382.jpeg",
    ],
  },
]

export const featuredProducts = products.filter((product) => product.featured)

export const hijabProducts = products.filter((product) => product.category === "hijabs")

export const kaftanProducts = products.filter((product) => product.category === "kaftans")

export const getProductBySlug = (slug: string) => {
  return products.find((product) => product.slug === slug)
}

export const getProductsByCategory = (category: Product["category"]) => {
  return products.filter((product) => product.category === category)
}

export const getRelatedProducts = (product: Product, limit = 4) => {
  return products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, limit)
}
