
import React, { useState } from 'react';
import PageWrapper from '../components/PageWrapper';
import { MOCK_ORDERS } from '../constants';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';

type Tab = 'profile' | 'orders' | 'wishlist' | 'login';

const AccountPage: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>(isLoggedIn ? 'profile' : 'login');
  const [isLoginView, setIsLoginView] = useState(true);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
    setActiveTab('profile');
  };
  
  const handleLogout = () => {
      setIsLoggedIn(false);
      setActiveTab('login');
  }

  const renderContent = () => {
    if (!isLoggedIn) {
      return (
        <div className="max-w-md mx-auto bg-brand-secondary p-8 border border-brand-accent">
          <div className="flex border-b border-brand-accent mb-6">
            <button onClick={() => setIsLoginView(true)} className={`flex-1 py-2 text-lg font-bold uppercase tracking-wider ${isLoginView ? 'text-brand-primary border-b-2 border-brand-primary' : 'text-gray-400'}`}>Login</button>
            <button onClick={() => setIsLoginView(false)} className={`flex-1 py-2 text-lg font-bold uppercase tracking-wider ${!isLoginView ? 'text-brand-primary border-b-2 border-brand-primary' : 'text-gray-400'}`}>Register</button>
          </div>
          <form onSubmit={handleLogin}>
            {isLoginView ? (
              <>
                <input type="email" placeholder="Email" required className="w-full bg-brand-accent p-3 mb-4 text-white border border-transparent focus:border-brand-primary outline-none" />
                <input type="password" placeholder="Password" required className="w-full bg-brand-accent p-3 mb-4 text-white border border-transparent focus:border-brand-primary outline-none" />
              </>
            ) : (
              <>
                <input type="text" placeholder="Full Name" required className="w-full bg-brand-accent p-3 mb-4 text-white border border-transparent focus:border-brand-primary outline-none" />
                <input type="email" placeholder="Email" required className="w-full bg-brand-accent p-3 mb-4 text-white border border-transparent focus:border-brand-primary outline-none" />
                <input type="password" placeholder="Password" required className="w-full bg-brand-accent p-3 mb-4 text-white border border-transparent focus:border-brand-primary outline-none" />
              </>
            )}
            <button type="submit" className="w-full bg-brand-primary text-brand-bg font-bold py-3 uppercase text-sm tracking-wider hover:opacity-90">
              {isLoginView ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        </div>
      );
    }

    return (
      <div className="flex flex-col md:flex-row gap-8">
        <nav className="md:w-1/4">
          <ul className="space-y-2">
            <li><button onClick={() => setActiveTab('profile')} className={`w-full text-left p-3 font-bold uppercase ${activeTab === 'profile' ? 'bg-brand-primary text-brand-bg' : 'bg-brand-secondary hover:bg-brand-accent'}`}>Profile</button></li>
            <li><button onClick={() => setActiveTab('orders')} className={`w-full text-left p-3 font-bold uppercase ${activeTab === 'orders' ? 'bg-brand-primary text-brand-bg' : 'bg-brand-secondary hover:bg-brand-accent'}`}>Orders</button></li>
            <li><button onClick={() => setActiveTab('wishlist')} className={`w-full text-left p-3 font-bold uppercase ${activeTab === 'wishlist' ? 'bg-brand-primary text-brand-bg' : 'bg-brand-secondary hover:bg-brand-accent'}`}>Wishlist</button></li>
            <li><button onClick={handleLogout} className="w-full text-left p-3 font-bold uppercase bg-brand-secondary text-red-500 hover:bg-brand-accent">Logout</button></li>
          </ul>
        </nav>
        <div className="md:w-3/4 bg-brand-secondary p-8 border border-brand-accent">
          {activeTab === 'profile' && (
            <div>
              <h2 className="text-3xl font-bold uppercase text-brand-primary mb-6">Your Profile</h2>
              <p><strong>Name:</strong> Digital Hustler</p>
              <p><strong>Email:</strong> hustler@trapkit.co</p>
              <p className="mt-4 text-gray-400">Manage your personal information and shipping addresses here.</p>
            </div>
          )}
          {activeTab === 'orders' && (
            <div>
              <h2 className="text-3xl font-bold uppercase text-brand-primary mb-6">Order History</h2>
              <div className="space-y-6">
                {MOCK_ORDERS.map(order => (
                  <div key={order.id} className="border-b border-brand-accent pb-4">
                    <div className="flex justify-between items-center">
                      <p><strong>Order ID:</strong> {order.id}</p>
                      <p className={`font-bold ${order.status === 'Delivered' ? 'text-green-400' : 'text-yellow-400'}`}>{order.status}</p>
                    </div>
                    <p><strong>Date:</strong> {order.date}</p>
                    <p><strong>Total:</strong> ${order.total.toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'wishlist' && (
            <div>
              <h2 className="text-3xl font-bold uppercase text-brand-primary mb-6">Your Wishlist</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {PRODUCTS.slice(4, 7).map(product => (
                    <ProductCard key={product.id} product={product} />
                 ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <PageWrapper className="container mx-auto px-4 py-16">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold uppercase tracking-tighter">
          {isLoggedIn ? 'Welcome Back' : 'Your Account'}
        </h1>
        <p className="mt-2 text-gray-400">
          {isLoggedIn ? 'Manage your hustle.' : 'Access your orders, wishlist, and profile.'}
        </p>
      </header>
      {renderContent()}
    </PageWrapper>
  );
};

export default AccountPage;
