import { useEffect, useMemo, useState } from 'react';
import {
  attachToken,
  createApplicationRequest,
  deleteApplicationRequest,
  fetchFunnel,
  fetchSources,
  listApplications,
  updateApplicationRequest,
} from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
import AnalyticsSummary from './analytics/AnalyticsSummary.jsx';
import ApplicationForm from './applications/ApplicationForm.jsx';
import ApplicationTable from './applications/ApplicationTable.jsx';

const Dashboard = () => {
  const { user, token, logout } = useAuth();
  const [applications, setApplications] = useState([]);
  const [funnel, setFunnel] = useState(null);
  const [sources, setSources] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) return;
    attachToken(token);
    const load = async () => {
      try {
        const [apps, funnelRes, sourcesRes] = await Promise.all([
          listApplications(),
          fetchFunnel(),
          fetchSources(),
        ]);
        setApplications(apps.data);
        setFunnel(funnelRes.data);
        setSources(sourcesRes.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load data');
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [token]);

  const stageCounts = funnel?.stageCounts || {};
  const totalPipeline = useMemo(
    () => Object.values(stageCounts).reduce((sum, value) => sum + value, 0),
    [stageCounts]
  );

  const handleCreate = async (payload) => {
    try {
      const { data } = await createApplicationRequest(payload);
      setApplications((prev) => [data, ...prev]);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create application');
    }
  };

  const handleStageChange = async (id, updates) => {
    try {
      const { data } = await updateApplicationRequest(id, updates);
      setApplications((prev) => prev.map((app) => (app._id === id ? data : app)));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update application');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteApplicationRequest(id);
      setApplications((prev) => prev.filter((app) => app._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete application');
    }
  };

  if (isLoading) {
    return <p style={{ padding: '2rem' }}>Loading dashboard…</p>;
  }

  if (error) {
    return <p style={{ padding: '2rem', color: '#dc2626' }}>{error}</p>;
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ marginBottom: '0.25rem' }}>Hiring funnel</h1>
          <p style={{ color: '#6b7280' }}>Signed in as {user?.name}</p>
        </div>
        <button onClick={logout} style={{ padding: '0.5rem 1rem' }}>
          Logout
        </button>
      </header>

      <section style={{ marginTop: '2rem', display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        <div className="card">
          <p style={{ color: '#6b7280', margin: 0 }}>Total candidates</p>
          <h2 style={{ margin: 0 }}>{totalPipeline}</h2>
        </div>
        {Object.entries(stageCounts).map(([stage, count]) => (
          <div key={stage} className="card">
            <p style={{ color: '#6b7280', margin: 0 }}>{stage}</p>
            <h3 style={{ margin: 0 }}>{count}</h3>
          </div>
        ))}
      </section>

      <AnalyticsSummary funnel={funnel} sources={sources} />

      <section style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <ApplicationForm onCreate={handleCreate} />
        <ApplicationTable
          applications={applications}
          onStageChange={handleStageChange}
          onDelete={handleDelete}
        />
      </section>
    </div>
  );
};

export default Dashboard;
