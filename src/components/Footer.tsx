import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              {/* <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-yellow-400 rounded-lg flex items-center justify-center"> */}
                <span >
      <img
      src="./uploads/Gojjo-logo2.png" // Change this path to your actual logo file location
      alt="Gojjo Market Logo"
      className="w-21 h-20 object-contain rounded-lg"
    /></span>
              {/* </div> */}
              
            </div>
            <p className="text-gray-400 max-w-md">
              Your trusted destination for premium blankets, beautiful carpets, and innovative home gadgets.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('contact')}</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-purple-400" />
                <span className="text-gray-400">+251 911 123 456</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-purple-400" />
                <span className="text-gray-400">info@gojjomarket.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-purple-400" />
                <span className="text-gray-400">Addis Ababa, Ethiopia</span>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('categories')}</h4>
            <ul className="space-y-2">
              <li>
                <a href="/products?category=blankets" className="text-gray-400 hover:text-white transition-colors">
                  {t('blankets')}
                </a>
              </li>
              <li>
                <a href="/products?category=carpets" className="text-gray-400 hover:text-white transition-colors">
                  {t('carpets')}
                </a>
              </li>
              <li>
                <a href="/products?category=home-gadgets" className="text-gray-400 hover:text-white transition-colors">
                  {t('homeGadgets')}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Gojjo Market. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}