import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

function CompteList({ refreshKey }) {
  const [comptes, setComptes] = useState([]);
  const [error, setError] = useState(null);

  // Charge la liste au montage et a chaque changement de refreshKey
  useEffect(() => {
    axios.get(`${API_BASE_URL}/comptes`)
      .then(response => {
        setComptes(response.data);
        setError(null);
      })
      .catch(err => {
        console.error(err);
        setError("Impossible de charger les comptes (backend demarre sur le port 8082 ?)");
      });
  }, [refreshKey]);

  return (
    <div className="container mt-4">
      <h2>Liste des Comptes</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Solde</th>
            <th>Date de Création</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {comptes.map(compte => (
            <tr key={compte.id}>
              <td>{compte.id}</td>
              <td>{Number(compte.solde).toFixed(2)}</td>
              <td>{compte.dateCreation ? String(compte.dateCreation).substring(0, 10) : ''}</td>
              <td>{compte.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CompteList;
