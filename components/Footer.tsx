
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-secondary border-t border-brand-accent">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold text-brand-primary tracking-widest">TRAPKIT™</h3>
            <p className="mt-4 text-sm text-gray-300">The uniform of productive hustle. Wear what you practice. Trap what you preach.</p>
            <div className="mt-6 flex space-x-4">
              <a href="#" aria-label="WhatsApp" className="text-gray-400 hover:text-brand-primary"><WhatsAppIcon /></a>
              <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-brand-primary"><InstagramIcon /></a>
              <a href="#" aria-label="Email" className="text-gray-400 hover:text-brand-primary"><EmailIcon /></a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-2">
            <div>
              <h4 className="font-bold uppercase tracking-wider text-white">Explore</h4>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link to="/shop" className="text-gray-400 hover:text-brand-primary">Shop</Link></li>
                <li><Link to="/about" className="text-gray-400 hover:text-brand-primary">Philosophy</Link></li>
                <li><Link to="/journal" className="text-gray-400 hover:text-brand-primary">Journal</Link></li>
                <li><Link to="/account" className="text-gray-400 hover:text-brand-primary">Account</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase tracking-wider text-white">Support</h4>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link to="/support" className="text-gray-400 hover:text-brand-primary">Contact Us</Link></li>
                <li><Link to="/support" className="text-gray-400 hover:text-brand-primary">FAQ</Link></li>
                <li><Link to="/support" className="text-gray-400 hover:text-brand-primary">Shipping & Returns</Link></li>
                <li><Link to="/support" className="text-gray-400 hover:text-brand-primary">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-brand-accent pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} TRAPKIT™. A Hack Harare Initiative. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppIcon = () => (<svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.345 4.655a10.051 10.051 0 0 0-14.21 0 10.051 10.051 0 0 0 0 14.21l-1.135 4.135 4.25-1.115a10.034 10.034 0 0 0 11.095-17.23zM9.31 17.545c-0.345-0.19-2.07-1.02-2.39-1.14s-0.555-0.18-0.795 0.18-0.9 1.14-1.11 1.365-0.42 0.255-0.795 0.075-1.575-0.585-2.995-1.845-2.21-2.145-2.3-2.4c-0.09-0.255 0.09-0.39 0.27-0.54s0.405-0.465 0.615-0.69c0.21-0.225 0.285-0.375 0.42-0.63s0.075-0.48-0.03-0.66c-0.105-0.18-0.795-1.92-1.08-2.625s-0.57-0.585-0.795-0.6-0.435-0.015-0.66-0.015-0.585 0.09-0.885 0.45-1.155 1.11-1.155 2.7c0 1.59 1.185 3.135 1.35 3.36 0.165 0.225 2.34 3.585 5.655 5.01 3.315 1.425 3.315 0.945 3.915 0.885s2.07-0.855 2.37-1.68c0.3-0.825 0.3-1.53 0.21-1.68s-0.135-0.225-0.285-0.285z"></path></svg>);
const InstagramIcon = () => (<svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c-4.04.004-4.545.018-6.138.09-1.595.072-2.685.343-3.64.717-.955.375-1.77.88-2.583 1.693-.815.813-1.32 1.628-1.693 2.583-.375.955-.645 2.045-.718 3.64C-2.004 7.77 0 8.275 0 12.315c-.004 4.04-.018 4.545-.09 6.138-.072 1.595-.343 2.685-.717 3.64-.375.955-.88 1.77-1.693 2.583.813.815 1.628 1.32 2.583 1.693.955.375 2.045.645 3.64.718 1.593.072 2.098.086 6.138.09 4.04-.004 4.545-.018 6.138-.09 1.595-.072 2.685-.343 3.64-.717.955-.375 1.77-.88 2.583-1.693.815-.813 1.32-1.628 1.693-2.583.375-.955.645-2.045.718-3.64.072-1.593.086-2.098.09-6.138.004-4.04.018-4.545.09-6.138.072-1.595.343-2.685.717-3.64.375-.955.88-1.77 1.693-2.583-.813-.815-1.628-1.32-2.583-1.693-.955-.375-2.045-.645-3.64-.718C16.86.018 16.355.004 12.315 0h-.001zm0 2.163c3.952.004 4.41.016 5.96.086 1.44.065 2.292.31 2.92.55.747.29 1.255.64 1.81 1.2.555.552.91 1.062 1.2 1.81.24 1.628.485 1.48.55 2.92.07 1.55.082 2.008.086 5.96s-.016 4.41-.086 5.96c-.065 1.44-.31 2.292-.55 2.92-.29.747-.64 1.255-1.2 1.81-.552.555-1.062.91-1.81 1.2-1.628.24-1.48.485-2.92.55-1.55.07-2.008.082-5.96.086s-4.41-.016-5.96-.086c-1.44-.065-2.292-.31-2.92-.55-.747-.29-1.255-.64-1.81-1.2-.555-.552-.91-1.062-1.2-1.81-.24-1.628-.485-1.48-.55-2.92-.07-1.55-.082-2.008-.086-5.96s.016-4.41.086-5.96c.065-1.44.31-2.292.55-2.92.29-.747.64-1.255 1.2-1.81.552-.555 1.062-.91 1.81-1.2 1.628-.24 1.48-.485 2.92-.55 1.55-.07 2.008-.082 5.96-.086z" clipRule="evenodd"></path><path d="M12 6.848c-2.835 0-5.152 2.317-5.152 5.152s2.317 5.152 5.152 5.152 5.152-2.317 5.152-5.152-2.317-5.152-5.152-5.152zm0 8.468c-1.83 0-3.315-1.485-3.315-3.315S10.17 8.685 12 8.685s3.315 1.485 3.315 3.315-1.485 3.315-3.315 3.315z"></path><path d="M18.802 6.11a1.458 1.458 0 1 0-2.916 0 1.458 1.458 0 0 0 2.916 0z"></path></svg>);
const EmailIcon = () => (<svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z"></path></svg>);

export default Footer;
