import { useAppContext } from '../context/AppContext';

const translations = {
  en: {
    // Navigation
    home: 'Home',
    aboutUs: 'About Us',
    contact: 'Contact',
    products: 'Products',
    cart: 'Cart',
    admin: 'Admin',
    
    // Homepage
    welcomeToGojjo: 'Welcome to Gojjo Market',
    qualityProductsForYourHome: 'Quality Products for Your Home',
    shopNow: 'Shop Now',
    featuredProducts: 'Featured Products',
    bestSellers: 'Best Sellers',
    newArrivals: 'New Arrivals',
    categories: 'Shop by Categories',
    blankets: 'Blankets',
    carpets: 'Carpets',
    homeGadgets: 'Home Gadgets',
    
    // Product
    addToCart: 'Add to Cart',
    selectColor: 'Select Color',
    price: 'Price',
    inStock: 'In Stock',
    outOfStock: 'Out of Stock',
    
    // Cart
    yourCart: 'Your Cart',
    cartEmpty: 'Your cart is empty',
    continueShopping: 'Continue Shopping',
    proceedToOrder: 'Proceed to Order',
    removeFromCart: 'Remove from Cart',
    quantity: 'Quantity',
    total: 'Total',
    
    // Order Form
    orderForm: 'Order Form',
    fullName: 'Full Name',
    address: 'Address',
    phoneNumber: 'Phone Number',
    additionalNotes: 'Additional Notes',
    placeOrder: 'Place Order',
    orderPlaced: 'Order placed successfully!',
    
    // About
    aboutUsTitle: 'About Gojjo Market',
    aboutUsContent: 'Gojjo Market is your trusted destination for quality home products. We specialize in premium blankets, beautiful carpets, and innovative home gadgets that enhance your living experience.',
    
    // Contact
    contactUs: 'Contact Us',
    getInTouch: 'Get in Touch',
    
    // Admin
    adminPanel: 'Admin Panel',
    manageProducts: 'Manage Products',
    viewOrders: 'View Orders',
    addNewProduct: 'Add New Product',
    productName: 'Product Name',
    productNameAmharic: 'Product Name (Amharic)',
    category: 'Category',
    description: 'Description',
    descriptionAmharic: 'Description (Amharic)',
    imageUrl: 'Image URL',
    colors: 'Colors (comma separated)',
    stockQuantity: 'Stock Quantity',
    isFeatured: 'Featured Product',
    isNewArrival: 'New Arrival',
    isBestSeller: 'Best Seller',
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    orders: 'Orders',
    customer: 'Customer',
    orderDate: 'Order Date',
    orderItems: 'Order Items',
    customerInfo: 'Customer Information',
    
    // Search & Filter
    searchProducts: 'Search products...',
    allCategories: 'All Categories',
    filterBy: 'Filter by',
    sortBy: 'Sort by',
    priceAsc: 'Price: Low to High',
    priceDesc: 'Price: High to Low',
    nameAsc: 'Name: A to Z',
    nameDesc: 'Name: Z to A',
  },
  am: {
    // Navigation
    home: 'ቤት',
    aboutUs: 'ስለ እኛ',
    contact: 'አገናኝ',
    products: 'ምርቶች',
    cart: 'ጋሪ',
    admin: 'አስተዳዳሪ',
    
    // Homepage
    welcomeToGojjo: 'እንኳን ወደ ጎጆ ገበያ በደህና መጡ',
    qualityProductsForYourHome: 'ለቤትዎ ጥራት ያላቸው ምርቶች',
    shopNow: 'አሁን ይግዙ',
    featuredProducts: 'የተመረጡ ምርቶች',
    bestSellers: 'ምርጥ ሻጮች',
    newArrivals: 'አዲስ መምጫዎች',
    categories: 'በምድብ ይግዙ',
    blankets: 'ብርድ አበባዎች',
    carpets: 'ምንጣፎች',
    homeGadgets: 'የቤት መሳሪያዎች',
    
    // Product
    addToCart: 'ወደ ጋሪ ጨምር',
    selectColor: 'ቀለም ምረጥ',
    price: 'ዋጋ',
    inStock: 'በመጋዘን ውስጥ',
    outOfStock: 'ከመጋዘን ውጭ',
    
    // Cart
    yourCart: 'የእርስዎ ጋሪ',
    cartEmpty: 'ጋሪዎ ባዶ ነው',
    continueShopping: 'ግዢን ይቀጥሉ',
    proceedToOrder: 'ወደ ትዕዛዝ ይቀጥሉ',
    removeFromCart: 'ከጋሪ ያስወግዱ',
    quantity: 'መጠን',
    total: 'ድምር',
    
    // Order Form
    orderForm: 'የትዕዛዝ ቅጽ',
    fullName: 'ሙሉ ስም',
    address: 'አድራሻ',
    phoneNumber: 'ስልክ ቁጥር',
    additionalNotes: 'ተጨማሪ ማስታወሻዎች',
    placeOrder: 'ትዕዛዝ ያድርጉ',
    orderPlaced: 'ትዕዛዝ በተሳካ ሁኔታ ተደርጓል!',
    
    // About
    aboutUsTitle: 'ስለ ጎጆ ገበያ',
    aboutUsContent: 'ጎጆ ገበያ ለጥራት ያላቸው የቤት ውስጥ ምርቶች የታመነ መድረሻዎ ነው። እኛ በፕሪሚየም ብርድ አበባዎች፣ ቆንጆ ምንጣፎች እና የመኖሪያ ልምድዎን የሚያሻሽሉ ፈጠራ ቤት መሳሪያዎች ልዩ ነን።',
    
    // Contact
    contactUs: 'ያግኙን',
    getInTouch: 'ያነጋግሩን',
    
    // Admin
    adminPanel: 'የአስተዳዳሪ ፓነል',
    manageProducts: 'ምርቶችን አስተዳድር',
    viewOrders: 'ትዕዛዞችን ይመልከቱ',
    addNewProduct: 'አዲስ ምርት ጨምር',
    productName: 'የምርት ስም',
    productNameAmharic: 'የምርት ስም (አማርኛ)',
    category: 'ምድብ',
    description: 'መግለጫ',
    descriptionAmharic: 'መግለጫ (አማርኛ)',
    imageUrl: 'የምስል URL',
    colors: 'ቀለሞች (በኮማ የተለዩ)',
    stockQuantity: 'የመጋዘን መጠን',
    isFeatured: 'የተመረጠ ምርት',
    isNewArrival: 'አዲስ መምጫ',
    isBestSeller: 'ምርጥ ሻጭ',
    save: 'ያስቀምጡ',
    edit: 'አርትእ',
    delete: 'ሰርዝ',
    orders: 'ትዕዛዞች',
    customer: 'ደንበኛ',
    orderDate: 'የትዕዛዝ ቀን',
    orderItems: 'የትዕዛዝ ንጥሎች',
    customerInfo: 'የደንበኛ መረጃ',
    
    // Search & Filter
    searchProducts: 'ምርቶችን ይፈልጉ...',
    allCategories: 'ሁሉም ምድቦች',
    filterBy: 'በዚህ ያጣሩ',
    sortBy: 'በዚህ ይመደቡ',
    priceAsc: 'ዋጋ: ዝቅተኛ ወደ ከፍተኛ',
    priceDesc: 'ዋጋ: ከፍተኛ ወደ ዝቅተኛ',
    nameAsc: 'ስም: ሀ ወደ ፐ',
    nameDesc: 'ስም: ፐ ወደ ሀ',
  },
};

export function useTranslation() {
  const { state } = useAppContext();
  
  const t = (key: keyof typeof translations.en): string => {
    return translations[state.language][key] || key;
  };

  return { t, language: state.language };
}