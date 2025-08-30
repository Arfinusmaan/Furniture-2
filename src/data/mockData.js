export const mockCategories = [
  {
    id: '1',
    name: 'Beds',
    description: 'Comfortable and stylish beds for every bedroom',
    image: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=800',
    slug: 'beds'
  },
  {
    id: '2',
    name: 'Mattresses',
    description: 'Premium mattresses for the perfect night\'s sleep',
    image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
    slug: 'mattresses'
  },
  {
    id: '3',
    name: 'Pillows',
    description: 'Soft and supportive pillows for ultimate comfort',
    image: 'https://images.pexels.com/photos/1034584/pexels-photo-1034584.jpeg?auto=compress&cs=tinysrgb&w=800',
    slug: 'pillows'
  },
  {
    id: '4',
    name: 'Living Room',
    description: 'Modern sofas, chairs, and living room furniture',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    slug: 'living-room'
  },
  {
    id: '5',
    name: 'Dining Room',
    description: 'Elegant dining tables and chairs',
    image: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800',
    slug: 'dining-room'
  },
  {
    id: '6',
    name: 'Storage',
    description: 'Wardrobes, dressers, and storage solutions',
    image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800',
    slug: 'storage'
  }
];

export const mockProducts = [
  // Beds
  {
    id: '1',
    name: 'Modern Platform Bed',
    description: 'Sleek and minimalist platform bed with a low profile design. Perfect for contemporary bedrooms.',
    price: 899,
    originalPrice: 1299,
    image: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    categoryId: '1',
    category: 'Beds',
    rating: 4.8,
    reviewCount: 124,
    inStock: true,
    featured: true,
    specifications: {
      'Material': 'Solid Wood',
      'Size': 'Queen',
      'Color': 'Natural Oak',
      'Weight': '85 lbs',
      'Assembly Required': 'Yes'
    }
  },
  {
    id: '2',
    name: 'Luxury Memory Foam Mattress',
    description: 'Premium memory foam mattress with cooling gel technology for optimal comfort and temperature regulation.',
    price: 1299,
    originalPrice: 1799,
    image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    categoryId: '2',
    category: 'Mattresses',
    rating: 4.9,
    reviewCount: 89,
    inStock: true,
    featured: true,
    specifications: {
      'Type': 'Memory Foam',
      'Firmness': 'Medium-Firm',
      'Thickness': '12 inches',
      'Size': 'Queen',
      'Warranty': '10 years'
    }
  },
  {
    id: '3',
    name: 'Ergonomic Down Pillow Set',
    description: 'Set of 2 premium down pillows with ergonomic design for perfect neck and head support.',
    price: 149,
    originalPrice: 199,
    image: 'https://images.pexels.com/photos/1034584/pexels-photo-1034584.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1034584/pexels-photo-1034584.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    categoryId: '3',
    category: 'Pillows',
    rating: 4.7,
    reviewCount: 156,
    inStock: true,
    featured: false,
    specifications: {
      'Fill': '90% Down, 10% Feathers',
      'Size': 'Standard',
      'Thread Count': '300',
      'Hypoallergenic': 'Yes',
      'Quantity': '2 Pillows'
    }
  },
  {
    id: '4',
    name: 'Sectional Sofa',
    description: 'Spacious L-shaped sectional sofa with premium fabric upholstery and deep cushions.',
    price: 2499,
    originalPrice: 3199,
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    categoryId: '4',
    category: 'Living Room',
    rating: 4.6,
    reviewCount: 73,
    inStock: true,
    featured: true,
    specifications: {
      'Seating Capacity': '6 People',
      'Material': 'Premium Fabric',
      'Frame': 'Hardwood',
      'Dimensions': '120" x 85" x 35"',
      'Color': 'Charcoal Gray'
    }
  },
  {
    id: '5',
    name: 'Dining Table Set',
    description: 'Elegant 6-seat dining table set with solid wood construction and modern design.',
    price: 1899,
    originalPrice: 2399,
    image: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    categoryId: '5',
    category: 'Dining Room',
    rating: 4.8,
    reviewCount: 92,
    inStock: true,
    featured: false,
    specifications: {
      'Seats': '6 People',
      'Material': 'Solid Oak',
      'Table Dimensions': '72" x 36" x 30"',
      'Chair Material': 'Upholstered Fabric',
      'Style': 'Modern Farmhouse'
    }
  },
  {
    id: '6',
    name: 'Wardrobe Cabinet',
    description: 'Spacious wardrobe with multiple compartments, hanging space, and soft-close doors.',
    price: 1599,
    originalPrice: 1999,
    image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    categoryId: '6',
    category: 'Storage',
    rating: 4.5,
    reviewCount: 67,
    inStock: true,
    featured: false,
    specifications: {
      'Doors': '3 Doors',
      'Material': 'Engineered Wood',
      'Dimensions': '71" x 24" x 79"',
      'Interior': 'Hanging Rod + Shelves',
      'Color': 'White Oak'
    }
  }
];

export const mockReviews = [
  {
    id: '1',
    productId: '1',
    userName: 'Sarah Johnson',
    rating: 5,
    title: 'Absolutely love this bed!',
    content: 'The quality is exceptional and it looks exactly as pictured. Assembly was straightforward and the bed feels very sturdy.',
    createdAt: '2024-01-15T10:30:00Z',
    verified: true
  },
  {
    id: '2',
    productId: '1',
    userName: 'Mike Chen',
    rating: 4,
    title: 'Great value for money',
    content: 'Good quality bed frame. The only minor issue is that some of the pre-drilled holes were slightly off, but nothing major.',
    createdAt: '2024-01-10T14:45:00Z',
    verified: true
  },
  {
    id: '3',
    productId: '2',
    userName: 'Emily Davis',
    rating: 5,
    title: 'Best sleep I\'ve had in years!',
    content: 'This mattress is incredible. The memory foam contours perfectly to my body and I no longer wake up with back pain.',
    createdAt: '2024-01-20T09:15:00Z',
    verified: true
  },
  {
    id: '4',
    productId: '3',
    userName: 'David Wilson',
    rating: 5,
    title: 'Perfect pillows',
    content: 'These pillows are the perfect balance of soft and supportive. Great quality and excellent value for a set of two.',
    createdAt: '2024-01-18T16:20:00Z',
    verified: true
  }
];