
import React from 'react';
import { Briefcase, MapPin, Users, Heart, TrendingUp, Sparkles, Send, Globe } from 'lucide-react';

const Careers: React.FC = () => {
  const jobOffers = [
    { title: "Conseiller Immobilier Transaction", location: "Nice", type: "CDI", exp: "1-3 ans", salary: "35-80k€/an", urgent: true },
    { title: "Gestionnaire Locatif", location: "Nice", type: "CDI", exp: "2-5 ans", salary: "32-40k€/an", urgent: false },
    { title: "Assistant(e) Commercial(e)", location: "Cannes", type: "CDI", exp: "0-2 ans", salary: "24-28k€/an", urgent: false }
  ];

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center bg-dark overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80" alt="Team" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <span className="bg-accent/20 text-accent px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 inline-block">Rejoignez-nous</span>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">Construisez Votre Carrière <br/><span className="text-accent italic">avec Prestige Immobilier</span></h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Rejoignez une équipe passionnée et développez votre potentiel dans un environnement stimulant.</p>
        </div>
      </section>

      {/* Why Join */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-primary mb-4">Pourquoi Nous Rejoindre ?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: TrendingUp, title: "Rémunération attractive", desc: "Fixe + commissions non plafonnées. Récompenses à la performance." },
              { icon: Sparkles, title: "Formation continue", desc: "Programme d'intégration complet et montées en compétences régulières." },
              { icon: Users, title: "Évolution de carrière", desc: "Opportunités réelles vers le management ou des pôles spécialisés." },
              { icon: Heart, title: "Équipe soudée", desc: "Ambiance conviviale, événements d'équipe et partage d'expertise." },
              { icon: Briefcase, title: "Outils performants", desc: "CRM premium, marketing digital de pointe et supports haut de gamme." },
              { icon: Globe, title: "Cadre de vie", desc: "Travaillez sur la Côte d'Azur dans des bureaux de prestige." }
            ].map((v, i) => (
              <div key={i} className="p-8 border border-gray-100 rounded-[32px] hover:shadow-xl transition-all group">
                <v.icon className="w-8 h-8 text-accent mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-display font-bold text-primary mb-4">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offers */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-primary">Nos Offres d'Emploi</h2>
          </div>
          <div className="max-w-4xl mx-auto space-y-6">
            {jobOffers.map((job, i) => (
              <div key={i} className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-50 hover:border-accent transition-all group flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                  <div className="flex items-center gap-4 mb-3">
                    <h3 className="text-xl font-bold text-primary">{job.title}</h3>
                    {job.urgent && <span className="bg-red-50 text-red-500 text-[10px] font-bold uppercase px-2 py-0.5 rounded">Urgent</span>}
                  </div>
                  <div className="flex flex-wrap gap-6 text-xs text-gray-400 font-bold uppercase tracking-widest">
                    <span className="flex items-center gap-2"><MapPin className="w-3 h-3 text-accent" /> {job.location}</span>
                    <span className="flex items-center gap-2"><Briefcase className="w-3 h-3 text-accent" /> {job.type}</span>
                    <span className="flex items-center gap-2"><Users className="w-3 h-3 text-accent" /> {job.exp}</span>
                  </div>
                </div>
                <div className="flex items-center gap-8 shrink-0">
                   <div className="text-right hidden md:block">
                     <p className="text-primary font-bold">{job.salary}</p>
                   </div>
                   <button className="bg-primary text-white px-8 py-3 rounded-xl font-bold group-hover:bg-accent transition-colors">Postuler</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Spontaneous Application */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-[40px] p-12 md:p-20 text-white flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10 max-w-xl">
              <h2 className="text-4xl font-display font-bold mb-6">Candidature Spontanée</h2>
              <p className="text-gray-300 text-lg mb-8">Aucune offre ne correspond à votre profil ? Nous sommes toujours à la recherche de talents passionnés.</p>
              <button className="bg-accent text-white px-10 py-4 rounded-xl font-bold text-lg flex items-center gap-3">
                Envoyer mon CV <Send className="w-5 h-5" />
              </button>
            </div>
            <div className="relative z-10 grid grid-cols-2 gap-4">
              <div className="w-32 h-32 bg-white/5 rounded-3xl backdrop-blur-sm border border-white/10" />
              <div className="w-32 h-32 bg-accent/20 rounded-3xl backdrop-blur-sm border border-white/10 mt-8" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Careers;
