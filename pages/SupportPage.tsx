
import React from 'react';
import PageWrapper from '../components/PageWrapper';

const AccordionItem: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <div className="border-b border-brand-accent">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-5 text-left text-lg font-bold text-white hover:text-brand-primary"
      >
        <span>{title}</span>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
           </svg>
        </span>
      </button>
      {isOpen && (
        <div className="pb-5 pr-4 text-gray-300">
          {children}
        </div>
      )}
    </div>
  );
};


const SupportPage: React.FC = () => {
  return (
    <PageWrapper className="container mx-auto px-4 py-16">
      <header className="text-center mb-16">
        <h1 className="text-5xl font-bold uppercase tracking-tighter">Support</h1>
        <p className="mt-2 text-gray-400">We've got your back. Here's how to get help.</p>
      </header>

      <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
            <h2 className="text-3xl font-bold uppercase text-brand-primary mb-6">Frequently Asked Questions</h2>
            <AccordionItem title="What is TRAPKIT™?">
              <p>TRAPKIT™ is more than a streetwear brand; it's a movement and the official project of the Hack Harare educational initiative. We represent youth economic empowerment and digital entrepreneurship from Harare, Zimbabwe.</p>
            </AccordionItem>
            <AccordionItem title="How long does shipping take?">
              <p>Orders are typically processed within 2-3 business days. Domestic shipping within Zimbabwe takes 3-5 business days. International shipping varies by destination, but usually takes 7-21 business days. You'll receive a tracking number once your order ships.</p>
            </AccordionItem>
            <AccordionItem title="What is your return policy?">
              <p>We accept returns on unworn, unwashed items with tags still attached within 30 days of delivery. To initiate a return, please contact our support team with your order number.</p>
            </AccordionItem>
             <AccordionItem title="How does my purchase support Hack Harare?">
              <p>A portion of all proceeds from TRAPKIT™ sales goes directly to funding workshops, providing resources, and creating opportunities for young digital entrepreneurs through the Hack Harare initiative.</p>
            </AccordionItem>
        </div>

        <div className="md:col-span-1">
          <div className="bg-brand-secondary p-8 border border-brand-accent">
            <h2 className="text-2xl font-bold uppercase text-brand-primary mb-6">Contact Us</h2>
            <p className="text-white mb-2 font-bold">Get in touch directly:</p>
            <ul className="space-y-3 text-gray-300">
              <li><strong>Email:</strong> support@trapkit.co</li>
              <li><strong>WhatsApp:</strong> +263 77 123 4567</li>
              <li><strong>Instagram:</strong> @trapkit.zw</li>
            </ul>
            <p className="text-sm mt-6 text-gray-500">Our team is available Mon-Fri, 9am-5pm CAT.</p>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default SupportPage;
