import { Calendar, FileText, Camera, AlertCircle, CheckCircle2, Users, Truck } from 'lucide-react';

const timelineEvents = [
  {
    date: '2026-05-28',
    time: '10:30',
    type: 'progress',
    icon: CheckCircle2,
    title: 'Colado de losa nivel 3 completado',
    user: 'J. Martínez',
    description: 'Estructura alcanza 85% de avance general.',
  },
  {
    date: '2026-05-28',
    time: '09:15',
    type: 'photo',
    icon: Camera,
    title: 'Evidencia fotográfica agregada',
    user: 'A. Ramírez',
    description: '6 fotos de instalaciones eléctricas nivel 2.',
  },
  {
    date: '2026-05-27',
    time: '16:00',
    type: 'meeting',
    icon: Users,
    title: 'Coordinación semanal',
    user: 'L. Torres',
    description: 'Reunión con equipo y cliente. 3 acuerdos pendientes.',
  },
  {
    date: '2026-05-27',
    time: '14:20',
    type: 'report',
    icon: FileText,
    title: 'Reporte diario enviado',
    user: 'Sistema',
    description: '8 de 12 actividades completadas.',
  },
  {
    date: '2026-05-27',
    time: '11:45',
    type: 'alert',
    icon: AlertCircle,
    title: 'Alerta: Material de acabados retrasado',
    user: 'J. Martínez',
    description: 'Proveedor reporta 3 días de retraso.',
  },
  {
    date: '2026-05-26',
    time: '16:00',
    type: 'progress',
    icon: CheckCircle2,
    title: 'Ajuste en cimbra resuelto',
    user: 'A. Ramírez',
    description: 'Incidente menor corregido exitosamente.',
  },
  {
    date: '2026-05-26',
    time: '09:30',
    type: 'equipment',
    icon: Truck,
    title: 'Material eléctrico recibido',
    user: 'C. González',
    description: 'Cable y canalizaciones para nivel 2.',
  },
  {
    date: '2026-05-25',
    time: '10:00',
    type: 'report',
    icon: FileText,
    title: 'Reporte diario enviado',
    user: 'Sistema',
    description: '10 de 11 actividades completadas.',
  },
];

export default function Timeline() {
  const groupedEvents = timelineEvents.reduce((acc, event) => {
    if (!acc[event.date]) {
      acc[event.date] = [];
    }
    acc[event.date].push(event);
    return acc;
  }, {} as Record<string, typeof timelineEvents>);

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      {/* Header */}
      <div className="bg-card border-b border-border p-4 md:p-6 sticky top-0 z-10">
        <h1 className="text-foreground mb-3">Bitácora de Obra</h1>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>Historial completo de actividades</span>
        </div>
      </div>

      <div className="p-4 md:p-6">
        {/* Timeline */}
        <div className="space-y-8">
          {Object.entries(groupedEvents).map(([date, events]) => (
            <div key={date}>
              {/* Date Header */}
              <div className="sticky top-[120px] md:top-[140px] bg-background py-2 z-10">
                <div className="flex items-center gap-3">
                  <div className="h-px bg-border flex-1"></div>
                  <span className="text-sm font-medium text-foreground px-3 py-1 bg-muted rounded-full">
                    {new Date(date).toLocaleDateString('es-MX', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long',
                    })}
                  </span>
                  <div className="h-px bg-border flex-1"></div>
                </div>
              </div>

              {/* Events */}
              <div className="relative ml-6 mt-4">
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-border"></div>
                <div className="space-y-6">
                  {events.map((event, i) => {
                    const Icon = event.icon;
                    return (
                      <div key={i} className="relative pl-8">
                        <div
                          className={`absolute left-0 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center ${
                            event.type === 'progress'
                              ? 'bg-success/10 text-success'
                              : event.type === 'alert'
                              ? 'bg-warning/10 text-warning'
                              : event.type === 'photo'
                              ? 'bg-primary/10 text-primary'
                              : event.type === 'meeting'
                              ? 'bg-primary/10 text-primary'
                              : event.type === 'equipment'
                              ? 'bg-muted text-muted-foreground'
                              : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="bg-card border border-border rounded-lg p-4 hover:shadow-sm transition-shadow">
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div className="flex-1">
                              <h3 className="font-medium text-foreground">{event.title}</h3>
                              <p className="text-sm text-muted-foreground mt-1">
                                {event.description}
                              </p>
                            </div>
                            <span className="text-xs text-muted-foreground whitespace-nowrap">
                              {event.time}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>{event.user}</span>
                            <span>•</span>
                            <span className="capitalize">{event.type}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-8 text-center">
          <button className="px-4 py-2 border border-border rounded-lg hover:bg-secondary transition-colors text-sm text-foreground">
            Cargar eventos anteriores
          </button>
        </div>
      </div>
    </div>
  );
}
