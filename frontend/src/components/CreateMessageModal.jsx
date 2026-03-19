import { useState } from 'react';

export default function CreateMessageModal({ onClose }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  return (
    <div style={overlay}>
      <div style={modal}>
        <h2>Create Message Case</h2>

        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={input}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={input}
        />

        <div style={{ marginTop: '15px' }}>
          <button style={primaryBtn}>Create</button>
          <button style={secondaryBtn} onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

const overlay = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  background: 'rgba(0,0,0,0.4)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
};

const modal = {
  background: '#fff',
  padding: '25px',
  borderRadius: '12px',
  width: '350px',
  boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
};

const input = {
  width: '100%',
  padding: '10px',
  marginTop: '10px',
  borderRadius: '8px',
  border: '1px solid #ccc'
};

const primaryBtn = {
  background: '#6a5cff',
  color: '#fff',
  padding: '10px 15px',
  border: 'none',
  borderRadius: '8px',
  marginRight: '10px',
  cursor: 'pointer'
};

const secondaryBtn = {
  background: '#eee',
  padding: '10px 15px',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer'
};