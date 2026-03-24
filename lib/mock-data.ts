export type Categoria = 'aromaterapia' | 'skincare' | 'suplementos' | 'yoga'

export interface Producto {
  id: string
  slug: string
  nombre: string
  precio: number
  categoria: Categoria
  stock: number
  descripcion: string
  imagenUrl: string
  destacado?: boolean
  beneficios?: string[]
}

export interface MockUser {
  id: string
  nombre: string
  email: string
  rol: string
  plan: string
  activo: boolean
  fechaRegistro: string
  referidosHechos: number
  creditoGanado: number
  preferencias: Record<string, unknown>
}

export interface MockOrder {
  id: string
  fecha: string
  estado: 'entregado' | 'en_camino' | 'procesando' | 'cancelado'
  total: number
  productos: { nombre: string; cantidad: number; precio: number }[]
}

export interface Plan {
  id: string
  nombre: string
  precio: number
  periodo: string
  descripcion: string
  caracteristicas: string[]
  isPopular?: boolean
  color?: string
}

export interface Testimonial {
  id: string
  nombre: string
  ciudad: string
  texto: string
  rating: number
  avatarUrl: string
  plan: string
}

export interface Referido {
  id: string
  nombre: string
  email: string
  fecha: string
  estado: 'activo' | 'pendiente' | 'cancelado'
  creditoGenerado: number
}

export interface AdminKPI {
  totalUsuarios: number
  suscripcionesActivas: number
  ingresosMes: number
  pedidosMes: number
  crecimientoUsuarios: number
  crecimientoIngresos: number
}

