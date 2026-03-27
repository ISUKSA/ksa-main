import { Outlet } from 'react-router-dom';
import { MainNav } from './MainNav';

export function MainLayout() {
  return (
    <div className="min-h-screen bg-background">
      <MainNav />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
