import { Link } from 'react-router-dom';
import { TrendingUp, ClipboardList, Truck, Users, AlertCircle, Calendar, FolderOpen, Settings, LogOut, User, ChevronRight } from 'lucide-react';
import { MobileHeader } from './Navigation';

const menuSections = [
  {
    title: 'Gestión',
    items: [
      { icon: TrendingUp, label: 'Control de Avances', path: '/avances', badge: '85%' },
      { icon: ClipboardList, label: 'Pendientes', path: '/minutas', badge: '4', badgeColor: 'bg-[#F97316]' },
      { icon: ClipboardList, label: 'Minutas', path: '/minutas' },
      { icon: Truck, label: 'Maquinaria y Equipo', path: '/maquinaria' },
      { icon: AlertCircle, label: 'Alertas e Incidencias', path: '/alertas', badge: '3', badgeColor: 'bg-destructive' },
    ],
  },
  {
    title: 'Información',
    items: [
      { icon: Calendar, label: 'Bitácora de Obra', path: '/bitacora' },
      { icon: FolderOpen, label: 'Documentos', path: '/documentos' },
      { icon: Users, label: 'Portal del Cliente', path: '/cliente' },
    ],
  },
  {
    title: 'Cuenta',
    items: [
      { icon: User, label: 'Mi Perfil', path: '/perfil' },
      { icon: Settings, label: 'Configuración', path: '/configuracion' },
    ],
  },
];

export default function MenuScreen() {
  return (
    <div className="h-screen flex flex-col" style={{ backgroundColor: '#111412' }}>
      <MobileHeader title="Menú" />

      <div className="flex-1 overflow-y-auto pb-20">
        {/* User Profile Card */}
        <div className="p-5 m-4 rounded-2xl" style={{ backgroundColor: '#F5B830' }}>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-semibold" style={{ backgroundColor: '#00000020', color: '#111412' }}>
              JM
            </div>
            <div className="flex-1">
              <div className="font-semibold" style={{ color: '#111412' }}>Jorge Martínez</div>
              <div className="text-sm opacity-90" style={{ color: '#111412' }}>Supervisor de Obra</div>
              <div className="text-xs opacity-75 mt-1" style={{ color: '#111412' }}>Torre Residencial Central</div>
            </div>
          </div>
        </div>

        {/* Menu Sections */}
        {menuSections.map((section, i) => (
          <div key={i} className="mb-6">
            <div className="px-6 py-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#7A7D79' }}>
                {section.title}
              </h3>
            </div>
            <div className="border-y divide-y" style={{ backgroundColor: '#191B19', borderColor: '#222422' }}>
              {section.items.map((item, j) => (
                <Link
                  key={j}
                  to={item.path}
                  className="flex items-center gap-4 px-6 py-4 active:bg-black/20 transition-colors"
                  style={{ borderColor: '#222422' }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#222422' }}>
                    <item.icon className="w-5 h-5" style={{ color: '#F0F0EE' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium" style={{ color: '#F0F0EE' }}>{item.label}</div>
                  </div>
                  {item.badge && (
                    <div className={`px-2 py-0.5 ${item.badgeColor || 'bg-primary'} text-white text-xs font-semibold rounded-full`}>
                      {item.badge}
                    </div>
                  )}
                  <ChevronRight className="w-5 h-5 flex-shrink-0" style={{ color: '#7A7D79' }} />
                </Link>
              ))}
            </div>
          </div>
        ))}

        {/* Sign Out */}
        <div className="px-4 pb-4">
          <button className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-2xl active:scale-[0.98] transition-transform" style={{ backgroundColor: '#FF5A5A1A', color: '#FF5A5A' }}>
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Cerrar Sesión</span>
          </button>
        </div>

        {/* App Info */}
        <div className="text-center text-xs pb-8" style={{ color: '#7A7D79' }}>
          ObraControl v1.0.0
        </div>
      </div>
    </div>
  );
}
