import PropTypes from 'prop-types';

const AnalyticsSummary = ({ funnel, sources }) => {
  if (!funnel) return null;
  return (
    <section style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Stage conversion</h3>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {funnel.conversion?.map((item) => (
            <li key={`${item.from}-${item.to}`} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #e5e7eb' }}>
              <span>
                {item.from} → {item.to}
              </span>
              <strong>{item.rate}%</strong>
            </li>
          ))}
        </ul>
      </div>
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Source mix</h3>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {sources.map((src) => (
            <li key={src.source} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #e5e7eb' }}>
              <span>{src.source}</span>
              <strong>{src.count}</strong>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

AnalyticsSummary.propTypes = {
  funnel: PropTypes.shape({
    conversion: PropTypes.array,
  }),
  sources: PropTypes.arrayOf(
    PropTypes.shape({
      source: PropTypes.string,
      count: PropTypes.number,
    })
  ),
};

export default AnalyticsSummary;
