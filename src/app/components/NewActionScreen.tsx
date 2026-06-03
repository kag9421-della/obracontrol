import { Link } from 'react-router-dom';
import { FileText, Camera, AlertTriangle, ClipboardList, TrendingUp, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const actions = [
  {
    icon: FileText,
    label: 'Reporte Diario',
    description: 'Crear nuevo reporte de actividades',
    color: 'bg-primary',
    path: '/reportes',
  },
  {
    icon: Camera,
    label: 'Evidencia Fotográfica',
    description: 'Capturar fotos de avance',
    color: 'bg-success',
    path: '/evidencia',
  },
  {
    icon: AlertTriangle,
    label: 'Reportar Incidente',
    description: 'Registrar alerta o incidencia',
    color: 'bg-warning',
    path: '/alertas',
  },
  {
    icon: ClipboardList,
    label: 'Nueva Minuta',
    description: 'Crear minuta de reunión',
    color: 'bg-primary',
    path: '/minutas',
  },
  {
    icon: TrendingUp,
    label: 'Actualizar Avance',
    description: 'Registrar progreso de actividades',
    color: 'bg-success',
    path: '/avances',
  },
];

export default function NewActionScreen() {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col bg-background/95 backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h1 className="font-semibold text-foreground">Nueva Acción</h1>
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-secondary active:scale-95 transition-transform"
        >
          <X className="w-5 h-5 text-foreground" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-24">
        <div className="space-y-3">
          {actions.map((action, i) => (
            <Link
              key={i}
              to={action.path}
              className="flex items-start gap-4 p-4 bg-card border border-border rounded-2xl active:scale-[0.98] transition-transform"
            >
              <div className={`w-14 h-14 ${action.color} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm`}>
                <action.icon className="w-7 h-7 text-white" strokeWidth={2} />
              </div>
              <div className="flex-1 pt-1">
                <div className="font-semibold text-foreground mb-1">{action.label}</div>
                <div className="text-sm text-muted-foreground">{action.description}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
