import React, { useState, useEffect } from 'react';
import {
  getAllAccounts,
  getAccountByName,
  createAccount,
  updateAccount,
  deleteAccount,
} from '../api/accountsApi';

const ACCOUNT_TYPES = ['Checking', 'Savings'];

const formatBalance = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(
    parseFloat(value) || 0
  );

const AccountsPage = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAccount, setNewAccount] = useState({ accountNumber: '', balance: '', accountType: 'Checking', customerId: '' });
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ accountNumber: '', balance: '', accountType: 'Checking', customerId: '' });

  const fetchAll = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getAllAccounts();
      setAccounts(res.data);
    } catch {
      setError('Failed to fetch accounts.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search.trim()) return fetchAll();
    setLoading(true);
    setError(null);
    try {
      const res = await getAccountByName(search);
      setAccounts(res.data);
    } catch {
      setError('Search failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createAccount({
        ...newAccount,
        balance: parseFloat(newAccount.balance),
        customerId: parseInt(newAccount.customerId),
      });
      setNewAccount({ accountNumber: '', balance: '', accountType: 'Checking', customerId: '' });
      setShowAddForm(false);
      fetchAll();
    } catch {
      setError('Failed to create account.');
    }
  };

  const handleEditSave = async (id) => {
    try {
      await updateAccount(id, {
        ...editData,
        balance: parseFloat(editData.balance),
        customerId: parseInt(editData.customerId),
      });
      setEditingId(null);
      fetchAll();
    } catch {
      setError('Failed to update account.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this account?')) return;
    try {
      await deleteAccount(id);
      fetchAll();
    } catch {
      setError('Failed to delete account.');
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Accounts</h1>
        <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
          {showAddForm ? 'Cancel' : '+ Add Account'}
        </button>
      </div>

      {showAddForm && (
        <form className="form-card" onSubmit={handleCreate}>
          <h3>New Account</h3>
          <input
            className="input"
            placeholder="Account Number"
            value={newAccount.accountNumber}
            onChange={(e) => setNewAccount({ ...newAccount, accountNumber: e.target.value })}
            required
          />
          <input
            className="input"
            placeholder="Balance"
            type="number"
            step="0.01"
            value={newAccount.balance}
            onChange={(e) => setNewAccount({ ...newAccount, balance: e.target.value })}
            required
          />
          <select
            className="input"
            value={newAccount.accountType}
            onChange={(e) => setNewAccount({ ...newAccount, accountType: e.target.value })}
          >
            {ACCOUNT_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
          <input
            className="input"
            placeholder="Customer ID"
            type="number"
            value={newAccount.customerId}
            onChange={(e) => setNewAccount({ ...newAccount, customerId: e.target.value })}
            required
          />
          <button className="btn btn-primary" type="submit">Create</button>
        </form>
      )}

      <div className="toolbar">
        <form className="search-form" onSubmit={handleSearch}>
          <input
            className="input"
            placeholder="Search by customer name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn" type="submit">Search</button>
          <button className="btn" type="button" onClick={() => { setSearch(''); fetchAll(); }}>
            All
          </button>
        </form>
      </div>

      {error && <div className="error">{error}</div>}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Account #</th>
              <th>Type</th>
              <th>Balance</th>
              <th>Customer ID</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {accounts.length === 0 && (
              <tr><td colSpan={6} className="empty">No accounts found.</td></tr>
            )}
            {accounts.map((a) =>
              editingId === a.id ? (
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>
                    <input className="input input-sm" value={editData.accountNumber} onChange={(e) => setEditData({ ...editData, accountNumber: e.target.value })} />
                  </td>
                  <td>
                    <select className="input input-sm" value={editData.accountType} onChange={(e) => setEditData({ ...editData, accountType: e.target.value })}>
                      {ACCOUNT_TYPES.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </td>
                  <td>
                    <input className="input input-sm" type="number" step="0.01" value={editData.balance} onChange={(e) => setEditData({ ...editData, balance: e.target.value })} />
                  </td>
                  <td>
                    <input className="input input-sm" type="number" value={editData.customerId} onChange={(e) => setEditData({ ...editData, customerId: e.target.value })} />
                  </td>
                  <td className="actions">
                    <button className="btn btn-sm btn-primary" onClick={() => handleEditSave(a.id)}>Save</button>
                    <button className="btn btn-sm" onClick={() => setEditingId(null)}>Cancel</button>
                  </td>
                </tr>
              ) : (
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>{a.accountNumber}</td>
                  <td>
                    <span className={`badge ${a.accountType === 'Savings' ? 'badge-green' : 'badge-blue'}`}>
                      {a.accountType}
                    </span>
                  </td>
                  <td>{formatBalance(a.balance)}</td>
                  <td>{a.customerId}</td>
                  <td className="actions">
                    <button
                      className="btn btn-sm"
                      onClick={() => { setEditingId(a.id); setEditData({ accountNumber: a.accountNumber, balance: a.balance, accountType: a.accountType, customerId: a.customerId }); }}
                    >
                      Edit
                    </button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(a.id)}>Delete</button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AccountsPage;
