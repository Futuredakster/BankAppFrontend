import React, { useState, useEffect } from 'react';
import {
  getAllCustomers,
  getCustomerByName,
  getAllPremiumCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from '../api/customersApi';

const CustomersPage = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCustomer, setNewCustomer] = useState({ name: '', email: '' });
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ name: '', email: '' });

  const fetchAll = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getAllCustomers();
      setCustomers(res.data);
    } catch {
      setError('Failed to fetch customers.');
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
      const res = await getCustomerByName(search);
      setCustomers(res.data);
    } catch {
      setError('Search failed.');
    } finally {
      setLoading(false);
    }
  };

  const handlePremium = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getAllPremiumCustomers();
      setCustomers(res.data);
    } catch {
      setError('Failed to fetch premium customers.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createCustomer(newCustomer);
      setNewCustomer({ name: '', email: '' });
      setShowAddForm(false);
      fetchAll();
    } catch {
      setError('Failed to create customer.');
    }
  };

  const handleEditSave = async (id) => {
    try {
      await updateCustomer(id, editData);
      setEditingId(null);
      fetchAll();
    } catch {
      setError('Failed to update customer.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this customer and all their accounts?')) return;
    try {
      await deleteCustomer(id);
      fetchAll();
    } catch {
      setError('Failed to delete customer.');
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Customers</h1>
        <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
          {showAddForm ? 'Cancel' : '+ Add Customer'}
        </button>
      </div>

      {showAddForm && (
        <form className="form-card" onSubmit={handleCreate}>
          <h3>New Customer</h3>
          <input
            className="input"
            placeholder="Name"
            value={newCustomer.name}
            onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
            required
          />
          <input
            className="input"
            placeholder="Email"
            type="email"
            value={newCustomer.email}
            onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
            required
          />
          <button className="btn btn-primary" type="submit">Create</button>
        </form>
      )}

      <div className="toolbar">
        <form className="search-form" onSubmit={handleSearch}>
          <input
            className="input"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn" type="submit">Search</button>
          <button className="btn" type="button" onClick={() => { setSearch(''); fetchAll(); }}>
            All
          </button>
        </form>
        <button className="btn btn-gold" onClick={handlePremium}>⭐ Premium</button>
      </div>

      {error && <div className="error">{error}</div>}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Accounts</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.length === 0 && (
              <tr><td colSpan={5} className="empty">No customers found.</td></tr>
            )}
            {customers.map((c) =>
              editingId === c.id ? (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>
                    <input
                      className="input input-sm"
                      value={editData.name}
                      onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    />
                  </td>
                  <td>
                    <input
                      className="input input-sm"
                      value={editData.email}
                      onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                    />
                  </td>
                  <td>{c.accounts?.length ?? 0}</td>
                  <td className="actions">
                    <button className="btn btn-sm btn-primary" onClick={() => handleEditSave(c.id)}>Save</button>
                    <button className="btn btn-sm" onClick={() => setEditingId(null)}>Cancel</button>
                  </td>
                </tr>
              ) : (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td>
                    <span className="badge badge-blue">{c.accounts?.length ?? 0}</span>
                  </td>
                  <td className="actions">
                    <button
                      className="btn btn-sm"
                      onClick={() => { setEditingId(c.id); setEditData({ name: c.name, email: c.email }); }}
                    >
                      Edit
                    </button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(c.id)}>Delete</button>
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

export default CustomersPage;
