
import React, { useState } from 'react';
import { Search, ChevronDown, Plus, Minus } from 'lucide-react';

const FAQ: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: "Combien de temps faut-il pour vendre un bien ?", a: "Le délai de vente dépend de nombreux facteurs : localisation, prix, état. En moyenne, nous vendons les biens en 45 jours avec un mandat exclusif." },
    { q: "Quelle est la différence entre mandat simple et exclusif ?", a: "Le mandat exclusif réduit nos honoraires et nous permet d'investir davantage en marketing (photos pro, réseaux sociaux). Statistiquement, il permet de vendre 2 fois plus vite." },
    { q: "Quels diagnostics dois-je fournir pour vendre ?", a: "Le DDT (Dossier de Diagnostic Technique) comprend le DPE, amiante, plomb, électricité, gaz, termites et l'état des risques. Nous vous accompagnons pour les réaliser." },
    { q: "Comment est calculée l'estimation de mon bien ?", a: "Nous utilisons l'analyse comparative de marché, les bases de données notariales et notre expertise terrain pour vous donner un prix réel de marché." }
  ];

  return (
    <main className="pt-20 bg-gray-50 pb-24">
      <section className="bg-primary py-24 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-display font-bold mb-6">Questions Fréquentes</h1>
          <p className="text-gray-300 mb-12">Trouvez rapidement les réponses à vos questions.</p>
          <div className="max-w-2xl mx-auto relative">
             <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-accent w-5 h-5" />
             <input 
              type="text" 
              placeholder="Rechercher une question..." 
              className="w-full pl-16 pr-8 py-5 bg-white/10 rounded-2xl text-white backdrop-blur-md focus:outline-none focus:ring-1 focus:ring-accent"
              onChange={(e) => setSearchTerm(e.target.value)}
             />
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-12">
        <div className="max-w-4xl mx-auto bg-white p-12 rounded-[40px] shadow-xl">
          <div className="space-y-4">
            {faqs.filter(f => f.q.toLowerCase().includes(searchTerm.toLowerCase())).map((f, i) => (
              <div key={i} className="border-b border-gray-100 last:border-0">
                <button 
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex justify-between items-center py-6 text-left"
                >
                  <span className="font-bold text-primary text-lg">{f.q}</span>
                  {openIndex === i ? <Minus className="text-accent" /> : <Plus className="text-accent" />}
                </button>
                {openIndex === i && (
                  <div className="pb-8 text-gray-500 leading-relaxed animate-fade-in">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default FAQ;
