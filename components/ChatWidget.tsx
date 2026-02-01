
import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-accent text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
        >
          <MessageCircle className="w-8 h-8" />
          <span className="absolute -top-1 -right-1 bg-red-500 w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-bold">1</span>
        </button>
      ) : (
        <div className="bg-white w-80 md:w-96 rounded-[32px] shadow-2xl overflow-hidden animate-fade-in-up border border-gray-100">
          <div className="bg-primary p-6 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img src="https://picsum.photos/id/1027/40/40" className="w-10 h-10 rounded-full object-cover" alt="Agent" />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-primary rounded-full" />
              </div>
              <div>
                <p className="font-bold text-sm">Sophie</p>
                <p className="text-[10px] text-accent uppercase font-bold">En ligne</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)}><X className="w-5 h-5 text-gray-400 hover:text-white" /></button>
          </div>
          
          <div className="h-96 p-6 overflow-y-auto bg-gray-50 space-y-4">
            <div className="bg-white p-4 rounded-2xl rounded-tl-none text-sm text-gray-600 shadow-sm inline-block max-w-[80%]">
              Bonjour ! 👋 Comment puis-je vous aider dans votre projet immobilier ?
            </div>
          </div>

          <div className="p-4 bg-white border-t border-gray-100 flex gap-2">
            <input type="text" placeholder="Écrivez ici..." className="flex-1 bg-gray-50 p-3 rounded-xl text-sm focus:outline-none" />
            <button className="bg-accent text-white p-3 rounded-xl"><Send className="w-5 h-5" /></button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatWidget;
