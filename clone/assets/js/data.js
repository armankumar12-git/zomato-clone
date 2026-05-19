// Mock Data for Zomato - Localized to India
const restaurants = [
    {
        id: 'r1',
        name: 'Moti Mahal Delux',
        route: 'Route A',
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        rating: 4.8,
        time: '35-45 min',
        categories: ['North Indian', 'Curry', 'Non-veg'],
        tags: ['Butter Chicken', 'Naan']
    },
    {
        id: 'r2',
        name: 'Rajdhani Thali',
        route: 'Route A',
        image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        rating: 4.6,
        time: '30-40 min',
        categories: ['Rajasthani', 'Gujarati', 'Veg'],
        tags: ['Thali', 'Dhokla']
    },
    {
        id: 'r3',
        name: 'Saravana Bhavan',
        route: 'Route A',
        image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        rating: 4.9,
        time: '20-30 min',
        categories: ['South Indian', 'Healthy', 'Veg'],
        tags: ['Dosa', 'Idli']
    },
    {
        id: 'r4',
        name: 'Biryani Blues',
        route: 'Route A',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        rating: 4.7,
        time: '40-50 min',
        categories: ['Hyderabadi', 'Mughlai', 'Non-veg'],
        tags: ['Biryani', 'Kebab']
    },
    {
        id: 'r5',
        name: 'Bikanervala',
        route: 'Route A',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        rating: 4.5,
        time: '15-25 min',
        categories: ['Street Food', 'Snacks', 'Veg'],
        tags: ['Samosa', 'Chole Bhature']
    },
    {
        id: 'r6',
        name: 'Oh! Calcutta',
        route: 'Route A',
        image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        rating: 4.6,
        time: '45-55 min',
        categories: ['Bengali', 'Seafood', 'Non-veg'],
        tags: ['Fish', 'Curry']
    },
    {
        id: 'r7',
        name: 'Karim\'s',
        route: 'Route B',
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        rating: 4.9,
        time: '40-50 min',
        categories: ['Mughlai', 'Non-veg'],
        tags: ['Mutton', 'Korma']
    },
    {
        id: 'r8',
        name: 'Pind Balluchi',
        route: 'Route B',
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        rating: 4.4,
        time: '35-45 min',
        categories: ['Punjabi', 'Veg'],
        tags: ['Paneer Tikka', 'Lassi']
    },
    {
        id: 'r9',
        name: 'Haldiram\'s',
        route: 'Route B',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        rating: 4.8,
        time: '15-20 min',
        categories: ['Desserts', 'Snacks', 'Veg'],
        tags: ['Sweets', 'Namkeen']
    },
    {
        id: 'r10',
        name: 'Bawarchi',
        route: 'Route B',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        rating: 4.5,
        time: '25-35 min',
        categories: ['Andhra', 'Spicy', 'Non-veg'],
        tags: ['Chicken 65', 'Biryani']
    },
    {
        id: 'r11',
        name: 'Sankalp',
        route: 'Route B',
        image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        rating: 4.6,
        time: '25-35 min',
        categories: ['South Indian', 'Veg'],
        tags: ['Vada', 'Uttapam']
    },
    {
        id: 'r12',
        name: 'Barbeque Nation',
        route: 'Route B',
        image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        rating: 4.7,
        time: '50-60 min',
        categories: ['Continental', 'Grill', 'Non-veg'],
        tags: ['Tandoori', 'BBQ']
    }
];

