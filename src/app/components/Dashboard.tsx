import { Link } from 'react-router-dom';
import { TrendingUp, CheckCircle2, Bell, ChevronRight, Camera, FileText, MapPin, AlertTriangle, CheckSquare } from 'lucide-react';

const stats = [
  { label: 'Avance', value: '67%', change: '+5%', color: '#6EE05A' },
  { label: 'Personal', value: '24', change: '3 equipos', color: '#5BA3FF' },
  { label: 'Alertas', value: '3', change: '1 crítica', color: '#FF5A5A' },
  { label: 'Actividades', value: '8/12', change: '4 pend.', color: '#F5B830' },
];

const quickActions = [
  { icon: FileText, label: 'Reporte Diario', color: '#5BA3FF', path: '/reportes' },
  { icon: Camera, label: 'Tomar Foto', color: '#6EE05A', path: '/evidencia' },
  { icon: CheckSquare, label: 'Pendientes', color: '#FF7A3D', path: '/minutas' },
  { icon: AlertTriangle, label: 'Incidente', color: '#FF5A5A', path: '/alertas' },
];

const recentActivities = [
  { title: 'Colado losa nivel 3', status: 'progress', time: 'Hace 30 min', icon: TrendingUp, color: '#5BA3FF' },
  { title: 'Material eléctrico', status: 'completed', time: 'Hace 2 hrs', icon: CheckCircle2, color: '#6EE05A' },
  { title: 'Inspección obra negra', status: 'scheduled', time: '14:00 hrs', icon: AlertTriangle, color: '#FF7A3D' },
  { title: 'Reporte diario enviado', status: 'completed', time: 'Hace 4 hrs', icon: CheckCircle2, color: '#6EE05A' },
];

export default function Dashboard() {
  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Custom Header */}
      <div style={{ backgroundColor: '#1A1F1A' }} className="border-b safe-area-inset-top" style={{ borderColor: '#222422', backgroundColor: '#1A1F1A' }}>
        <div className="h-20 px-4 flex flex-col justify-center">
          <div className="flex items-center gap-1.5 mb-1">
            <span className="text-[11px]" style={{ color: '#6EE05A' }}>📍</span>
            <span className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: '#6EE05A' }}>
              TORRE RESIDENCIAL CENTRAL
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[11px]" style={{ color: '#7A7D79' }}>Miércoles, 28 de Mayo 2026</span>
            <Link to="/minutas" className="px-2 py-1 rounded-full flex items-center gap-1.5 active:scale-95 transition-transform" style={{ backgroundColor: '#FF5A5A' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              <span className="text-[11px] font-semibold text-white">3 pendientes hoy</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-20">
        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-2 p-4">
          {stats.map((stat, i) => (
            <div key={i} className="rounded-xl p-3" style={{ backgroundColor: '#191B19' }}>
              <div className={i === 0 ? "text-[28px] font-bold mb-1" : "text-[22px] font-bold mb-1"} style={{ color: stat.color }}>
                {stat.value}
              </div>
              <div className="text-[11px] font-semibold mb-1" style={{ color: '#7A7D79' }}>{stat.label}</div>
              <div className="text-[11px]" style={{ color: '#7A7D79' }}>{stat.change}</div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="px-4 pb-4">
          <h2 className="text-[13px] font-bold mb-3" style={{ color: '#F0F0EE' }}>Acciones Rápidas</h2>
          <div className="grid grid-cols-4 gap-1.5">
            {quickActions.map((action, i) => (
              <Link
                key={i}
                to={action.path}
                className="flex flex-col items-center gap-2 active:scale-95 transition-transform min-h-[44px]"
              >
                <div
                  className="w-14 h-14 rounded-[14px] flex items-center justify-center"
                  style={{
                    backgroundColor: `${action.color}21`,
                    border: `1px solid ${action.color}45`
                  }}
                >
                  <action.icon className="w-6 h-6" strokeWidth={2} style={{ color: action.color }} />
                </div>
                <span className="text-[11px] font-semibold text-center leading-tight" style={{ color: '#AAAAAA' }}>
                  {action.label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="px-4 pb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[13px] font-bold" style={{ color: '#F0F0EE' }}>Actividad Reciente</h2>
            <Link to="/bitacora" className="text-[13px] font-semibold active:scale-95 transition-transform" style={{ color: '#F5B830' }}>
              Ver todo
            </Link>
          </div>
          <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#191B19' }}>
            {recentActivities.map((activity, i) => (
              <Link
                key={i}
                to="/bitacora"
                className="flex items-center gap-3 px-4 min-h-[56px] active:bg-black/20 transition-colors"
                style={{ borderBottom: i < recentActivities.length - 1 ? '1px solid #222422' : 'none' }}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${activity.color}1A` }}
                >
                  <activity.icon className="w-5 h-5" style={{ color: activity.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold" style={{ color: '#F0F0EE' }}>{activity.title}</div>
                  <div className="text-[11px]" style={{ color: '#7A7D79' }}>{activity.time}</div>
                </div>
                <ChevronRight className="w-4 h-4 flex-shrink-0" style={{ color: '#3A3D39' }} />
              </Link>
            ))}
          </div>
        </div>

        {/* Alerts Card */}
        <div className="px-4 pb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[13px] font-bold" style={{ color: '#F0F0EE' }}>Alertas Críticas</h2>
            <Link to="/alertas" className="text-[13px] font-semibold active:scale-95 transition-transform" style={{ color: '#F5B830' }}>
              Ver todo
            </Link>
          </div>
          <div className="space-y-2">
            <Link
              to="/alertas"
              className="block rounded-lg p-4 active:scale-[0.98] transition-transform"
              style={{
                backgroundColor: '#FF5A5A1A',
                borderLeft: '4px solid #FF5A5A'
              }}
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#FF5A5A' }} />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold" style={{ color: '#F0F0EE' }}>
                    Retraso en cimentación zona B
                  </div>
                  <div className="text-[11px] mt-1" style={{ color: '#7A7D79' }}>Hace 2 horas</div>
                </div>
              </div>
            </Link>
            <Link
              to="/alertas"
              className="block rounded-lg p-4 active:scale-[0.98] transition-transform"
              style={{
                backgroundColor: '#FF7A3D1A',
                borderLeft: '4px solid #FF7A3D'
              }}
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#FF7A3D' }} />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold" style={{ color: '#F0F0EE' }}>
                    Material de acabados retrasado
                  </div>
                  <div className="text-[11px] mt-1" style={{ color: '#7A7D79' }}>Hace 4 horas</div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
