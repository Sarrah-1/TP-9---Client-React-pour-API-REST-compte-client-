import React, { useState } from 'react';
import CompteList from './components/CompteList';
import CompteForm from './components/CompteForm';

function App() {
  // Incremente apres chaque ajout pour recharger la liste
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div>
      <CompteForm onAdded={() => setRefreshKey(k => k + 1)} />
      <CompteList refreshKey={refreshKey} />
    </div>
  );
}

export default App;
