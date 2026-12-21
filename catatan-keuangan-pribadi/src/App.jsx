import { useEffect, useState } from 'react';
import './App.css';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';

const STORAGE_KEY = 'keuangan-pribadi-transaksi';

function loadTransactions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function App() {
  const [transactions, setTransactions] = useState(loadTransactions);
  const [editingTransaction, setEditingTransaction] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (newTransaction) => {
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  const handleUpdateTransaction = (updatedTransaction) => {
    setTransactions((prev) =>
      prev.map((item) =>
        item.id === updatedTransaction.id ? updatedTransaction : item
      )
    );
    setEditingTransaction(null);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
    if (editingTransaction?.id === id) {
      setEditingTransaction(null);
    }
  };

  const handleStartEdit = (transaction) => {
    setEditingTransaction(transaction);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingTransaction(null);
  };

  return (
    <main className="wadah">
      <header className="header-app">
        <h1>Catatan Keuangan Pribadi</h1>
        <p>Pantau saldo, pemasukan, dan pengeluaran harian langsung di browser.</p>
      </header>

      <SummaryCards transactions={transactions} />
      <TransactionForm
        key={editingTransaction ? editingTransaction.id : 'new'}
        onAddTransaction={handleAddTransaction}
        editingTransaction={editingTransaction}
        onUpdateTransaction={handleUpdateTransaction}
        onCancelEdit={handleCancelEdit}
      />
      <TransactionList
        transactions={transactions}
        onDeleteTransaction={handleDeleteTransaction}
        onEditTransaction={handleStartEdit}
        editingId={editingTransaction?.id}
      />
    </main>
  );
}

export default App;