const menuItems = {
    'r1': [
        { id: 'm1_1', name: 'Butter Chicken', price: 350.00, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Non-veg', desc: 'Creamy and rich tomato-based chicken curry.' },
        { id: 'm1_2', name: 'Dal Makhani', price: 220.00, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Veg', desc: 'Slow-cooked black lentils with butter and cream.' },
        { id: 'm1_3', name: 'Garlic Naan', price: 60.00, image: 'https://images.unsplash.com/photo-1605963952758-c0fb8d4eecbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Veg', desc: 'Soft and buttery Indian flatbread topped with garlic.' }
    ],
    'r2': [
        { id: 'm2_1', name: 'Special Rajdhani Thali', price: 450.00, image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Veg', desc: 'An unlimited authentic spread of Gujarati and Rajasthani delicacies.' },
        { id: 'm2_2', name: 'Khaman Dhokla', price: 120.00, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Veg', desc: 'Steamed chickpea cake tempered with mustard seeds.' }
    ],
    'r3': [
        { id: 'm3_1', name: 'Masala Dosa', price: 180.00, image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Veg', desc: 'Crispy rice crepe filled with spiced potato mash.' },
        { id: 'm3_2', name: 'Idli Sambar', price: 100.00, image: 'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Veg', desc: 'Steamed rice cakes served with aromatic lentil soup.' }
    ],
    'r4': [
        { id: 'm4_1', name: 'Hyderabadi Chicken Biryani', price: 320.00, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Non-veg', desc: 'Fragrant basmati rice layered with marinated chicken and spices.' },
        { id: 'm4_2', name: 'Mutton Seekh Kebab', price: 400.00, image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Non-veg', desc: 'Minced lamb mixed with spices and grilled to perfection.' }
    ],
    'r5': [
        { id: 'm5_1', name: 'Chole Bhature', price: 160.00, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Veg', desc: 'Spicy chickpea curry served with deep-fried bread.' },
        { id: 'm5_2', name: 'Punjabi Samosa', price: 50.00, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Veg', desc: 'Crispy pastry filled with spiced potatoes and peas.' }
    ],
    'r6': [
        { id: 'm6_1', name: 'Kosha Mangsho', price: 480.00, image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Non-veg', desc: 'Slow-cooked spicy Bengali mutton curry.' },
        { id: 'm6_2', name: 'Rui Macher Jhol', price: 350.00, image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Non-veg', desc: 'Traditional Bengali fish curry with potatoes.' }
    ],
    'r7': [
        { id: 'm7_1', name: 'Mutton Korma', price: 500.00, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Non-veg', desc: 'Rich and hearty Mughlai lamb curry with nuts and yogurt.' },
        { id: 'm7_2', name: 'Khamiri Roti', price: 40.00, image: 'https://images.unsplash.com/photo-1605963952758-c0fb8d4eecbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Veg', desc: 'Soft and spongy traditional Mughal bread.' }
    ],
    'r8': [
        { id: 'm8_1', name: 'Paneer Tikka Masala', price: 280.00, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Veg', desc: 'Charcoal grilled cottage cheese in a thick spicy gravy.' },
        { id: 'm8_2', name: 'Patiala Lassi', price: 90.00, image: 'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Veg', desc: 'Thick, sweet yogurt drink topped with malai.' }
    ],
    'r9': [
        { id: 'm9_1', name: 'Gulab Jamun (2 pcs)', price: 70.00, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Veg', desc: 'Deep-fried milk dumplings soaked in cardamom sugar syrup.' },
        { id: 'm9_2', name: 'Raj Kachori', price: 140.00, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Veg', desc: 'Crispy sphere stuffed with sprouts, yogurt, and chutneys.' }
    ],
    'r10': [
        { id: 'm10_1', name: 'Andhra Chilli Chicken', price: 310.00, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Non-veg', desc: 'Spicy dry fiery chicken preparation from Andhra.' }
    ],
    'r11': [
        { id: 'm11_1', name: 'Onion Rava Dosa', price: 160.00, image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Veg', desc: 'Thin and extremely crispy semolina crepe filled with onions.' }
    ],
    'r12': [
        { id: 'm12_1', name: 'Tandoori Chicken (Half)', price: 380.00, image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Non-veg', desc: 'Chicken marinated in yogurt and spices, roasted in tandoor.' },
        { id: 'm12_2', name: 'Mustard Garlic Prawns', price: 490.00, image: 'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80', type: 'Non-veg', desc: 'Premium prawns grilled with robust mustard flavor.' }
    ]
};

// Available categories for filter
const categoryFilters = ['All', 'North Indian', 'South Indian', 'Mughlai', 'Street Food', 'Snacks', 'Bengali', 'Hyderabadi', 'Punjabi', 'Desserts', 'Veg', 'Non-veg'];
