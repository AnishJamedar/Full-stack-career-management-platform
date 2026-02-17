import { useState } from 'react';
import PropTypes from 'prop-types';
import { STAGES } from './stageOptions.js';

const initialState = {
  candidateName: '',
  candidateEmail: '',
  roleApplied: '',
  source: '',
  notes: '',
  stage: 'applied',
};

const ApplicationForm = ({ onCreate }) => {
  const [form, setForm] = useState(initialState);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onCreate(form);
    setForm(initialState);
  };

  return (
    <form className="card" onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.75rem' }}>
      <h3 style={{ marginTop: 0 }}>Add candidate</h3>
      <input
        required
        name="candidateName"
        placeholder="Candidate name"
        value={form.candidateName}
        onChange={handleChange}
      />
      <input required name="candidateEmail" placeholder="Candidate email" value={form.candidateEmail} onChange={handleChange} />
      <input required name="roleApplied" placeholder="Role" value={form.roleApplied} onChange={handleChange} />
      <input name="source" placeholder="Source" value={form.source} onChange={handleChange} />
      <select name="stage" value={form.stage} onChange={handleChange}>
        {STAGES.map((stage) => (
          <option key={stage} value={stage}>
            {stage}
          </option>
        ))}
      </select>
      <textarea name="notes" placeholder="Notes" rows="3" value={form.notes} onChange={handleChange} />
      <button type="submit" style={{ padding: '0.75rem' }}>
        Save
      </button>
    </form>
  );
};

ApplicationForm.propTypes = {
  onCreate: PropTypes.func.isRequired,
};

export default ApplicationForm;
