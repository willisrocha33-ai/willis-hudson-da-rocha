
import React, { useState } from 'react';
import { Transaction, TransactionType, Category, CreditCard } from '../types';

interface TransactionFormProps {
  onSubmit: (transaction: Transaction) => void;
  cards: CreditCard[];
}

const TransactionForm: React.FC<TransactionFormProps> = ({ onSubmit, cards }) => {
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>(Category.OTHER);
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [cardId, setCardId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type,
      amount: parseFloat(amount),
      category,
      description,
      date,
      cardId: cardId || undefined
    };

    onSubmit(newTransaction);
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 space-y-6">
      <h3 className="text-2xl font-bold text-slate-900 mb-6">Nova Transação</h3>

      {/* Type Toggle */}
      <div className="flex bg-slate-100 p-1 rounded-2xl">
        <button
          type="button"
          onClick={() => setType(TransactionType.EXPENSE)}
          className={`flex-1 py-2 px-4 rounded-xl text-sm font-semibold transition ${type === TransactionType.EXPENSE ? 'bg-white shadow-sm text-rose-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Despesa
        </button>
        <button
          type="button"
          onClick={() => setType(TransactionType.INCOME)}
          className={`flex-1 py-2 px-4 rounded-xl text-sm font-semibold transition ${type === TransactionType.INCOME ? 'bg-white shadow-sm text-emerald-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Receita
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Valor (R$)</label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0,00"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition text-lg font-bold"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Descrição</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ex: Aluguel, Supermercado..."
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Categoria</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition"
            >
              {Object.values(Category).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Data</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              required
            />
          </div>
        </div>

        {type === TransactionType.EXPENSE && cards.length > 0 && (
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Pagamento (Opcional)</label>
            <select
              value={cardId}
              onChange={(e) => setCardId(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition"
            >
              <option value="">Saldo da Conta</option>
              {cards.map(card => (
                <option key={card.id} value={card.id}>{card.name} (**** {card.lastFourDigits})</option>
              ))}
            </select>
          </div>
        )}
      </div>

      <button
        type="submit"
        className={`w-full py-4 rounded-2xl text-white font-bold text-lg shadow-lg transition-all ${type === TransactionType.EXPENSE ? 'bg-rose-500 hover:bg-rose-600 shadow-rose-100' : 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-100'}`}
      >
        Confirmar {type === TransactionType.EXPENSE ? 'Gasto' : 'Receita'}
      </button>
    </form>
  );
};

export default TransactionForm;
