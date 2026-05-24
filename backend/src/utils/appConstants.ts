// ─── 1. ALL PRODUCT CATEGORIES MASTER LIST ───
export const PRODUCT_CATEGORIES = [
    // Your Existing Backend Categories
    'Veg Pickles',
    'Non-Veg Pickles',
    'Sweets & Hots',
    'Veg Biryanis',
    'Non-Veg Biryanis',
    'Dairy-Items',
    'KiranStore',
    'Rotis & Pulkas',
    'Fresh-Vegetables',
    'Raw-Meat & Fish',
    'Masalas-Powders',

    // New Quick-Commerce Categories (From kitchenkart5.jpg)
    'Paan Corner',
    'Cold Drinks & Juices',
    'Snacks & Munchies',
    'Breakfast & Instant Food',
    'Sweet Tooth',
    'Bakery & Biscuits',
    'Tea, Coffee & Milk Drinks',
    'Sauces & Spreads',
    'Organic & Healthy Living',
    'Baby Care',
    'Pharma & Wellness',
    'Cleaning Essentials',
    'Home & Office',
    'Personal Care',
    'Pet Care'
] as const;

// ─── 2. ALL STORE TYPES ───
export const STORE_TYPES = [
    'Veg-Restaurant',
    'NonVeg-Restaurant',
    'Kirana-Store',
    'Dairy-Items',
    'Sweets-Hots',
    'Vegetables',
    'Meat-Fish',
    'IceCream',
    'Paan-Shop',       // New
    'Pharma-Medical',  // New
    'Pet-Shop'         // New
] as const;

// ─── 3. STORE TO CATEGORY MAP (Which store can sell what) ───
export const STORE_CATEGORY_MAP: Record<string, string[]> = {
    'Veg-Restaurant': ['Veg Biryanis', 'Rotis & Pulkas', 'Sweets & Hots', 'Veg Pickles'],
    
    'NonVeg-Restaurant': ['Non-Veg Biryanis', 'Veg Biryanis', 'Rotis & Pulkas', 'Sweets & Hots', 'Non-Veg Pickles'],
    
    // కిరాణా స్టోర్ లో దాదాపు అన్నీ దొరుకుతాయి కాబట్టి కొత్త కేటగిరీలన్నీ ఇక్కడే మ్యాప్ చేశా బறదర్!
    'Kirana-Store': [
        'KiranStore', 'Dairy-Items', 'Veg Pickles', 'Non-Veg Pickles', 'Masalas-Powders',
        'Cold Drinks & Juices', 'Snacks & Munchies', 'Breakfast & Instant Food', 
        'Bakery & Biscuits', 'Tea, Coffee & Milk Drinks', 'Sauces & Spreads', 
        'Organic & Healthy Living', 'Cleaning Essentials', 'Home & Office', 'Personal Care'
    ],
    
    'Dairy-Items': ['Dairy-Items', 'Sweets & Hots', 'Sweet Tooth'],
    
    'Sweets-Hots': ['Sweets & Hots', 'Veg Pickles', 'Masalas-Powders', 'Sweet Tooth', 'Bakery & Biscuits'],
    
    'Vegetables': ['Fresh-Vegetables', 'KiranStore'],
    
    'Meat-Fish': ['Raw-Meat & Fish', 'Non-Veg Pickles'],
    
    'IceCream': ['Sweets & Hots', 'Sweet Tooth'],

    // కొత్త స్టోర్ల మ్యాపింగ్
    'Paan-Shop': ['Paan Corner', 'Cold Drinks & Juices', 'Snacks & Munchies'],
    'Pharma-Medical': ['Pharma & Wellness', 'Baby Care', 'Personal Care'],
    'Pet-Shop': ['Pet Care']
};