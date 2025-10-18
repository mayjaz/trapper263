
import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const CartSidebar: React.FC = () => {
  const { isCartOpen, toggleCart, cart, removeFromCart, updateQuantity, totalPrice } = useCart();

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-70 z-40 transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={toggleCart}
      />
      
      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-brand-secondary z-50 transform transition-transform duration-300 ease-in-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-center p-6 border-b border-brand-accent">
            <h2 className="text-2xl font-bold uppercase tracking-widest text-brand-primary">Your Cart</h2>
            <button onClick={toggleCart} className="p-2 hover:text-brand-primary">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-grow p-6 overflow-y-auto">
            {cart.length === 0 ? (
              <div className="text-center text-gray-400 h-full flex flex-col justify-center">
                <p className="text-lg">Your cart is empty.</p>
                <p className="text-sm mt-2">Time to start trapping productively.</p>
                <Link to="/shop" onClick={toggleCart} className="mt-6 bg-brand-primary text-brand-bg font-bold py-3 px-6 uppercase text-sm self-center hover:opacity-90">
                  Shop The Uniform
                </Link>
              </div>
            ) : (
              <ul className="space-y-4">
                {cart.map(item => (
                  <li key={item.id} className="flex items-center space-x-4">
                    <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover border border-brand-accent" />
                    <div className="flex-grow">
                      <h3 className="font-bold text-white">{item.name}</h3>
                      <p className="text-sm text-gray-400">${item.price.toFixed(2)}</p>
                      <div className="flex items-center mt-2">
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                          className="w-16 bg-brand-accent text-white text-center p-1"
                          min="1"
                        />
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-brand-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          
          {cart.length > 0 && (
            <div className="p-6 border-t border-brand-accent">
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">Shipping & taxes calculated at checkout.</p>
              <button className="w-full mt-4 bg-brand-primary text-brand-bg font-bold py-3 px-6 uppercase text-sm hover:opacity-90 transition-opacity">
                Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;
