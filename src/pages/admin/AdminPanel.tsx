import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, ShoppingBag, Users, BarChart3, Settings, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { useTranslation } from '../../hooks/useTranslation';
import ManageProducts from './ManageProducts';
import ViewOrders from './ViewOrders';

export default function AdminPanel() {
  const { state, dispatch } = useAppContext();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('products');

  const handleSignOut = () => {
    if (window.confirm('Are you sure you want to sign out?')) {
      dispatch({ type: 'SET_ADMIN', payload: false });
      navigate('/admin/login');
    }
  };

  const tabs = [
    { id: 'products', label: t('manageProducts'), icon: Package },
    { id: 'orders', label: t('viewOrders'), icon: ShoppingBag },
  ];

  const stats = [
    {
      label: 'Total Products',
      value: state.products.length,
      icon: Package,
      color: 'purple',
    },
    {
      label: 'Total Orders',
      value: state.orders.length,
      icon: ShoppingBag,
      color: 'blue',
    },
    {
      label: 'Featured Products',
      value: state.products.filter(p => p.isFeatured).length,
      icon: BarChart3,
      color: 'green',
    },
    {
      label: 'Low Stock Items',
      value: state.products.filter(p => p.quantity < 10).length,
      icon: Users,
      color: 'red',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-gray-900">{t('adminPanel')}</h1>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Settings className="w-5 h-5 text-gray-500" />
                <span className="text-sm text-gray-600">Admin Dashboard</span>
              </div>
              <motion.button
                onClick={handleSignOut}
                className="flex items-center space-x-2 bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-full bg-${stat.color}-100`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-6 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-purple-500 text-purple-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <tab.icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </div>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'products' && <ManageProducts />}
            {activeTab === 'orders' && <ViewOrders />}
          </div>
        </div>
      </div>
    </div>
  );
}