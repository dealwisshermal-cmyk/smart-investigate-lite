import { useState } from 'react';
import { createMessage } from '../api';

export default function CreateMessageModal({ onClose, refresh }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async () => {
    await createMessage({ name, description });
    refresh();
    onClose();
  };

  return (
    <div style={styles.modal}>
      <h2>Create Message Case</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={handleSubmit}>Create</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  );
}

const styles = {
  modal: {
    background: '#fff',
    padding: '20px',
    border: '1px solid #ccc'
  }
};