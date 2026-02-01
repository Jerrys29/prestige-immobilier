
import React from 'react';
import { Clock, User, ArrowRight } from 'lucide-react';

const Blog: React.FC = () => {
  const articles = [
    { title: "Les 10 Étapes Clés pour Réussir Votre Achat Immobilier", category: "Conseils", date: "15 Jan 2024", time: "8 min", img: "https://picsum.photos/id/1015/600/400" },
    { title: "Tendances du Marché Immobilier 2024 : Ce Qui Vous Attend", category: "Marché", date: "10 Jan 2024", time: "6 min", img: "https://picsum.photos/id/1016/600/400" },
    { title: "Home Staging : 7 Astuces pour Vendre Plus Vite", category: "Décoration", date: "28 Déc 2023", time: "5 min", img: "https://picsum.photos/id/1018/600/400" }
  ];

  return (
    <main className="pt-20">
      <section className="bg-primary py-32 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/10 -skew-x-12 translate-x-20" />
        <div className="container mx-auto px-4 relative z-10">
          <span className="text-accent font-bold uppercase tracking-widest text-xs mb-4 block">Actualités</span>
          <h1 className="text-6xl font-display font-bold mb-6">Blog & Expertise</h1>
          <p className="text-xl text-gray-300 max-w-2xl">Conseils, tendances du marché et actualités immobilières pour réussir vos projets.</p>
        </div>
      </section>

      <div className="py-24 container mx-auto px-4">
        <div className="flex gap-4 mb-12 overflow-x-auto pb-4 no-scrollbar">
          {['Tous', 'Conseils', 'Marché', 'Fiscalité', 'Décoration', 'Quartiers'].map(cat => (
            <button key={cat} className="px-6 py-2 rounded-full border border-gray-100 font-bold text-sm hover:bg-primary hover:text-white transition-all whitespace-nowrap">
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {articles.map((art, i) => (
            <article key={i} className="group cursor-pointer">
              <div className="relative rounded-[32px] overflow-hidden mb-6 h-64">
                <img src={art.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={art.title} />
                <span className="absolute top-6 left-6 bg-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary shadow-lg">{art.category}</span>
              </div>
              <div className="flex items-center gap-6 text-[10px] font-bold uppercase text-gray-400 mb-4 tracking-widest">
                <span className="flex items-center gap-2"><Clock className="w-3 h-3 text-accent" /> {art.time}</span>
                <span className="flex items-center gap-2"><User className="w-3 h-3 text-accent" /> Sophie Martin</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-primary mb-4 leading-snug group-hover:text-accent transition-colors">{art.title}</h3>
              <p className="text-gray-500 text-sm mb-6 line-clamp-2">Découvrez les meilleures stratégies pour optimiser votre investissement et naviguer sereinement dans le marché actuel.</p>
              <div className="flex items-center gap-2 text-accent font-bold group-hover:gap-4 transition-all">
                Lire l'article <ArrowRight className="w-5 h-5" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Blog;
