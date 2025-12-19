// Mock data untuk Lux Warkop

export const businessInfo = {
  name: "Lux Warkop",
  tagline: "Tempat Ngopi Santai di Majalengka",
  description: "Kedai kopi dengan suasana outdoor yang nyaman dan santai. Tempat nongkrong favorit untuk menikmati kopi dan kebersamaan.",
  category: "Kedai Kopi / Warung Kopi",
  priceRange: "Rp 1.000 – Rp 25.000",
  rating: 3.8,
  totalReviews: 32,
  phone: "0831-0693-6805",
  whatsapp: "6283106936805",
  address: {
    street: "Jalan Pangeran Muhammad, Cipinang",
    district: "Kec. Rajagaluh",
    regency: "Kabupaten Majalengka",
    province: "Jawa Barat",
    postalCode: "45472"
  },
  operatingHours: {
    days: "Senin – Minggu",
    hours: "10.00 – 00.00"
  },
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.5!2d108.2!3d-6.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNDgnMDAuMCJTIDEwOMKwMTInMDAuMCJF!5e0!3m2!1sen!2sid!4v1234567890"
};

export const menuItems = {
  kopi: [
    { id: 1, name: "Kopi Hitam", price: 5000, description: "Kopi tubruk klasik" },
    { id: 2, name: "Kopi Susu", price: 8000, description: "Kopi dengan susu kental manis" },
    { id: 3, name: "Kopi Gula Aren", price: 10000, description: "Kopi dengan gula aren asli" },
    { id: 4, name: "Es Kopi Susu", price: 12000, description: "Kopi susu dingin menyegarkan" },
    { id: 5, name: "Kopi Jahe", price: 8000, description: "Kopi dengan jahe hangat" }
  ],
  minuman: [
    { id: 6, name: "Teh Manis", price: 3000, description: "Teh hangat manis" },
    { id: 7, name: "Es Teh Manis", price: 5000, description: "Teh manis dingin" },
    { id: 8, name: "Jeruk Hangat", price: 5000, description: "Jeruk peras hangat" },
    { id: 9, name: "Es Jeruk", price: 7000, description: "Jeruk peras dingin" },
    { id: 10, name: "Susu Coklat", price: 8000, description: "Susu coklat hangat/dingin" },
    { id: 11, name: "Air Mineral", price: 3000, description: "Air mineral botol" }
  ],
  snack: [
    { id: 12, name: "Gorengan", price: 1000, description: "Berbagai gorengan (per buah)" },
    { id: 13, name: "Mie Instan", price: 8000, description: "Mie instan rebus/goreng" },
    { id: 14, name: "Roti Bakar", price: 10000, description: "Roti bakar berbagai topping" },
    { id: 15, name: "Pisang Goreng", price: 5000, description: "Pisang goreng crispy" },
    { id: 16, name: "Kentang Goreng", price: 12000, description: "French fries crispy" },
    { id: 17, name: "Nasi Goreng", price: 15000, description: "Nasi goreng spesial" }
  ]
};

export const galleryImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1678529983234-05ebdab68cd1?w=600&h=400&fit=crop",
    alt: "Suasana outdoor Lux Warkop",
    category: "suasana"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1703042200709-23afbb342e52?w=600&h=400&fit=crop",
    alt: "Meja dan kursi kayu outdoor",
    category: "tempat"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1605270160718-6acbc5a2a3d0?w=600&h=400&fit=crop",
    alt: "Kopi dalam mug enamel merah",
    category: "minuman"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1589212228944-84c5d1c475ae?w=600&h=400&fit=crop",
    alt: "Kopi hangat di meja kayu",
    category: "minuman"
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1631913240885-431c7308af3d?w=600&h=400&fit=crop",
    alt: "Area duduk outdoor",
    category: "tempat"
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1670950444753-805b4fb5a00e?w=600&h=400&fit=crop",
    alt: "Proses seduh kopi",
    category: "minuman"
  }
];

export const aboutContent = {
  title: "Tentang Lux Warkop",
  story: "Lux Warkop hadir sebagai tempat nongkrong yang nyaman dan affordable di Majalengka. Dengan konsep outdoor yang natural dan suasana yang santai, kami menyediakan ruang untuk berkumpul bersama teman, keluarga, atau sekadar menikmati secangkir kopi sendiri.",
  values: [
    {
      title: "Kenyamanan",
      description: "Suasana outdoor dengan pepohonan rindang dan udara segar"
    },
    {
      title: "Harga Terjangkau",
      description: "Menu dengan harga yang ramah di kantong semua kalangan"
    },
    {
      title: "Kebersamaan",
      description: "Tempat berkumpul dan bersosialisasi yang nyaman"
    }
  ]
};

export const features = [
  {
    id: 1,
    title: "Outdoor Seating",
    description: "Nikmati udara segar dengan area duduk outdoor yang luas"
  },
  {
    id: 2,
    title: "Harga Terjangkau",
    description: "Mulai dari Rp 1.000 saja untuk gorengan"
  },
  {
    id: 3,
    title: "Buka Setiap Hari",
    description: "Melayani Anda dari jam 10 pagi hingga tengah malam"
  },
  {
    id: 4,
    title: "Lokasi Strategis",
    description: "Mudah dijangkau di Jalan Pangeran Muhammad, Cipinang"
  }
];
