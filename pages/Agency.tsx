
import React from 'react';
import { Award, Shield, Heart, MapPin, Quote } from 'lucide-react';

const Agency: React.FC = () => {
  return (
    <main className="pt-20">
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-accent font-bold text-sm uppercase tracking-widest mb-4 block">Notre histoire</span>
              <h1 className="text-5xl font-display font-bold text-primary mb-8 leading-tight">Une Agence à <span className="text-accent italic">Taille Humaine</span> <br/>au Service de Vos Projets</h1>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Depuis 2009, nous accompagnons les particuliers et investisseurs dans tous leurs projets immobiliers avec passion et expertise sur la Côte d'Azur.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Fondée par Sophie Martin, Prestige Immobilier est née d'une conviction simple : l'immobilier est avant tout une affaire de confiance et de relations humaines.
              </p>
              <div className="flex items-center gap-6 p-8 bg-gray-50 rounded-3xl">
                <img src="https://picsum.photos/id/1027/80/80" className="w-20 h-20 rounded-2xl object-cover" alt="Sophie Martin" />
                <div>
                  <h3 className="font-display font-bold text-xl">Sophie Martin</h3>
                  <p className="text-accent text-sm">Fondatrice & Directrice</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80" className="rounded-[40px] shadow-2xl" alt="Office" />
              <div className="absolute -bottom-10 -left-10 bg-accent p-10 rounded-3xl text-white shadow-xl hidden md:block">
                <span className="text-5xl font-bold block mb-2">15</span>
                <span className="text-sm uppercase tracking-widest font-bold">Années d'Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Figures */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div>
              <span className="text-5xl font-display font-bold text-accent block mb-2">2500+</span>
              <span className="text-sm uppercase tracking-widest opacity-60">Transactions</span>
            </div>
            <div>
              <span className="text-5xl font-display font-bold text-accent block mb-2">98%</span>
              <span className="text-sm uppercase tracking-widest opacity-60">Satisfaction</span>
            </div>
            <div>
              <span className="text-5xl font-display font-bold text-accent block mb-2">12</span>
              <span className="text-sm uppercase tracking-widest opacity-60">Experts</span>
            </div>
            <div>
              <span className="text-5xl font-display font-bold text-accent block mb-2">48h</span>
              <span className="text-sm uppercase tracking-widest opacity-60">Estimation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-primary mb-4">Ce Qui Nous Anime</h2>
            <p className="text-gray-500">Nos valeurs sont le socle de notre réussite et de votre satisfaction.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Confiance', icon: Shield, desc: 'Transparence totale sur les prix et les processus.' },
              { title: 'Excellence', icon: Award, desc: 'Chaque bien mérite une présentation irréprochable.' },
              { title: 'Passion', icon: Heart, desc: 'Nous aimons ce que nous faisons, et cela se voit.' }
            ].map((v, i) => (
              <div key={i} className="bg-white p-10 rounded-[32px] shadow-sm text-center group hover:-translate-y-2 transition-all">
                <div className="w-16 h-16 bg-primary text-accent rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform">
                  <v.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">{v.title}</h3>
                <p className="text-gray-500">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Agency;
