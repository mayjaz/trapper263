
import React from 'react';
import PageWrapper from '../components/PageWrapper';

const MissionItem: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-brand-secondary p-8 border border-brand-accent">
        <h3 className="text-2xl font-bold text-brand-primary uppercase tracking-wider">{title}</h3>
        <p className="mt-4 text-gray-300">{children}</p>
    </div>
);


const AboutPage: React.FC = () => {
  return (
    <PageWrapper>
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter">
              <span className="text-brand-primary">TRAP</span> WHAT YOU PREACH
            </h1>
            <p className="mt-4 text-xl text-gray-300">TRAPKIT™ is the official project of the <strong className="text-white">Hack Harare</strong> educational initiative.</p>
          </header>

          <section className="mb-16">
            <img src="https://picsum.photos/seed/harare/1200/600" alt="Harare cityscape" className="w-full h-auto object-cover border-2 border-brand-accent" />
            <div className="grid md:grid-cols-2 gap-8 mt-8">
              <div>
                <h2 className="text-3xl font-bold uppercase text-brand-primary">Our Story</h2>
                <p className="mt-4 text-gray-300">Born from the streets and screens of Harare, Zimbabwe, TRAPKIT™ is a movement disguised as a streetwear brand. We saw a generation of brilliant minds—the Zim Hip Hop artists, the digital natives, the bedroom coders—channeling immense creative energy. We asked a simple question: What if that energy was geared towards economic ownership?</p>
                <p className="mt-4 text-gray-300">We are the uniform for this new wave of digital entrepreneurs. We stand for turning passion into profit, streams into revenue streams, and hustle into equity.</p>
              </div>
              <blockquote className="border-l-4 border-brand-primary p-6 bg-brand-secondary h-fit">
                <p className="text-xl italic text-white">"Don't just be a consumer in the digital economy. Be a builder, an owner, a trapper. That's the code."</p>
                <cite className="block mt-4 text-right text-gray-400">— The TRAPKIT™ Manifesto</cite>
              </blockquote>
            </div>
          </section>

          <section className="text-center my-20">
             <h2 className="text-4xl font-bold uppercase tracking-wider">The Mission</h2>
             <p className="mt-2 text-gray-400 max-w-2xl mx-auto">We're not just selling clothes. We're distributing a mindset.</p>
          </section>

           <section className="grid md:grid-cols-3 gap-8 mb-16">
                <MissionItem title="Clarity of Value">
                    Every product, every post, every pixel is designed to teach a core principle of business. Our clothes are case studies in branding, quality, and storytelling.
                </MissionItem>
                <MissionItem title="Ownership of Distribution">
                    This website, our social channels, our entire platform—it's built on the same tools we teach at Hack Harare. We practice what we preach, from code to cotton.
                </MissionItem>
                <MissionItem title="Digital Entrepreneurship">
                    We believe the future of youth economic empowerment in Zimbabwe is digital. We are committed to providing the tools, knowledge, and uniform for that journey.
                </MissionItem>
           </section>
        </div>
      </div>
    </PageWrapper>
  );
};

export default AboutPage;
