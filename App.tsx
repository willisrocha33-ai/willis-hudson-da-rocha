
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Transaction, CreditCard, TransactionType, Category, Notification } from './types';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import CardManager from './components/CardManager';
import TransactionList from './components/TransactionList';
import NotificationCenter from './components/NotificationCenter';
import { getFinancialInsights } from './services/geminiService';

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('ff_transactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [cards, setCards] = useState<CreditCard[]>(() => {
    const saved = localStorage.getItem('ff_cards');
    return saved ? JSON.parse(saved) : [];
  });

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [aiInsight, setAiInsight] = useState<string>('Carregando conselhos financeiros...');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'transactions' | 'cards'>('dashboard');
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('ff_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('ff_cards', JSON.stringify(cards));
  }, [cards]);

  const addNotification = useCallback((title: string, message: string, type: 'info' | 'warning' | 'success') => {
    const newNotification: Notification = {
      id: Date.now().toString(),
      title,
      message,
      type,
      timestamp: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [newNotification, ...prev]);
  }, []);

  const handleAddTransaction = (newTransaction: Transaction) => {
    setTransactions(prev => [newTransaction, ...prev]);
    setIsFormOpen(false);

    // Spending notification logic
    if (newTransaction.type === TransactionType.EXPENSE) {
      if (newTransaction.amount > 500) {
        addNotification(
          'Alerta de Gasto Elevado',
          `Você registrou uma despesa de R$ ${newTransaction.amount.toFixed(2)} em ${newTransaction.category}.`,
          'warning'
        );
      } else {
        addNotification(
          'Gasto Registrado',
          `${newTransaction.description || 'Nova despesa'} de R$ ${newTransaction.amount.toFixed(2)} adicionada.`,
          'info'
        );
      }
    } else {
      addNotification(
        'Receita Recebida',
        `Parabéns! Você recebeu R$ ${newTransaction.amount.toFixed(2)}.`,
        'success'
      );
    }
  };

  const handleAddCard = (newCard: CreditCard) => {
    setCards(prev => [...prev, newCard]);
    addNotification('Cartão Adicionado', `O cartão ${newCard.name} foi cadastrado com sucesso.`, 'success');
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const handleDeleteCard = (id: string) => {
    setCards(prev => prev.filter(c => c.id !== id));
  };

  const fetchInsights = useCallback(async () => {
    const insight = await getFinancialInsights(transactions);
    setAiInsight(insight);
  }, [transactions]);

  useEffect(() => {
    fetchInsights();
  }, [fetchInsights]);

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar - Desktop */}
      <aside className="w-full md:w-64 bg-slate-900 text-white p-6 flex flex-col">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-indigo-500 p-2 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <h1 className="text-xl font-bold tracking-tight">Ca$h</h1>
        </div>

        <nav className="flex-1 space-y-2">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${activeTab === 'dashboard' ? 'bg-indigo-600' : 'hover:bg-slate-800'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('transactions')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${activeTab === 'transactions' ? 'bg-indigo-600' : 'hover:bg-slate-800'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
            Transações
          </button>
          <button 
            onClick={() => setActiveTab('cards')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${activeTab === 'cards' ? 'bg-indigo-600' : 'hover:bg-slate-800'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
            Cartões
          </button>
        </nav>

        <div className="mt-auto p-4 bg-slate-800 rounded-2xl border border-slate-700">
          <p className="text-xs font-semibold text-slate-400 uppercase mb-2">AI Advisor</p>
          <p className="text-sm leading-relaxed text-slate-200">{aiInsight}</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto h-screen relative">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              {activeTab === 'dashboard' ? 'Resumo Financeiro' : activeTab === 'transactions' ? 'Minhas Transações' : 'Gerenciar Cartões'}
            </h2>
            <p className="text-slate-500">Bem-vindo de volta ao seu controle financeiro.</p>
          </div>
          <div className="flex items-center gap-4">
            <NotificationCenter notifications={notifications} onClear={() => setNotifications([])} />
            <button 
              onClick={() => setIsFormOpen(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 shadow-lg shadow-indigo-100 transition-all font-medium"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
              Adicionar
            </button>
          </div>
        </header>

        {activeTab === 'dashboard' && <Dashboard transactions={transactions} cards={cards} />}
        {activeTab === 'transactions' && <TransactionList transactions={transactions} onDelete={handleDeleteTransaction} />}
        {activeTab === 'cards' && <CardManager cards={cards} onAdd={handleAddCard} onDelete={handleDeleteCard} />}

        {/* Modal Overlay */}
        {isFormOpen && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl relative overflow-hidden animate-in fade-in zoom-in duration-200">
              <button 
                onClick={() => setIsFormOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
              <TransactionForm onSubmit={handleAddTransaction} cards={cards} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
