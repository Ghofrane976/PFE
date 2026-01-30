import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AdminDashboard = () => {
  const { admin, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [demandes, setDemandes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!admin || admin.role !== 'admin') { logout(); navigate('/login'); return; }

    const fetchDemandes = async () => {
      try {
        const res = await axios.get('http://localhost:5000/demandes', { 
          headers: { Authorization: `Bearer ${admin.token}` } 
        });
        setDemandes(res.data);
      } catch { 
        logout(); navigate('/login'); 
      } finally { setLoading(false); }
    };
    fetchDemandes();
  }, [admin, logout, navigate]);

  const handleChangeStatut = async (id, statut) => {
    try {
      await axios.put(`http://localhost:5000/demandes/status/${id}`, { statut_admin: statut }, { 
        headers: { Authorization: `Bearer ${admin.token}` } 
      });
      setDemandes(prev => prev.map(d => d.id === id ? { ...d, statut_admin: statut } : d));
    } catch {
      alert('Impossible de modifier le statut');
    }
  };

  const downloadFile = async (id, field) => {
    try {
      const res = await axios.get(`http://localhost:5000/demandes/download/${id}/${field}`, {
        headers: { Authorization: `Bearer ${admin.token}` },
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', field + '.pdf'); // tu peux changer l'extension si besoin
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      alert('Impossible de télécharger le document');
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div style={{ padding:'20px' }}>
      <h2>Dashboard Admin</h2>
      <ul>
        {demandes.map(d => (
          <li key={d.id} style={{ border:'1px solid #ccc', margin:'10px', padding:'10px' }}>
            <p><strong>{d.nom_association}</strong> - {d.email}</p>
            <p>Statut admin: {d.statut_admin}</p>
            <button onClick={() => handleChangeStatut(d.id,'acceptee')}>Accepter</button>
            <button onClick={() => handleChangeStatut(d.id,'refusee')}>Refuser</button>
            <p>
              {['doc_statut','doc_autorisation','doc_registre','doc_cin'].map(doc =>
                <button 
                  key={doc} 
                  onClick={() => downloadFile(d.id, doc)} 
                  style={{ marginRight: '5px', cursor: 'pointer' }}
                >
                  {doc}
                </button>
              )}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminDashboard;