// ---- PRODUCTS ----
export const productos: Producto[] = [
  {
    id: 'p1',
    slug: 'aceite-esencial-lavanda',
    nombre: 'Aceite Esencial de Lavanda',
    precio: 320,
    categoria: 'aromaterapia',
    stock: 15,
    descripcion: 'Aceite esencial 100% puro de lavanda francesa. Ideal para relajación, aromaterapia y masajes. Ayuda a reducir el estrés y mejora la calidad del sueño.',
    imagenUrl: 'https://picsum.photos/seed/p1/400/400',
    destacado: true,
    beneficios: ['Reduce el estrés', 'Mejora el sueño', 'Alivia tensiones', 'Aroma floral suave'],
  },
  {
    id: 'p2',
    slug: 'difusor-ultrasonico-bamboo',
    nombre: 'Difusor Ultrasónico Bamboo',
    precio: 890,
    categoria: 'aromaterapia',
    stock: 8,
    descripcion: 'Difusor ultrasónico de bambú con luz LED de 7 colores. Silencioso y elegante, perfecto para el hogar u oficina. Incluye temporizador de 1/3/6 horas.',
    imagenUrl: 'https://picsum.photos/seed/p2/400/400',
    destacado: true,
    beneficios: ['Ultra silencioso', 'Luz LED multicolor', 'Temporizador', 'Humidificador'],
  },
  {
    id: 'p3',
    slug: 'serum-vitamina-c',
    nombre: 'Sérum de Vitamina C Iluminador',
    precio: 650,
    categoria: 'skincare',
    stock: 4,
    descripcion: 'Sérum concentrado con vitamina C al 20% + vitamina E y ácido hialurónico. Unifica el tono, reduce manchas y aporta luminosidad a la piel.',
    imagenUrl: 'https://picsum.photos/seed/p3/400/400',
    destacado: true,
    beneficios: ['Unifica el tono', 'Reduce manchas', 'Antioxidante', 'Hidratación profunda'],
  },
  {
    id: 'p4',
    slug: 'crema-hidratante-rosa-mosqueta',
    nombre: 'Crema Hidratante Rosa Mosqueta',
    precio: 480,
    categoria: 'skincare',
    stock: 12,
    descripcion: 'Crema hidratante facial con aceite de rosa mosqueta chilena. Regenera y nutre la piel, reduce líneas finas y manchas de acné.',
    imagenUrl: 'https://picsum.photos/seed/p4/400/400',
    beneficios: ['Regeneradora', 'Anti-manchas', 'Reduce líneas', 'Apta para todo tipo de piel'],
  },
  {
    id: 'p5',
    slug: 'colageno-marino-premium',
    nombre: 'Colágeno Marino Premium',
    precio: 750,
    categoria: 'suplementos',
    stock: 20,
    descripcion: 'Colágeno marino hidrolizado tipo I y III con vitamina C. 5,000 mg por porción. Mejora la salud de piel, cabello, uñas y articulaciones.',
    imagenUrl: 'https://picsum.photos/seed/p5/400/400',
    destacado: true,
    beneficios: ['Piel más firme', 'Uñas fuertes', 'Cabello brillante', 'Articulaciones sanas'],
  },
  {
    id: 'p6',
    slug: 'adaptogenos-ashwagandha',
    nombre: 'Ashwagandha KSM-66 60 cápsulas',
    precio: 420,
    categoria: 'suplementos',
    stock: 0,
    descripcion: 'Ashwagandha de alta potencia KSM-66 con 600mg por cápsula. Reduce el cortisol, mejora la energía, el estado de ánimo y el rendimiento cognitivo.',
    imagenUrl: 'https://picsum.photos/seed/p6/400/400',
    beneficios: ['Reduce el estrés', 'Aumenta energía', 'Mejora el sueño', 'Adaptógeno natural'],
  },
  {
    id: 'p7',
    slug: 'mat-yoga-antideslizante',
    nombre: 'Mat de Yoga Antideslizante 6mm',
    precio: 580,
    categoria: 'yoga',
    stock: 7,
    descripcion: 'Mat de yoga de TPE ecológico, antideslizante, de 6mm de grosor. Ligero y fácil de enrollar. Incluye correa de transporte. Disponible en varios colores.',
    imagenUrl: 'https://picsum.photos/seed/p7/400/400',
    destacado: true,
    beneficios: ['Antideslizante', 'Ecológico TPE', 'Ligero', 'Incluye correa'],
  },
  {
    id: 'p8',
    slug: 'bloques-yoga-corcho',
    nombre: 'Bloques de Yoga de Corcho (2 piezas)',
    precio: 340,
    categoria: 'yoga',
    stock: 3,
    descripcion: 'Set de 2 bloques de yoga de corcho natural. Firmes y duraderos, apoya posturas y mejora la alineación. Material sostenible y antideslizante.',
    imagenUrl: 'https://picsum.photos/seed/p8/400/400',
    beneficios: ['Corcho natural', 'Set de 2', 'Mejora alineación', 'Sostenible'],
  },
  {
    id: 'p9',
    slug: 'aceite-esencial-eucalipto',
    nombre: 'Aceite Esencial de Eucalipto',
    precio: 280,
    categoria: 'aromaterapia',
    stock: 18,
    descripcion: 'Aceite esencial puro de eucalipto globulus. Ideal para descongestionar las vías respiratorias, aromaterapia energizante y limpieza del hogar.',
    imagenUrl: 'https://picsum.photos/seed/p9/400/400',
    beneficios: ['Descongestionante', 'Antimicrobiano', 'Energizante', 'Multi-uso'],
  },
  {
    id: 'p10',
    slug: 'mascarilla-arcilla-kaolin',
    nombre: 'Mascarilla de Arcilla Kaolín',
    precio: 390,
    categoria: 'skincare',
    stock: 5,
    descripcion: 'Mascarilla facial purificante de arcilla kaolín con aloe vera y extracto de pepino. Limpia poros, controla el sebo y suaviza la piel.',
    imagenUrl: 'https://picsum.photos/seed/p10/400/400',
    beneficios: ['Limpia poros', 'Control sebum', 'Con aloe vera', 'Para piel mixta-grasa'],
  },
  {
    id: 'p11',
    slug: 'magnesio-glicinato',
    nombre: 'Magnesio Glicinato 400mg',
    precio: 390,
    categoria: 'suplementos',
    stock: 25,
    descripcion: 'Magnesio glicinato de alta biodisponibilidad, 400mg por cápsula. Relaja músculos, mejora el sueño, alivia la ansiedad y calambres.',
    imagenUrl: 'https://picsum.photos/seed/p11/400/400',
    beneficios: ['Alta biodisponibilidad', 'Relaja músculos', 'Mejora el sueño', 'Reduce ansiedad'],
  },
  {
    id: 'p12',
    slug: 'correa-yoga-algodon',
    nombre: 'Correa de Yoga de Algodón Orgánico',
    precio: 220,
    categoria: 'yoga',
    stock: 30,
    descripcion: 'Correa de yoga de algodón orgánico certificado. Con hebilla metálica de fácil ajuste. Ideal para mejorar la flexibilidad y posturas avanzadas.',
    imagenUrl: 'https://picsum.photos/seed/p12/400/400',
    beneficios: ['Algodón orgánico', 'Hebilla metálica', 'Mejora flexibilidad', 'Lavable'],
  },
]

