import { MenuItem, Review } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'fav-1',
    name: 'Cheezy Peri Peri Bread Omelette',
    description: 'Soft bread toast layered with fluffy, spicy peri-peri eggs, loaded with melted cheddar cheese and fresh herbs.',
    category: 'food',
    price: 180,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
    popular: true,
    options: [
      {
        name: 'Spiciness',
        choices: ['Mild', 'Medium', 'Extra Hot'],
      },
      {
        name: 'Extra Toppings',
        choices: ['None', 'Extra Cheese (+₹30)', 'Add Mushrooms (+₹40)'],
      }
    ]
  },
  {
    id: 'fav-2',
    name: 'Arrabiata Pasta',
    description: 'Bursting with flavour. Penne pasta tossed in a rich, slow-simmered spicy tomato-garlic sauce, finished with fresh basil and parmesan.',
    category: 'food',
    price: 240,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    popular: true,
    options: [
      {
        name: 'Pasta Type',
        choices: ['Penne', 'Spaghetti', 'Gluten-Free Penne (+₹40)'],
      },
      {
        name: 'Add-ons',
        choices: ['None', 'Extra Cheese (+₹30)', 'Grilled Veggies (+₹40)'],
      }
    ]
  },
  {
    id: 'fav-3',
    name: 'Lemon Pepper Tea',
    description: 'A light, refreshing brewed black tea infused with fresh lemon juice and a warm, soothing kick of ground black pepper.',
    category: 'beverage',
    price: 90,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80',
    popular: true,
    options: [
      {
        name: 'Sweetness',
        choices: ['Regular Sugar', 'Honey (+₹15)', 'No Sugar'],
      },
      {
        name: 'Serve',
        choices: ['Warm & Comforting', 'Iced & Refreshing'],
      }
    ]
  },
  {
    id: 'fav-4',
    name: 'Mango Milkshake with Club Sandwich',
    description: 'The ultimate comforting duo! Rich, creamy Alphonso mango milkshake paired with our classic layered toasted club sandwich.',
    category: 'food',
    price: 290,
    image: 'https://images.unsplash.com/photo-1626803775151-61d756612f97?auto=format&fit=crop&w=600&q=80',
    popular: true,
    options: [
      {
        name: 'Milk Type',
        choices: ['Full Cream Milk', 'Oat Milk (+₹40)', 'Almond Milk (+₹40)'],
      },
      {
        name: 'Sandwich Base',
        choices: ['Toasted White Bread', 'Whole Wheat Bread', 'Artisanal Sourdough (+₹30)'],
      }
    ]
  },
  {
    id: 'item-5',
    name: 'Traditional Filter Coffee',
    description: 'Classic strong South Indian chicory-blend filter coffee, frothed to perfection with hot milk.',
    category: 'beverage',
    price: 80,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    popular: false,
    options: [
      {
        name: 'Sweetness',
        choices: ['Medium Sweet', 'Strong & No Sugar', 'Extra Sweet'],
      }
    ]
  },
  {
    id: 'item-6',
    name: 'Garlic Sourdough Toasts',
    description: 'Thick slices of fresh sourdough rubbed with roasted garlic, drenched in warm herb butter and sea salt.',
    category: 'food',
    price: 150,
    image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=600&q=80',
    popular: false,
  },
  {
    id: 'item-7',
    name: 'Fudgy Warm Chocolate Brownie',
    description: 'Dense, gooey cocoa brownie studded with chocolate chunks, served warm. Perfect with black tea or coffee.',
    category: 'food',
    price: 130,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    popular: false,
  },
  {
    id: 'item-8',
    name: 'Cold Brew with Tonic',
    description: 'Slow-steeped cold brew coffee served over ice with crisp tonic water and a twist of orange peel.',
    category: 'beverage',
    price: 160,
    image: 'https://images.unsplash.com/photo-1513530534585-c7b1394c6d51?auto=format&fit=crop&w=600&q=80',
    popular: false,
  }
];

export const CAFE_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Karthik S.',
    rating: 5,
    text: 'Cafe Baha is our absolute favorite weekend spot. The Peri Peri Bread Omelette is spectacular, and it is so welcoming to bring our puppy along. A true neighborhood gem!',
    date: '2 days ago'
  },
  {
    id: 'rev-2',
    author: 'Meera Nair',
    rating: 5,
    text: 'Tucked inside Hiranandani, it is incredibly quiet and peaceful. Excellent Arrabiata pasta, genuinely bursting with flavors. Perfect place to sit with a laptop and work.',
    date: '1 week ago'
  },
  {
    id: 'rev-3',
    author: 'Rahul R.',
    rating: 4.8,
    text: 'Simple, fresh food and incredibly polite staff. The Lemon Pepper Tea has this amazing kick that cures any slow morning. Very homey vibe!',
    date: '3 days ago'
  }
];
