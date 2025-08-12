import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Product, CartItem, Order, Language } from '../types';

interface AppState {
  language: Language;
  cart: CartItem[];
  products: Product[];
  orders: Order[];
  isAdmin: boolean;
}

type AppAction =
  | { type: 'SET_LANGUAGE'; payload: Language }
  | { type: 'ADD_TO_CART'; payload: { product: Product; color: string } }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { productId: string; quantity: number; color: string } }
  | { type: 'CLEAR_CART' }
  | { type: 'ADD_PRODUCT'; payload: Product }
  | { type: 'UPDATE_PRODUCT'; payload: Product }
  | { type: 'DELETE_PRODUCT'; payload: string }
  | { type: 'ADD_ORDER'; payload: Order }
  | { type: 'SET_ADMIN'; payload: boolean }
  | { type: 'LOAD_DATA'; payload: Partial<AppState> };

const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Wool Blanket',
    nameAm: 'የወርቅ ሱሪ ብርድ',
    price: 89.99,
    image: 'https://images.pexels.com/photos/1099816/pexels-photo-1099816.jpeg',
    category: 'blankets',
    colors: ['Red', 'Blue', 'Green', 'Gray'],
    quantity: 25,
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    description: 'Luxurious wool blanket perfect for cold nights',
    descriptionAm: 'ለቀዝቃዛ ምሽቶች ተስማሚ የሆነ የቅንጦት ሱሪ ብርድ'
  },
  {
    id: '2',
    name: 'Persian Style Carpet',
    nameAm: 'የፋርስ ዘይቤ ምንጣፍ',
    price: 299.99,
    image: 'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg',
    category: 'carpets',
    colors: ['Burgundy', 'Navy', 'Gold'],
    quantity: 15,
    isFeatured: true,
    isNewArrival: true,
    isBestSeller: false,
    description: 'Beautiful Persian-style carpet with intricate patterns',
    descriptionAm: 'ውስብስብ ዲዛይኖች ያሉት ውብ የፋርስ ዘይቤ ምንጣፍ'
  },
  {
    id: '3',
    name: 'Smart LED Light Strip',
    nameAm: 'ብልህ LED ብርሃን ሪባን',
    price: 45.99,
    image: 'https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg',
    category: 'home-gadgets',
    colors: ['RGB', 'White', 'Warm White'],
    quantity: 50,
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: true,
    description: 'Smart LED strip with app control and multiple colors',
    descriptionAm: 'በመተግበሪያ የሚቆጣጠር እና ብዙ ቀለሞች ያሉት ብልህ LED ሪባን'
  },
  {
    id: '4',
    name: 'Cotton Throw Blanket',
    nameAm: 'የጥጥ ጥላ ብርድ',
    price: 34.99,
    image: 'https://images.pexels.com/photos/1061640/pexels-photo-1061640.jpeg',
    category: 'blankets',
    colors: ['Beige', 'White', 'Light Blue'],
    quantity: 30,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    description: 'Soft cotton throw perfect for living rooms',
    descriptionAm: 'ለመኖሪያ ቤቶች ተስማሚ የሆነ ለስላሳ የጥጥ ጥላ'
  },
  {
    id: '5',
    name: 'Modern Area Rug',
    nameAm: 'ዘመናዊ የአካባቢ ምንጣፍ',
    price: 129.99,
    image: 'https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg',
    category: 'carpets',
    colors: ['Gray', 'Black', 'Cream'],
    quantity: 20,
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    description: 'Contemporary geometric pattern area rug',
    descriptionAm: 'ዘመናዊ ጂዮሜትሪክ ስርዓተ-ጥለት ያለው የአካባቢ ምንጣፍ'
  },
  {
    id: '6',
    name: 'Wireless Phone Charger',
    nameAm: 'ገመድ-አልባ ስልክ መሞከቻ',
    price: 29.99,
    image: 'https://images.pexels.com/photos/4526095/pexels-photo-4526095.jpeg',
    category: 'home-gadgets',
    colors: ['Black', 'White', 'Silver'],
    quantity: 40,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    description: 'Fast wireless charging pad for smartphones',
    descriptionAm: 'ለስልኮች ፈጣን ገመድ-አልባ መሞከቻ ፓድ'
  }
];

const initialState: AppState = {
  language: 'en',
  cart: [],
  products: initialProducts,
  orders: [],
  isAdmin: false,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_LANGUAGE':
      return { ...state, language: action.payload };
    
    case 'ADD_TO_CART': {
      const existingItem = state.cart.find(
        item => item.product.id === action.payload.product.id && 
                item.selectedColor === action.payload.color
      );
      
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.product.id === action.payload.product.id && 
            item.selectedColor === action.payload.color
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      } else {
        return {
          ...state,
          cart: [...state.cart, {
            product: action.payload.product,
            quantity: 1,
            selectedColor: action.payload.color,
          }],
        };
      }
    }
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => 
          `${item.product.id}-${item.selectedColor}` !== action.payload
        ),
      };
    
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.product.id === action.payload.productId && 
          item.selectedColor === action.payload.color
            ? { ...item, quantity: action.payload.quantity }
            : item
        ).filter(item => item.quantity > 0),
      };
    
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    
    case 'ADD_PRODUCT':
      return {
        ...state,
        products: [...state.products, action.payload],
      };
    
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.id ? action.payload : product
        ),
      };
    
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(product => product.id !== action.payload),
      };
    
    case 'ADD_ORDER':
      return {
        ...state,
        orders: [...state.orders, action.payload],
      };
    
    case 'SET_ADMIN':
      return { ...state, isAdmin: action.payload };
    
    case 'LOAD_DATA':
      return { ...state, ...action.payload };
    
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data from localStorage on mount
  React.useEffect(() => {
    const savedData = localStorage.getItem('gojjoMarketData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        dispatch({ type: 'LOAD_DATA', payload: parsedData });
      } catch (error) {
        console.error('Failed to load saved data:', error);
      }
    }
  }, []);

  // Save data to localStorage whenever state changes
  React.useEffect(() => {
    try {
      localStorage.setItem('gojjoMarketData', JSON.stringify({
        products: state.products,
        orders: state.orders,
        language: state.language,
        isAdmin: state.isAdmin,
      }));
    } catch (error) {
      console.error('Failed to save data to localStorage:', error);
    }
  }, [state.products, state.orders, state.language]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}