
import type { Product, BlogPost, Order } from './types';

export const PRODUCTS: Product[] = [
  { id: 1, name: 'TRAPKIT Logo Tee', price: 35, category: 'Merch', description: 'The official uniform. Clean, sharp, and to the point. Made with 100% premium cotton.', philosophy: 'The geometric logo represents a structured approach to the productive hustle. Every line is a system, every angle a new opportunity.', imageUrl: 'https://picsum.photos/seed/tee/600/600' },
  { id: 2, name: 'TRAPKIT Hoodie', price: 65, category: 'Merch', description: 'Heavyweight fleece for focused work. Features an oversized hood and a secure front pocket.', philosophy: 'The hoodie that hustles. For late-night coding sessions, market research deep-dives, and blocking out the noise to build your vision.', imageUrl: 'https://picsum.photos/seed/hoodie/600/600' },
  { id: 3, name: 'TRAPKIT Sweatshirt', price: 55, category: 'Merch', description: 'A classic crewneck with a modern, relaxed fit. Minimalist design for maximum focus.', philosophy: 'An essential piece for those building systems, not just working in them. Comfort that enables concentration.', imageUrl: 'https://picsum.photos/seed/sweatshirt/600/600' },
  { id: 4, name: 'Vintage Denim Jacket', price: 45, category: 'Thrift', description: 'A pre-loved classic, sustainably sourced. Each jacket has its own unique story and character.', philosophy: 'Thrifted items represent the ultimate hustle: finding value where others see none. Resourcefulness is a superpower.', imageUrl: 'https://picsum.photos/seed/denim/600/600' },
  { id: 5, name: 'Chain Necklace', price: 25, category: 'Accessories', description: 'A stainless steel link chain. A subtle statement of connection and strength.', philosophy: 'A reminder that every network link is a business opportunity. Build your chain, build your net worth.', imageUrl: 'https://picsum.photos/seed/chain/600/600' },
  { id: 6, name: 'Cargo Pants', price: 55, category: 'Merch', description: 'Durable and functional, with ample storage for your daily carry. Reinforced stitching.', philosophy: 'Practical storage for the tools of digital entrepreneurship. Your phone, your keys, your next big idea.', imageUrl: 'https://picsum.photos/seed/cargo/600/600' },
  { id: 7, name: 'Vintage Watch', price: 85, category: 'Thrift', description: 'A timeless piece with a story to tell. Sourced for its quality and classic design.', philosophy: 'Time is the ultimate currency. This piece is a reminder to invest every second productively.', imageUrl: 'https://picsum.photos/seed/watch/600/600' },
  { id: 8, name: 'Distressed Jeans', price: 40, category: 'Thrift', description: 'Worn-in denim that tells a story of resilience. Perfectly imperfect.', philosophy: 'Marked by experience, strengthened by challenges. Every scuff is a lesson learned, every tear a pivot survived.', imageUrl: 'https://picsum.photos/seed/jeans/600/600' },
];

export const BLOG_POSTS: BlogPost[] = [
    { id: 1, title: "The Art of the Side Hustle: Turning Your First $10 into a Business", author: "TRAPKIT™", date: "2024-07-15", excerpt: "Stop thinking big, start thinking small. We break down how to leverage a tiny budget into a real, cash-flowing micro-business using digital tools...", imageUrl: 'https://picsum.photos/seed/blog1/800/600', content: "Full blog post content goes here. It would be a deep dive into practical steps for young entrepreneurs..." },
    { id: 2, title: "From Consumer to Creator: How Zim Hip Hop is Fueling Digital Commerce", author: "TRAPKIT™", date: "2024-07-22", excerpt: "The same energy that creates a hit track can build a brand. Explore the parallels between music production and e-commerce...", imageUrl: 'https://picsum.photos/seed/blog2/800/600', content: "Full blog post content goes here. It would connect the dots between cultural movements and economic empowerment..." },
    { id: 3, title: "Building Micro-Empires: The Power of Digital Entrepreneurship", author: "TRAPKIT™", date: "2024-07-29", excerpt: "You don't need a venture capitalist. You need a vision and a Wi-Fi connection. Learn the principles of building small, profitable online businesses...", imageUrl: 'https://picsum.photos/seed/blog3/800/600', content: "Full blog post content goes here. This would feature success stories and actionable advice..." }
];

export const MOCK_ORDERS: Order[] = [
  { id: 'TK-1024', date: '2024-07-20', total: 100, status: 'Shipped', items: [ { ...PRODUCTS[0], quantity: 1 }, { ...PRODUCTS[1], quantity: 1 } ] },
  { id: 'TK-0987', date: '2024-06-15', total: 55, status: 'Delivered', items: [ { ...PRODUCTS[2], quantity: 1 } ] },
];
