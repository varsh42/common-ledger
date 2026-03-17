import { Outlet } from 'react-router-dom';
import { Navbar, Breadcrumbs } from './components/Navigation';

export default function Layout() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%' }}>
      <Navbar />
      <Breadcrumbs />
      <main style={{ flex: 1, width: '100%' }}>
        <Outlet />
      </main>
    </div>
  );
}
