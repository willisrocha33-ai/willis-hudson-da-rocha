
import React, { useState } from 'react';
import { CreditCard } from '../types';

interface CardManagerProps {
  cards: CreditCard[];
  onAdd: (card: CreditCard) => void;
  onDelete: (id: string) => void;
}

const CardManager: React.FC<CardManagerProps> = ({ cards, onAdd, onDelete }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    lastFour: '',
    limit: '',
    brand: 'Visa' as const
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newCard: CreditCard = {
      id: Date.now().toString(),
      name: formData.name,
      lastFourDigits: formData.lastFour,
      limit: parseFloat(formData.limit),
      currentBalance: 0,
      brand: formData.brand,
      expiryDate: '12/29'
    };
    onAdd(newCard);
    setIsAdding(false);
    setFormData({ name: '', lastFour: '', limit: '', brand: 'Visa' });
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-slate-800">Seus Cartões</h3>
        <button 
          onClick={() => setIsAdding(true)}
          className="text-indigo-600 font-semibold hover:text-indigo-700 flex items-center gap-1"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
          Novo Cartão
        </button>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 animate-in slide-in-from-top duration-300">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-1">Apelido do Cartão</label>
              <input 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-2 rounded-xl border border-slate-200" 
                placeholder="Ex: NuBank, Inter" 
                required 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">4 Últimos Dígitos</label>
              <input 
                maxLength={4}
                value={formData.lastFour}
                onChange={e => setFormData({...formData, lastFour: e.target.value})}
                className="w-full px-4 py-2 rounded-xl border border-slate-200" 
                placeholder="1234" 
                required 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Limite (R$)</label>
              <input 
                type="number"
                value={formData.limit}
                onChange={e => setFormData({...formData, limit: e.target.value})}
                className="w-full px-4 py-2 rounded-xl border border-slate-200" 
                placeholder="2500" 
                required 
              />
            </div>
            <div className="md:col-span-2 flex justify-end gap-3 mt-4">
              <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 text-slate-500 hover:text-slate-700">Cancelar</button>
              <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700">Salvar</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map(card => (
          <div key={card.id} className="relative group">
            <div className={`p-6 rounded-[2rem] bg-gradient-to-br ${card.brand === 'Visa' ? 'from-indigo-600 to-blue-500' : 'from-slate-800 to-slate-900'} text-white shadow-xl aspect-[1.6/1] flex flex-col justify-between overflow-hidden`}>
              {/* Card Decoration */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
              
              <div className="flex justify-between items-start z-10">
                <div>
                  <p className="text-sm text-indigo-100/70 font-medium uppercase tracking-widest">{card.name}</p>
                  <div className="bg-yellow-500/20 w-10 h-8 rounded-md mt-4 border border-yellow-500/30"></div>
                </div>
                <div className="text-xl font-bold italic">{card.brand}</div>
              </div>
              
              <div className="z-10">
                <p className="text-xl tracking-[0.2em] font-mono mb-2">**** **** **** {card.lastFourDigits}</p>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] text-indigo-100/50 uppercase">Limite disponível</p>
                    <p className="text-lg font-bold">R$ {card.limit.toFixed(2)}</p>
                  </div>
                  <p className="text-xs text-indigo-100/70">{card.expiryDate}</p>
                </div>
              </div>
            </div>
            <button 
              onClick={() => onDelete(card.id)}
              className="absolute -top-2 -right-2 bg-white text-rose-500 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity border border-rose-100"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
            </button>
          </div>
        ))}

        {cards.length === 0 && !isAdding && (
          <div className="col-span-full py-12 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-[2rem] text-slate-400">
            <svg className="w-12 h-12 mb-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
            <p className="text-lg font-medium">Nenhum cartão cadastrado</p>
            <p className="text-sm">Adicione seu primeiro cartão para gerenciar despesas crédito.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CardManager;
