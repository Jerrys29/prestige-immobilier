
import React, { useState } from 'react';
import { User, Heart, Bell, Settings, LogOut, ChevronRight, LayoutDashboard } from 'lucide-react';

const Account: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const menu = [
    { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
    { id: 'favorites', label: 'Mes favoris', icon: Heart, badge: 5 },
    { id: 'alerts', label: 'Mes alertes', icon: Bell, badge: 2 },
    { id: 'settings', label: 'Paramètres', icon: Settings },
  ];

  return (
    <main className="pt-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <div className="bg-white p-8 rounded-[40px] shadow-sm">
              <div className="text-center mb-10">
                <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-accent">
                  <User className="w-10 h-10 text-accent" />
                </div>
                <h2 className="text-xl font-display font-bold text-primary">Jean Dupont</h2>
                <p className="text-xs text-gray-400">Membre depuis Jan 2024</p>
              </div>

              <nav className="space-y-2">
                {menu.map(m => (
                  <button 
                    key={m.id}
                    onClick={() => setActiveTab(m.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${
                      activeTab === m.id ? 'bg-primary text-white' : 'text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <m.icon className="w-5 h-5" />
                      <span className="font-bold text-sm">{m.label}</span>
                    </div>
                    {m.badge && <span className={`text-[10px] px-2 py-0.5 rounded-full ${activeTab === m.id ? 'bg-accent text-white' : 'bg-accent/10 text-accent'}`}>{m.badge}</span>}
                  </button>
                ))}
                <button className="w-full flex items-center gap-3 p-4 rounded-2xl text-red-500 hover:bg-red-50 transition-all">
                  <LogOut className="w-5 h-5" />
                  <span className="font-bold text-sm">Déconnexion</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-9">
            <div className="bg-white p-12 rounded-[40px] shadow-sm min-h-[600px]">
              {activeTab === 'dashboard' && (
                <div className="animate-fade-in">
                  <h1 className="text-3xl font-display font-bold text-primary mb-8">Bonjour Jean 👋</h1>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-gray-50 p-8 rounded-3xl">
                      <Heart className="w-8 h-8 text-accent mb-4" />
                      <span className="block text-3xl font-bold">5</span>
                      <span className="text-xs text-gray-400 uppercase font-bold tracking-widest">Favoris</span>
                    </div>
                    <div className="bg-gray-50 p-8 rounded-3xl">
                      <Bell className="w-8 h-8 text-accent mb-4" />
                      <span className="block text-3xl font-bold">2</span>
                      <span className="text-xs text-gray-400 uppercase font-bold tracking-widest">Alertes actives</span>
                    </div>
                    <div className="bg-primary p-8 rounded-3xl text-white">
                      <Bell className="w-8 h-8 text-accent mb-4" />
                      <span className="block text-3xl font-bold">3</span>
                      <span className="text-xs text-accent uppercase font-bold tracking-widest">Nouveaux Biens</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-display font-bold mb-6">Activités Récentes</h3>
                  <div className="space-y-4">
                    {[
                      { type: 'Visite', label: 'Demande de visite pour la Villa Mont Boron', status: 'Confirmé' },
                      { type: 'Alerte', label: '3 nouveaux biens correspondent à votre recherche "Nice Centre"', status: 'Nouveau' }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-6 border border-gray-100 rounded-2xl hover:border-accent transition-all cursor-pointer">
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                             <ChevronRight className="w-5 h-5 text-accent" />
                           </div>
                           <div>
                             <p className="font-bold text-sm">{item.label}</p>
                             <p className="text-[10px] text-gray-400 uppercase">{item.type}</p>
                           </div>
                        </div>
                        <span className="text-[10px] font-bold uppercase text-accent">{item.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'favorites' && (
                <div className="animate-fade-in text-center py-24">
                  <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8">
                    <Heart className="w-10 h-10 text-gray-300" />
                  </div>
                  <h2 className="text-2xl font-bold mb-4">Vos biens sauvegardés</h2>
                  <p className="text-gray-500 mb-8 max-w-sm mx-auto">Vous n'avez pas encore de favoris. Parcourez nos annonces et cliquez sur le cœur pour les retrouver ici.</p>
                  <button className="bg-primary text-white px-8 py-3 rounded-xl font-bold">Découvrir les biens</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Account;
