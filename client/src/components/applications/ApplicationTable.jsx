import PropTypes from 'prop-types';
import { STAGES } from './stageOptions.js';

const ApplicationTable = ({ applications, onStageChange, onDelete }) => {
  return (
    <div className="card" style={{ overflowX: 'auto' }}>
      <h3 style={{ marginTop: 0 }}>Applications</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th align="left">Candidate</th>
            <th align="left">Role</th>
            <th>Stage</th>
            <th>Source</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app._id}>
              <td>{app.candidateName}</td>
              <td>{app.roleApplied}</td>
              <td>
                <select
                  value={app.stage}
                  onChange={(e) => onStageChange(app._id, { stage: e.target.value })}
                >
                  {STAGES.map((stage) => (
                    <option key={stage} value={stage}>
                      {stage}
                    </option>
                  ))}
                </select>
              </td>
              <td>{app.source}</td>
              <td>
                <button onClick={() => onDelete(app._id)} style={{ background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', padding: '0.25rem 0.75rem' }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

ApplicationTable.propTypes = {
  applications: PropTypes.arrayOf(PropTypes.object).isRequired,
  onStageChange: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default ApplicationTable;
