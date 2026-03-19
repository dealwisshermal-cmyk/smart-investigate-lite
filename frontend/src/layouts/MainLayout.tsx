import Sidebar from '../components/Sidebar';

type Props = {
  children: React.ReactNode;
  onCreate: () => void;
};

export default function MainLayout({ children, onCreate }: Props) {
  return (
    <div style={container}>
      <Sidebar onCreate={onCreate} />

      <div style={content}>
        {children}
      </div>
    </div>
  );
}

const container = {
  display: 'flex',
  height: '100vh',
  background: '#f5f6fa'
};

const content = {
  flex: 1,
  padding: '20px'
};