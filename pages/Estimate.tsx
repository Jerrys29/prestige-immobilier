
import React, { useState } from 'react';
// Added Home to the imports from lucide-react
import { Target, Clock, Zap, CheckCircle, Info, ChevronRight, BarChart3, User, ShieldCheck, Home } from 'lucide-react';

const Estimate: React.FC = () => {
  const [step, setStep] = useState(1);

  return (
    <main className="pt-20 bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary py-24 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
            Estimez Votre Bien <br />
            <span className="text-accent italic">Gratuitement</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-12">
            Recevez une estimation précise en moins de 48h, réalisée par un expert de votre quartier.
          </p>
          
          <div className="flex flex-wrap justify-center gap-10">
            <div className="flex items-center gap-3">
              <Target className="w-6 h-6 text-accent" />
              <span className="font-medium">Estimation précise</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6 text-accent" />
              <span className="font-medium">Réponse sous 48h</span>
            </div>
            <div className="flex items-center gap-3">
              <Zap className="w-6 h-6 text-accent" />
              <span className="font-medium">100% gratuit</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 -mt-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Form Container */}
            <div className="lg:col-span-8">
              <div className="bg-white rounded-[40px] shadow-xl p-8 md:p-12">
                {/* Progress Bar */}
                <div className="mb-12">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">
                    <span className={step >= 1 ? 'text-accent' : ''}>Type</span>
                    <span className={step >= 2 ? 'text-accent' : ''}>Adresse</span>
                    <span className={step >= 3 ? 'text-accent' : ''}>Détails</span>
                    <span className={step >= 4 ? 'text-accent' : ''}>Contact</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-accent transition-all duration-500" 
                      style={{ width: `${(step / 4) * 100}%` }}
                    />
                  </div>
                </div>

                {step === 1 && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-display font-bold mb-8 text-primary">Quel type de bien souhaitez-vous estimer ?</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      {[
                        { label: 'Appartement', icon: '🏢' },
                        { label: 'Maison', icon: '🏠' },
                        { label: 'Villa', icon: '🏡' },
                        { label: 'Terrain', icon: '🌳' },
                        { label: 'Local commercial', icon: '🏪' },
                        { label: 'Autre', icon: '🏗️' }
                      ].map(opt => (
                        <button 
                          key={opt.label}
                          onClick={() => setStep(2)}
                          className="flex flex-col items-center gap-4 p-8 border border-gray-100 rounded-3xl hover:border-accent hover:bg-accent/5 transition-all group"
                        >
                          <span className="text-4xl group-hover:scale-110 transition-transform">{opt.icon}</span>
                          <span className="font-bold text-sm text-primary">{opt.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-display font-bold mb-8 text-primary">Où se situe votre bien ?</h2>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase text-gray-400">Adresse complète</label>
                        <input type="text" placeholder="123 rue de Rivoli..." className="w-full p-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent" />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase text-gray-400">Code postal</label>
                          <input type="text" placeholder="06000" className="w-full p-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase text-gray-400">Ville</label>
                          <input type="text" placeholder="Nice" className="w-full p-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent" />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between mt-12">
                      <button onClick={() => setStep(1)} className="text-gray-400 font-bold px-6">Retour</button>
                      <button onClick={() => setStep(3)} className="bg-primary text-white px-10 py-4 rounded-xl font-bold flex items-center gap-2">
                        Continuer <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {step >= 3 && step < 5 && (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Demande de contact reçue !</h3>
                    <p className="text-gray-500 mb-8">Un expert local analysera vos données et vous contactera sous 48h.</p>
                    <button onClick={() => setStep(1)} className="bg-primary text-white px-8 py-3 rounded-xl font-bold">Nouvelle estimation</button>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-8">
              <div className="bg-white p-10 rounded-[40px] shadow-lg border border-gray-50">
                <h3 className="text-xl font-display font-bold text-primary mb-8">Pourquoi estimer avec nous ?</h3>
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <BarChart3 className="w-6 h-6 text-accent shrink-0" />
                    <div>
                      <p className="font-bold text-sm">Données réelles</p>
                      <p className="text-xs text-gray-500 leading-relaxed">Basée sur les transactions notariales et le marché local.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <User className="w-6 h-6 text-accent shrink-0" />
                    <div>
                      <p className="font-bold text-sm">Expert local</p>
                      <p className="text-xs text-gray-500 leading-relaxed">Un conseiller dédié qui connaît parfaitement votre quartier.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <ShieldCheck className="w-6 h-6 text-accent shrink-0" />
                    <div>
                      <p className="font-bold text-sm">Sans engagement</p>
                      <p className="text-xs text-gray-500 leading-relaxed">L'estimation est offerte et ne vous engage à rien.</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-accent p-10 rounded-[40px] shadow-lg text-white">
                <div className="flex items-center gap-2 mb-4">
                  {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-white text-lg">★</span>)}
                </div>
                <p className="font-display italic text-lg mb-6 leading-relaxed">"Estimation très juste ! Mon appartement a été vendu exactement au prix estimé par l'agence."</p>
                <div className="flex items-center gap-4">
                  <img src="https://picsum.photos/id/1012/50/50" className="w-10 h-10 rounded-full object-cover" alt="User" />
                  <div>
                    <p className="font-bold text-sm">Marie L.</p>
                    <p className="text-[10px] uppercase opacity-70">Vendeuse, Nice</p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-primary">Comment Ça Marche ?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gray-50 rounded-[30px] flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <CheckCircle className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-display font-bold text-xl mb-4">1. Décrivez votre bien</h3>
              <p className="text-gray-500 text-sm">Remplissez le formulaire en 2 minutes avec les caractéristiques principales.</p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-gray-50 rounded-[30px] flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <Home className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-display font-bold text-xl mb-4">2. Visite d'estimation</h3>
              <p className="text-gray-500 text-sm">Un expert se déplace gratuitement pour évaluer les prestations sur place.</p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-gray-50 rounded-[30px] flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <BarChart3 className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-display font-bold text-xl mb-4">3. Rapport détaillé</h3>
              <p className="text-gray-500 text-sm">Recevez votre rapport d'expertise complet avec prix de marché et conseils.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Estimate;
