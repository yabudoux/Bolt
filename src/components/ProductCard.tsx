import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star } from 'lucide-react';
import { Product } from '../types';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from '../hooks/useTranslation';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { state, dispatch } = useAppContext();
  const { t, language } = useTranslation();
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = () => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: { product, color: selectedColor },
    });
  };

  const productName = language === 'am' ? product.nameAm : product.name;
  const productDescription = language === 'am' ? product.descriptionAm : product.description;

  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg overflow-hidden group cursor-pointer"
      whileHover={{ y: -5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      transition={{ duration: 0.3 }}
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={productName}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isFeatured && (
            <span className="bg-purple-500 text-white px-2 py-1 text-xs rounded-full">
              Featured
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-yellow-400 text-purple-900 px-2 py-1 text-xs rounded-full">
              New
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-green-500 text-white px-2 py-1 text-xs rounded-full">
              Best Seller
            </span>
          )}
        </div>
        
        <motion.div
          className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
        >
          <motion.button
            onClick={handleAddToCart}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-purple-700 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>{t('addToCart')}</span>
          </motion.button>
        </motion.div>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{productName}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{productDescription}</p>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-purple-600">
            ${product.price.toFixed(2)}
          </span>
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            ))}
            <span className="text-gray-500 text-sm ml-1">(4.8)</span>
          </div>
        </div>

        <div className="mb-3">
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            {t('selectColor')}:
          </label>
          <div className="flex space-x-2">
            {product.colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                  selectedColor === color
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-purple-600'
                }`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className={`text-sm ${product.quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {product.quantity > 0 ? t('inStock') : t('outOfStock')} ({product.quantity})
          </span>
          <motion.button
            onClick={handleAddToCart}
            disabled={product.quantity === 0}
            className="bg-yellow-400 text-purple-900 px-4 py-2 rounded-lg font-medium hover:bg-yellow-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ShoppingCart className="w-4 h-4 inline mr-2" />
            {t('addToCart')}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}