import { AlertTriangle, AlertCircle, Info, CheckCircle2, Clock } from 'lucide-react';

const alerts = [
  {
    id: 1,
    type: 'critical',
    title: 'Retraso en Cimentación Zona B',
    description: 'La excavación presenta suelo inadecuado. Requiere estudio de mecánica de suelos adicional.',
    created: '2026-05-28T10:30:00',
    status: 'active',
    assignedTo: 'L. Torres',
    category: 'schedule',
  },
  {
    id: 2,
    type: 'warning',
    title: 'Material de Acabados por Llegar',
    description: 'Proveedor reporta retraso de 3 días en entrega de mármol para lobby.',
    created: '2026-05-28T11:45:00',
    status: 'active',
    assignedTo: 'J. Martínez',
    category: 'materials',
  },
  {
    id: 3,
    type: 'warning',
    title: 'Condiciones Climáticas Adversas',
    description: 'Pronóstico de lluvia para mañana. Considerar reprogramar colado.',
    created: '2026-05-27T16:20:00',
    status: 'active',
    assignedTo: 'J. Martínez',
    category: 'weather',
  },
  {
    id: 4,
    type: 'info',
    title: 'Inspección Municipal Programada',
    description: 'Revisión de obra negra programada para el 2 de junio.',
    created: '2026-05-27T09:00:00',
    status: 'active',
    assignedTo: 'L. Torres',
    category: 'inspection',
  },
  {
    id: 5,
    type: 'resolved',
    title: 'Ajuste en Cimbra Nivel 3',
    description: 'Se corrigió desalineación menor detectada durante supervisión.',
    created: '2026-05-26T14:30:00',
    status: 'resolved',
    assignedTo: 'A. Ramírez',
    category: 'quality',
    resolvedAt: '2026-05-26T16:00:00',
  },
  {
    id: 6,
    type: 'resolved',
    title: 'Falta de Material Eléctrico',
    description: 'Se completó entrega de cable y canalizaciones faltantes.',
    created: '2026-05-25T10:00:00',
    status: 'resolved',
    assignedTo: 'A. Ramírez',
    category: 'materials',
    resolvedAt: '2026-05-26T09:30:00',
  },
];

export default function Alerts() {
  const activeAlerts = alerts.filter(a => a.status === 'active');
  const criticalCount = activeAlerts.filter(a => a.type === 'critical').length;
  const warningCount = activeAlerts.filter(a => a.type === 'warning').length;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      {/* Header */}
      <div className="bg-card border-b border-border p-4 md:p-6 sticky top-0 z-10">
        <h1 className="text-foreground mb-4">Alertas e Incidencias</h1>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gradient-to-br from-destructive/10 to-destructive/5 border border-destructive/20 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle className="w-4 h-4 text-destructive" />
              <span className="text-sm text-muted-foreground">Críticas</span>
            </div>
            <p className="text-2xl font-semibold text-foreground">{criticalCount}</p>
          </div>
          <div className="bg-gradient-to-br from-warning/10 to-warning/5 border border-warning/20 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle className="w-4 h-4 text-warning" />
              <span className="text-sm text-muted-foreground">Advertencias</span>
            </div>
            <p className="text-2xl font-semibold text-foreground">{warningCount}</p>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-6 space-y-6">
        {/* Active Alerts */}
        <div>
          <h2 className="text-foreground mb-3">Alertas Activas</h2>
          <div className="space-y-3">
            {activeAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`bg-card border-l-4 border-r border-t border-b rounded-lg p-4 ${
                  alert.type === 'critical'
                    ? 'border-l-destructive'
                    : alert.type === 'warning'
                    ? 'border-l-warning'
                    : 'border-l-primary'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    {alert.type === 'critical' ? (
                      <AlertTriangle className="w-5 h-5 text-destructive" />
                    ) : alert.type === 'warning' ? (
                      <AlertCircle className="w-5 h-5 text-warning" />
                    ) : (
                      <Info className="w-5 h-5 text-primary" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-medium text-foreground">{alert.title}</h3>
                      <span
                        className={`px-2 py-1 rounded text-xs whitespace-nowrap ${
                          alert.type === 'critical'
                            ? 'bg-destructive/10 text-destructive'
                            : alert.type === 'warning'
                            ? 'bg-warning/10 text-warning'
                            : 'bg-primary/10 text-primary'
                        }`}
                      >
                        {alert.type === 'critical'
                          ? 'Crítica'
                          : alert.type === 'warning'
                          ? 'Advertencia'
                          : 'Informativa'}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{alert.description}</p>
                    <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>
                          {new Date(alert.created).toLocaleDateString('es-MX', {
                            day: 'numeric',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                      <span>•</span>
                      <span>Asignado: {alert.assignedTo}</span>
                      <span>•</span>
                      <span className="capitalize">{alert.category}</span>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button className="px-3 py-1.5 bg-success text-success-foreground rounded-lg hover:bg-success/90 transition-colors text-sm">
                        Marcar Resuelto
                      </button>
                      <button className="px-3 py-1.5 border border-border rounded-lg hover:bg-secondary transition-colors text-sm text-foreground">
                        Actualizar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resolved Alerts */}
        <div>
          <h2 className="text-foreground mb-3">Resueltas Recientemente</h2>
          <div className="space-y-3">
            {alerts
              .filter((a) => a.status === 'resolved')
              .map((alert) => (
                <div
                  key={alert.id}
                  className="bg-card border border-border rounded-lg p-4 opacity-60"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <CheckCircle2 className="w-5 h-5 text-success" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-foreground line-through">{alert.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{alert.description}</p>
                      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mt-2">
                        <span>Resuelto por {alert.assignedTo}</span>
                        <span>•</span>
                        <span>
                          {alert.resolvedAt &&
                            new Date(alert.resolvedAt).toLocaleDateString('es-MX', {
                              day: 'numeric',
                              month: 'short',
                            })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
