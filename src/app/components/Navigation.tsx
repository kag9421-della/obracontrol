import { Link, useLocation } from 'react-router-dom';
import { Home, FileText, Camera, Plus, Menu } from 'lucide-react';

const navItems = [
  { path: '/', icon: Home, label: 'Inicio' },
  { path: '/reportes', icon: FileText, label: 'Reportes' },
  { path: '/nueva', icon: Plus, label: '', isAction: true },
  { path: '/evidencia', icon: Camera, label: 'Fotos' },
  { path: '/menu', icon: Menu, label: 'Más' },
];

export default function Navigation() {
  const location = useLocation();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 safe-area-inset-bottom border-t"
      style={{ backgroundColor: '#1A1F1A', borderColor: '#222422' }}
    >
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;

          if (item.isAction) {
            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-center justify-center -mt-6 rounded-full shadow-lg active:scale-95 transition-transform"
                style={{
                  width: '56px',
                  height: '56px',
                  backgroundColor: '#F5B830'
                }}
              >
                <item.icon className="w-7 h-7" strokeWidth={2.5} style={{ color: '#111412' }} />
              </Link>
            );
          }

          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex flex-col items-center justify-center gap-1 px-4 py-2 min-w-[60px] active:scale-95 transition-all"
            >
              <item.icon
                className="w-6 h-6"
                strokeWidth={isActive ? 2.5 : 2}
                style={{ color: isActive ? '#6EE05A' : '#7A7D79' }}
              />
              <span
                className="text-[11px] font-medium"
                style={{ color: isActive ? '#6EE05A' : '#7A7D79' }}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function MobileHeader({ title, backButton, action }: {
  title: string;
  backButton?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div
      className="sticky top-0 z-20 backdrop-blur-lg border-b safe-area-inset-top"
      style={{ backgroundColor: '#1A1F1A', borderColor: '#222422' }}
    >
      <div className="flex items-center justify-between h-14 px-4">
        <div className="w-10">
          {backButton}
        </div>
        <h1 className="font-semibold text-center flex-1" style={{ color: '#F0F0EE' }}>{title}</h1>
        <div className="w-10 flex justify-end">
          {action}
        </div>
      </div>
    </div>
  );
}
