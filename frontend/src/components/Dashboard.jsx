import { useEffect, useState } from 'react';
import { getMessages } from '../api';
import CreateMessageModal from './CreateMessageModal';

export default function Dashboard() {
  const [messages, setMessages] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const loadMessages = async () => {
    const res = await getMessages();
    setMessages(res.data);
  };

  useEffect(() => {
    loadMessages();
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>

      <button onClick={() => setShowModal(true)}>
        ➕ Create Message Case
      </button>

      {showModal && (
        <CreateMessageModal
          onClose={() => setShowModal(false)}
          refresh={loadMessages}
        />
      )}

      <ul>
        {messages.map((msg) => (
          <li key={msg.id}>
            <strong>{msg.name}</strong> - {msg.description}
          </li>
        ))}
      </ul>
    </div>
  );
}