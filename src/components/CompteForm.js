import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

const INITIAL = { solde: '', dateCreation: '', type: 'COURANT' };

function CompteForm({ onAdded }) {
  const [compte, setCompte] = useState(INITIAL);

  const handleChange = (e) => {
    setCompte({ ...compte, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...compte, solde: parseFloat(compte.solde) };
    axios.post(`${API_BASE_URL}/comptes`, payload)
      .then(() => {
        alert('Compte ajouté');
        setCompte(INITIAL);
        if (onAdded) onAdded();   // recharge la liste
      })
      .catch(error => {
        console.error(error);
        alert("Erreur lors de l'ajout du compte");
      });
  };

  return (
    <div className="container mt-4">
      <h2>Ajouter un Compte</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Solde</label>
          <input type="number" step="0.01" name="solde" className="form-control"
                 value={compte.solde} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Date de Création</label>
          <input type="date" name="dateCreation" className="form-control"
                 value={compte.dateCreation} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Type</label>
          <select name="type" className="form-select" value={compte.type} onChange={handleChange}>
            <option value="COURANT">Courant</option>
            <option value="EPARGNE">Épargne</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary">Ajouter</button>
      </form>
    </div>
  );
}

export default CompteForm;
