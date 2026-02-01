
import React from 'react';
import { Mail, Phone, MapPin, Clock, Facebook, Instagram, Linkedin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <main className="pt-20">
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-5xl font-display font-bold text-primary mb-6">Contactez-Nous</h1>
              <p className="text-gray-500 text-lg">Une question, un projet ? Notre équipe est à votre écoute.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-8 bg-white p-12 rounded-[40px] shadow-xl">
                <h2 className="text-2xl font-display font-bold mb-8">Envoyez-nous un message</h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-gray-400 px-1">Prénom</label>
                      <input type="text" className="w-full p-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-gray-400 px-1">Nom</label>
                      <input type="text" className="w-full p-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-gray-400 px-1">Email</label>
                      <input type="email" className="w-full p-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-gray-400 px-1">Téléphone</label>
                      <input type="tel" className="w-full p-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-gray-400 px-1">Objet</label>
                    <select className="w-full p-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent appearance-none">
                      <option>Je cherche à acheter</option>
                      <option>Je souhaite vendre</option>
                      <option>Demande d'estimation</option>
                      <option>Autre demande</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-gray-400 px-1">Message</label>
                    <textarea rows={5} className="w-full p-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent" required></textarea>
                  </div>
                  <button className="w-full bg-accent text-white py-5 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:shadow-xl transition-all">
                    Envoyer mon message <Send className="w-5 h-5" />
                  </button>
                </form>
              </div>

              <div className="lg:col-span-4 space-y-8">
                <div className="bg-primary text-white p-10 rounded-[40px] shadow-xl">
                  <h3 className="text-2xl font-display font-bold mb-8">Nos Bureaux</h3>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <MapPin className="w-6 h-6 text-accent shrink-0" />
                      <div>
                        <p className="font-bold">Adresse</p>
                        <p className="text-gray-400 text-sm">123 Promenade des Anglais, 06000 Nice</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <Phone className="w-6 h-6 text-accent shrink-0" />
                      <div>
                        <p className="font-bold">Téléphone</p>
                        <p className="text-gray-400 text-sm">01 23 45 67 89</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <Mail className="w-6 h-6 text-accent shrink-0" />
                      <div>
                        <p className="font-bold">Email</p>
                        <p className="text-gray-400 text-sm">contact@prestige-immo.fr</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <Clock className="w-6 h-6 text-accent shrink-0" />
                      <div>
                        <p className="font-bold">Horaires</p>
                        <p className="text-gray-400 text-sm">Lun-Ven : 9h-12h / 14h-18h30</p>
                        <p className="text-gray-400 text-sm">Sam : 9h-12h (sur RDV)</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-10 rounded-[40px] shadow-xl border border-gray-100">
                  <h3 className="text-xl font-display font-bold mb-6">Suivez-nous</h3>
                  <div className="flex gap-4">
                    <a href="#" className="w-12 h-12 bg-gray-50 text-primary rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-all">
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-12 h-12 bg-gray-50 text-primary rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-all">
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-12 h-12 bg-gray-50 text-primary rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-all">
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
