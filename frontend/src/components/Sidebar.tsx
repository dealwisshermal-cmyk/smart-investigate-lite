import { useState } from 'react';

type Props = {
  onCreate: () => void;
};

export default function Sidebar({ onCreate }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div style={sidebar}>
      <h2 style={{ marginBottom: '30px' }}>TraceIT</h2>

      <div>
        <div
          onClick={() => setOpen(!open)}
          style={menuItem(open)}
        >
          ➕ Create
        </div>

        {open && (
          <div style={{ marginLeft: '15px', marginTop: '10px' }}>
            <div onClick={onCreate} style={subItem}>
              📩 Message
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const sidebar = {
  width: '240px',
  height: '100vh',
  background: 'linear-gradient(180deg, #6a5cff, #5b3df5)',
  color: '#fff',
  padding: '20px'
};

const menuItem = (open: boolean) => ({
  cursor: 'pointer',
  padding: '10px',
  borderRadius: '8px',
  background: open ? 'rgba(255,255,255,0.2)' : 'transparent'
});

const subItem = {
  padding: '8px',
  cursor: 'pointer',
  borderRadius: '6px'
};