// ---- USERS ----
export const mockUsers: MockUser[] = [
  {
    id: 'u1',
    nombre: 'Valeria Torres',
    email: 'valeria@email.com',
    rol: 'premium',
    plan: 'mensual',
    activo: true,
    fechaRegistro: '2024-01-15',
    referidosHechos: 3,
    creditoGanado: 450,
    preferencias: { yoga: true, aromaterapia: true, skincare: false },
  },
  {
    id: 'u2',
    nombre: 'Ana Martínez',
    email: 'ana.martinez@email.com',
    rol: 'user',
    plan: '',
    activo: true,
    fechaRegistro: '2024-02-20',
    referidosHechos: 0,
    creditoGanado: 0,
    preferencias: {},
  },
  {
    id: 'u3',
    nombre: 'Carlos López',
    email: 'carlos@email.com',
    rol: 'premium',
    plan: 'trimestral',
    activo: true,
    fechaRegistro: '2023-11-05',
    referidosHechos: 5,
    creditoGanado: 750,
    preferencias: { suplementos: true, yoga: true },
  },
  {
    id: 'u4',
    nombre: 'María González',
    email: 'maria.g@email.com',
    rol: 'premium',
    plan: 'anual',
    activo: false,
    fechaRegistro: '2023-09-01',
    referidosHechos: 2,
    creditoGanado: 300,
    preferencias: { skincare: true, aromaterapia: true },
  },
  {
    id: 'u5',
    nombre: 'Roberto Sánchez',
    email: 'roberto@email.com',
    rol: 'user',
    plan: '',
    activo: true,
    fechaRegistro: '2024-03-10',
    referidosHechos: 1,
    creditoGanado: 150,
    preferencias: { suplementos: true },
  },
]

// ---- ORDERS ----
export const mockOrders: MockOrder[] = [
  {
    id: 'ORD-2024-001',
    fecha: '2024-03-15',
    estado: 'entregado',
    total: 1640,
    productos: [
      { nombre: 'Aceite Esencial de Lavanda', cantidad: 2, precio: 320 },
      { nombre: 'Sérum de Vitamina C Iluminador', cantidad: 1, precio: 650 },
      { nombre: 'Magnesio Glicinato 400mg', cantidad: 1, precio: 390 },
    ],
  },
  {
    id: 'ORD-2024-002',
    fecha: '2024-02-28',
    estado: 'entregado',
    total: 1470,
    productos: [
      { nombre: 'Mat de Yoga Antideslizante 6mm', cantidad: 1, precio: 580 },
      { nombre: 'Colágeno Marino Premium', cantidad: 1, precio: 750 },
      { nombre: 'Correa de Yoga de Algodón Orgánico', cantidad: 1, precio: 220 },
    ],
  },
  {
    id: 'ORD-2024-003',
    fecha: '2024-04-01',
    estado: 'en_camino',
    total: 890,
    productos: [
      { nombre: 'Difusor Ultrasónico Bamboo', cantidad: 1, precio: 890 },
    ],
  },
]

// ---- PLANS ----
export const planes: Plan[] = [
  {
    id: 'mensual',
    nombre: 'Mensual',
    precio: 599,
    periodo: 'mes',
    descripcion: 'Perfecto para comenzar tu viaje de bienestar.',
    color: '#2E6B5E',
    caracteristicas: [
      'Caja curada mensual con 4-6 productos',
      'Acceso a clases de yoga en línea',
      '10% descuento en tienda',
      'Envío gratis a todo México',
      'Soporte vía chat',
    ],
  },
  {
    id: 'trimestral',
    nombre: 'Trimestral',
    precio: 1599,
    periodo: 'trimestre',
    descripcion: 'El favorito de nuestra comunidad. Ahorra 11%.',
    color: '#C4714A',
    isPopular: true,
    caracteristicas: [
      'Caja curada mensual con 5-7 productos',
      'Acceso a todas las clases en vivo',
      '15% descuento en tienda',
      'Envío gratis a todo México',
      'Productos exclusivos para suscriptores',
      'Personalización por preferencias',
      'Soporte prioritario',
    ],
  },
  {
    id: 'anual',
    nombre: 'Anual',
    precio: 5499,
    periodo: 'año',
    descripcion: 'La experiencia completa. Ahorra 23% vs mensual.',
    color: '#1f4a41',
    caracteristicas: [
      'Caja curada mensual con 6-8 productos premium',
      'Acceso ilimitado a todas las clases',
      '20% descuento en tienda',
      'Envío express gratis',
      'Productos exclusivos premium',
      'Consulta nutricional trimestral',
      'Acceso anticipado a nuevos productos',
      'Comunidad privada de bienestar',
      'Soporte VIP 24/7',
    ],
  },
]

