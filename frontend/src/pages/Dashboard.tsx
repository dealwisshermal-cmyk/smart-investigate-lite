import { useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import CreateMessageModal from '../components/CreateMessageModal';

export default function Dashboard() {
  const [showModal, setShowModal] = useState(false);

  return (
    <MainLayout onCreate={() => setShowModal(true)}>
      <h1>Dashboard</h1>

      {showModal && (
        <CreateMessageModal onClose={() => setShowModal(false)} />
      )}
    </MainLayout>
  );
}