import { Plus, Calendar, Users, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

const meetings = [
  {
    id: 1,
    title: 'Coordinación Semanal',
    date: '2026-05-27',
    attendees: ['J. Martínez', 'A. Ramírez', 'L. Torres', 'Cliente'],
    actionItems: [
      { task: 'Revisar especificaciones eléctricas', assigned: 'A. Ramírez', dueDate: '2026-05-30', status: 'pending' },
      { task: 'Coordinar entrega de materiales', assigned: 'J. Martínez', dueDate: '2026-05-29', status: 'completed' },
      { task: 'Programar inspección municipal', assigned: 'L. Torres', dueDate: '2026-06-02', status: 'pending' },
    ],
    notes: 'Se revisó el avance general del proyecto. Cliente aprobó cambio en acabados nivel 2.',
  },
  {
    id: 2,
    title: 'Seguimiento Instalaciones',
    date: '2026-05-24',
    attendees: ['A. Ramírez', 'Ing. Eléctrico', 'Ing. Hidráulico'],
    actionItems: [
      { task: 'Verificar calibre de cables', assigned: 'A. Ramírez', dueDate: '2026-05-26', status: 'completed' },
      { task: 'Ajustar bajadas pluviales', assigned: 'Ing. Hidráulico', dueDate: '2026-05-28', status: 'inProgress' },
    ],
    notes: 'Coordinación entre instalaciones eléctricas e hidráulicas en nivel 2.',
  },
];

export default function Minutes() {
  const totalActions = meetings.reduce((acc, m) => acc + m.actionItems.length, 0);
  const completedActions = meetings.reduce(
    (acc, m) => acc + m.actionItems.filter(a => a.status === 'completed').length,
    0
  );
  const pendingActions = totalActions - completedActions;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      {/* Header */}
      <div className="bg-card border-b border-border p-4 md:p-6 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-foreground">Minutas y Pendientes</h1>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2">
            <Plus className="w-4 h-4" />
            <span className="hidden md:inline">Nueva Minuta</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-3">
            <p className="text-sm text-muted-foreground mb-1">Pendientes</p>
            <p className="text-2xl font-semibold text-foreground">{pendingActions}</p>
          </div>
          <div className="bg-gradient-to-br from-success/10 to-success/5 border border-success/20 rounded-lg p-3">
            <p className="text-sm text-muted-foreground mb-1">Completados</p>
            <p className="text-2xl font-semibold text-foreground">{completedActions}</p>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-6 space-y-4">
        {/* Meetings */}
        {meetings.map((meeting) => (
          <div key={meeting.id} className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="p-4 border-b border-border">
              <h3 className="font-medium text-foreground mb-3">{meeting.title}</h3>
              <div className="flex flex-wrap gap-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(meeting.date).toLocaleDateString('es-MX', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>{meeting.attendees.length} participantes</span>
                </div>
              </div>
              {meeting.notes && (
                <p className="mt-3 text-sm text-muted-foreground bg-secondary/50 p-3 rounded-lg">
                  {meeting.notes}
                </p>
              )}
            </div>

            {/* Action Items */}
            <div className="divide-y divide-border">
              {meeting.actionItems.map((item, i) => (
                <div key={i} className="p-4 hover:bg-secondary/50 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      {item.status === 'completed' ? (
                        <CheckCircle2 className="w-5 h-5 text-success" />
                      ) : item.status === 'inProgress' ? (
                        <Clock className="w-5 h-5 text-primary" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${
                        item.status === 'completed'
                          ? 'text-muted-foreground line-through'
                          : 'text-foreground'
                      }`}>
                        {item.task}
                      </p>
                      <div className="flex flex-wrap gap-3 mt-2 text-xs text-muted-foreground">
                        <span>Asignado: {item.assigned}</span>
                        <span>•</span>
                        <span className={`${
                          new Date(item.dueDate) < new Date() && item.status !== 'completed'
                            ? 'text-destructive font-medium'
                            : ''
                        }`}>
                          Vence: {new Date(item.dueDate).toLocaleDateString('es-MX', {
                            day: 'numeric',
                            month: 'short'
                          })}
                        </span>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs whitespace-nowrap ${
                      item.status === 'completed' ? 'bg-success/10 text-success' :
                      item.status === 'inProgress' ? 'bg-primary/10 text-primary' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      {item.status === 'completed' ? 'Completado' :
                       item.status === 'inProgress' ? 'En Proceso' : 'Pendiente'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