// ---- TESTIMONIALS ----
export const testimonials: Testimonial[] = [
  {
    id: 't1',
    nombre: 'Sofía Ramírez',
    ciudad: 'Ciudad de México',
    texto: 'Kiori cambió completamente mi rutina de autocuidado. Cada mes espero mi caja con emoción. Los productos son de una calidad increíble y el servicio al cliente es impecable.',
    rating: 5,
    avatarUrl: 'https://picsum.photos/seed/avatar1/80/80',
    plan: 'Trimestral',
  },
  {
    id: 't2',
    nombre: 'Lucía Hernández',
    ciudad: 'Guadalajara',
    texto: 'Empecé con el plan mensual y ya no puedo vivir sin mis clases de yoga en línea. El sérum de vitamina C que me llegó el mes pasado me ha transformado la piel.',
    rating: 5,
    avatarUrl: 'https://picsum.photos/seed/avatar2/80/80',
    plan: 'Mensual',
  },
  {
    id: 't3',
    nombre: 'Daniela Cruz',
    ciudad: 'Monterrey',
    texto: 'El plan anual es la mejor inversión que he hecho en mi bienestar. Los productos exclusivos son de nivel premium y la consulta nutricional me ayudó mucho.',
    rating: 5,
    avatarUrl: 'https://picsum.photos/seed/avatar3/80/80',
    plan: 'Anual',
  },
]

// ---- REFERRALS ----
export const referidos: Referido[] = [
  {
    id: 'r1',
    nombre: 'Patricia Méndez',
    email: 'patricia@email.com',
    fecha: '2024-02-10',
    estado: 'activo',
    creditoGenerado: 150,
  },
  {
    id: 'r2',
    nombre: 'Laura Jiménez',
    email: 'laura.j@email.com',
    fecha: '2024-01-25',
    estado: 'activo',
    creditoGenerado: 150,
  },
  {
    id: 'r3',
    nombre: 'Carmen Vega',
    email: 'carmen@email.com',
    fecha: '2024-03-05',
    estado: 'pendiente',
    creditoGenerado: 0,
  },
]

// ---- ADMIN KPIS ----
export const adminKPIs: AdminKPI = {
  totalUsuarios: 1248,
  suscripcionesActivas: 847,
  ingresosMes: 508953,
  pedidosMes: 312,
  crecimientoUsuarios: 12.5,
  crecimientoIngresos: 18.3,
}

// ---- CHART DATA ----
export const lineChartData = [
  { mes: 'Oct', ingresos: 380000, usuarios: 950 },
  { mes: 'Nov', ingresos: 420000, usuarios: 1020 },
  { mes: 'Dic', ingresos: 510000, usuarios: 1095 },
  { mes: 'Ene', ingresos: 445000, usuarios: 1130 },
  { mes: 'Feb', ingresos: 478000, usuarios: 1180 },
  { mes: 'Mar', ingresos: 508953, usuarios: 1248 },
]

export const barChartData = [
  { categoria: 'Aromaterapia', ventas: 145 },
  { categoria: 'Skincare', ventas: 98 },
  { categoria: 'Suplementos', ventas: 87 },
  { categoria: 'Yoga', ventas: 62 },
]

export const areaChartData = [
  { mes: 'Oct', mensual: 200000, trimestral: 120000, anual: 60000 },
  { mes: 'Nov', mensual: 220000, trimestral: 135000, anual: 65000 },
  { mes: 'Dic', mensual: 270000, trimestral: 155000, anual: 85000 },
  { mes: 'Ene', mensual: 235000, trimestral: 140000, anual: 70000 },
  { mes: 'Feb', mensual: 250000, trimestral: 148000, anual: 80000 },
  { mes: 'Mar', mensual: 265000, trimestral: 158000, anual: 85953 },
]

export const pieChartData = [
  { name: 'Mensual', value: 412, color: '#2E6B5E' },
  { name: 'Trimestral', value: 298, color: '#C4714A' },
  { name: 'Anual', value: 137, color: '#1f4a41' },
]

export const stackedBarData = [
  { mes: 'Oct', nuevos: 85, renovados: 765, cancelados: 30 },
  { mes: 'Nov', nuevos: 92, renovados: 798, cancelados: 25 },
  { mes: 'Dic', nuevos: 120, renovados: 820, cancelados: 18 },
  { mes: 'Ene', nuevos: 75, renovados: 842, cancelados: 22 },
  { mes: 'Feb', nuevos: 88, renovados: 855, cancelados: 20 },
  { mes: 'Mar', nuevos: 95, renovados: 870, cancelados: 18 },
]
