export const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom']

export const standardSizes = {
  XS: { chest: 32, waist: 26, shoulders: 14.5, length: 38, sleeve: 24, trouserLength: 38 },
  S: { chest: 34, waist: 28, shoulders: 15.5, length: 39, sleeve: 24.5, trouserLength: 39 },
  M: { chest: 36, waist: 30, shoulders: 16.5, length: 40, sleeve: 25, trouserLength: 40 },
  L: { chest: 38, waist: 32, shoulders: 17.5, length: 41, sleeve: 25.5, trouserLength: 41 },
  XL: { chest: 40, waist: 34, shoulders: 18.5, length: 42, sleeve: 26, trouserLength: 42 },
  XXL: { chest: 42, waist: 36, shoulders: 19.5, length: 43, sleeve: 26.5, trouserLength: 43 },
}

// Dress catalog. To add a dress:
//  1. Upload the image to /public/dresses/ folder (JPG, PNG or WEBP)
//  2. Copy one block below, change id, name, image path, price and category
export const dresses = [
  {
    id: 'dress-1',
    name: 'Dress 1',
    image: '/dresses/dress1.jpg',
    price: 15000,
    category: 'formal',
    desc: 'Beautiful formal dress.',
    featured: true,
  },
  {
    id: 'dress-2',
    name: 'Dress 2',
    image: '/dresses/dress2.jpg',
    price: 20000,
    category: 'formal',
    desc: 'Elegant formal wear.',
    featured: true,
  },
  {
    id: 'dress-3',
    name: 'Dress 3',
    image: '/dresses/dress3.jpg',
    price: 12000,
    category: 'casual',
    desc: 'Stylish casual dress.',
    featured: true,
  },
  {
    id: 'dress-4',
    name: 'Dress 4',
    image: '/dresses/dress4.jpg',
    price: 25000,
    category: 'evening',
    desc: 'Gorgeous evening wear.',
    featured: false,
  },
  {
    id: 'dress-5',
    name: 'Dress 5',
    image: '/dresses/dress5.jpeg',
    price: 30000,
    category: 'evening',
    desc: 'Stunning evening ensemble.',
    featured: false,
  },
  {
    id: 'dress-6',
    name: 'Dress 6',
    image: '/dresses/dress6.jpg',
    price: 18000,
    category: 'men',
    desc: 'Classic menswear piece.',
    featured: false,
  },
  {
    id: 'dress-7',
    name: 'Dress 7',
    image: '/dresses/dress7.jpg',
    price: 35000,
    category: 'bridal',
    desc: 'Exquisite bridal collection.',
    featured: false,
  },
  {
    id: 'dress-8',
    name: 'Dress 8',
    image: '/dresses/dress8.jpg',
    price: 42000,
    category: 'bridal',
    desc: 'Premium bridal masterpiece.',
    featured: false,
  },
  {
    id: 'dress-9',
    name: 'Dress 9',
    image: '/dresses/dress9.jpg',
    price: 28000,
    category: 'formal',
    desc: 'Chic formal attire.',
    featured: false,
  },
]
