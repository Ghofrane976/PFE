import { useState } from 'react';
import axios from 'axios';

const HomePage = () => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nom_association: '',
    email: '',
    telephone: '',
    adresse: '',
    responsable: '',
    doc_statut: null,
    doc_autorisation: null,
    doc_registre: null,
    doc_cin: null
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] }); // pour les fichiers
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        if (formData[key]) data.append(key, formData[key]);
      });

      const res = await axios.post('http://localhost:5000/demandes', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setMessage(res.data.message);
      setFormData({
        nom_association: '',
        email: '',
        telephone: '',
        adresse: '',
        responsable: '',
        doc_statut: null,
        doc_autorisation: null,
        doc_registre: null,
        doc_cin: null
      });
      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur serveur');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Bienvenue sur le portail des associations</h1>
      <button
        onClick={() => setShowForm(!showForm)}
        style={{ padding: '10px 20px', marginBottom: '20px', backgroundColor: '#ffcc00', border: 'none', cursor: 'pointer' }}
      >
        {showForm ? 'Annuler' : 'Ajouter une demande'}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ maxWidth: '600px', marginTop: '20px' }}>
          <input type="text" name="nom_association" placeholder="Nom association" value={formData.nom_association} onChange={handleChange} required style={{ width: '100%', marginBottom: '10px', padding: '8px' }} />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required style={{ width: '100%', marginBottom: '10px', padding: '8px' }} />
          <input type="text" name="telephone" placeholder="Téléphone" value={formData.telephone} onChange={handleChange} required style={{ width: '100%', marginBottom: '10px', padding: '8px' }} />
          <textarea name="adresse" placeholder="Adresse" value={formData.adresse} onChange={handleChange} required style={{ width: '100%', marginBottom: '10px', padding: '8px' }} />
          <input type="text" name="responsable" placeholder="Responsable" value={formData.responsable} onChange={handleChange} required style={{ width: '100%', marginBottom: '10px', padding: '8px' }} />

          <label>Document Statut:</label>
          <input type="file" name="doc_statut" onChange={handleChange} required style={{ marginBottom: '10px', width: '100%' }} />
          <label>Document Autorisation:</label>
          <input type="file" name="doc_autorisation" onChange={handleChange} required style={{ marginBottom: '10px', width: '100%' }} />
          <label>Document Registre:</label>
          <input type="file" name="doc_registre" onChange={handleChange} required style={{ marginBottom: '10px', width: '100%' }} />
          <label>Document CIN:</label>
          <input type="file" name="doc_cin" onChange={handleChange} required style={{ marginBottom: '10px', width: '100%' }} />

          <button type="submit" disabled={loading} style={{ padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer' }}>
            {loading ? 'Envoi...' : 'Envoyer la demande'}
          </button>
        </form>
      )}

      {message && <p style={{ color: 'green', marginTop: '20px' }}>{message}</p>}
      {error && <p style={{ color: 'red', marginTop: '20px' }}>{error}</p>}
    </div>
  );
};

export default HomePage;
