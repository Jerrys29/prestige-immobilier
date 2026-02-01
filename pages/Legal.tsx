
import React from 'react';
import { Shield, Lock, FileText, ChevronRight } from 'lucide-react';

const Legal: React.FC = () => {
  return (
    <main className="pt-24 pb-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-display font-bold text-primary mb-6">Mentions Légales & <span className="text-accent italic">Confidentialité</span></h1>
          <p className="text-gray-500 mb-12">Dernière mise à jour : 1er Janvier 2024</p>

          <div className="space-y-12">
            {/* 1. Mentions Légales */}
            <section className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-accent" />
                </div>
                <h2 className="text-2xl font-display font-bold text-primary">1. Informations Légales</h2>
              </div>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>Le site <strong>www.prestige-immobilier.fr</strong> est édité par Prestige Immobilier SAS, au capital de 50 000 €.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-6 border-t border-b border-gray-50">
                  <div>
                    <p className="font-bold text-primary mb-2">Siège Social</p>
                    <p className="text-sm">123 Promenade des Anglais, 06000 Nice</p>
                  </div>
                  <div>
                    <p className="font-bold text-primary mb-2">Immatriculation</p>
                    <p className="text-sm">RCS Nice B 123 456 789</p>
                  </div>
                </div>
                <p><strong>Directeur de la publication :</strong> Sophie Martin, Présidente.</p>
                <p><strong>Hébergeur :</strong> Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA.</p>
              </div>
            </section>

            {/* 2. Activité Réglementée */}
            <section className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-accent" />
                </div>
                <h2 className="text-2xl font-display font-bold text-primary">2. Activité Réglementée</h2>
              </div>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>Carte professionnelle n° <strong>CPI 0600 2024 000 001 234</strong> délivrée par la CCI Nice Côte d'Azur.</p>
                <p>Garantie financière de 120 000 € délivrée par la CEGC (Compagnie Européenne de Garanties et Cautions).</p>
                <p>Assurance RCP souscrite auprès de MMA IARD (Contrat n°123456789).</p>
              </div>
            </section>

            {/* 3. Protection des Données */}
            <section className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center">
                  <Lock className="w-6 h-6 text-accent" />
                </div>
                <h2 className="text-2xl font-display font-bold text-primary">3. Politique de Confidentialité</h2>
              </div>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>Conformément au RGPD, nous collectons uniquement les données nécessaires au traitement de vos demandes immobilières.</p>
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <ChevronRight className="w-4 h-4 text-accent mt-1" />
                    <span>Vos données ne sont jamais vendues à des tiers.</span>
                  </li>
                  <li className="flex gap-3">
                    <ChevronRight className="w-4 h-4 text-accent mt-1" />
                    <span>Vous disposez d'un droit d'accès, de rectification et de suppression.</span>
                  </li>
                  <li className="flex gap-3">
                    <ChevronRight className="w-4 h-4 text-accent mt-1" />
                    <span>Pour exercer vos droits : dpo@prestige-immobilier.fr</span>
                  </li>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Legal;
