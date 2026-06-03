import { TrendingUp, Calendar, Image, FileText, CheckCircle2 } from 'lucide-react';

const milestones = [
  { name: 'Cimentación', progress: 100, status: 'completed', date: '2026-02-28' },
  { name: 'Estructura Principal', progress: 85, status: 'inProgress', date: '2026-06-30' },
  { name: 'Instalaciones', progress: 45, status: 'inProgress', date: '2026-08-15' },
  { name: 'Acabados', progress: 15, status: 'pending', date: '2026-10-31' },
  { name: 'Entrega', progress: 0, status: 'pending', date: '2026-11-30' },
];

const recentUpdates = [
  {
    date: '2026-05-28',
    title: 'Avance en Losa Nivel 3',
    description: 'Colado completado exitosamente. Estructura al 85%.',
    photos: 3,
  },
  {
    date: '2026-05-25',
    title: 'Instalación Eléctrica Nivel 2',
    description: 'Avance del 60% en instalaciones eléctricas.',
    photos: 5,
  },
  {
    date: '2026-05-22',
    title: 'Aprobación de Acabados',
    description: 'Cliente aprobó cambios en acabados para departamento modelo.',
    photos: 8,
  },
];

export default function ClientView() {
  const overallProgress = Math.round(
    milestones.reduce((acc, m) => acc + m.progress, 0) / milestones.length
  );

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground p-6 md:p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="mb-2">Torre Residencial Central</h1>
          <p className="text-primary-foreground/80">Resumen ejecutivo del proyecto</p>

          {/* Overall Progress */}
          <div className="mt-6 bg-white/10 backdrop-blur rounded-lg p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                <span className="font-medium">Avance General</span>
              </div>
              <span className="text-2xl font-semibold">{overallProgress}%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3">
              <div
                className="h-3 rounded-full bg-white"
                style={{ width: `${overallProgress}%` }}
              ></div>
            </div>
            <p className="text-sm text-primary-foreground/70 mt-2">
              En tiempo y dentro del presupuesto
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
        {/* Timeline */}
        <div className="bg-card border border-border rounded-lg p-5">
          <h2 className="text-foreground mb-4">Etapas del Proyecto</h2>
          <div className="space-y-4">
            {milestones.map((milestone, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    {milestone.status === 'completed' ? (
                      <CheckCircle2 className="w-5 h-5 text-success" />
                    ) : (
                      <div className={`w-5 h-5 rounded-full border-2 ${
                        milestone.status === 'inProgress'
                          ? 'border-primary bg-primary/20'
                          : 'border-muted-foreground bg-transparent'
                      }`}></div>
                    )}
                    <div>
                      <p className="font-medium text-foreground">{milestone.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {milestone.status === 'completed' ? 'Completado' : `Fecha estimada: ${new Date(milestone.date).toLocaleDateString('es-MX', { month: 'long', year: 'numeric' })}`}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-foreground">{milestone.progress}%</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2 ml-8">
                  <div
                    className={`h-2 rounded-full ${
                      milestone.status === 'completed' ? 'bg-success' :
                      milestone.status === 'inProgress' ? 'bg-primary' :
                      'bg-muted-foreground'
                    }`}
                    style={{ width: `${milestone.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Updates */}
        <div className="bg-card border border-border rounded-lg">
          <div className="p-5 border-b border-border">
            <h2 className="text-foreground">Actualizaciones Recientes</h2>
          </div>
          <div className="divide-y divide-border">
            {recentUpdates.map((update, i) => (
              <div key={i} className="p-5">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-medium text-foreground">{update.title}</h3>
                      <span className="text-sm text-muted-foreground whitespace-nowrap">
                        {new Date(update.date).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{update.description}</p>
                    <div className="flex items-center gap-2 text-sm text-primary">
                      <Image className="w-4 h-4" />
                      <span>{update.photos} fotos disponibles</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <div className="text-2xl font-semibold text-foreground mb-1">248</div>
            <div className="text-sm text-muted-foreground">Fotos</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <div className="text-2xl font-semibold text-foreground mb-1">45</div>
            <div className="text-sm text-muted-foreground">Reportes</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <div className="text-2xl font-semibold text-foreground mb-1">12</div>
            <div className="text-sm text-muted-foreground">Minutas</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <div className="text-2xl font-semibold text-foreground mb-1">5</div>
            <div className="text-sm text-muted-foreground">Meses</div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-gradient-to-br from-muted to-muted/50 border border-border rounded-lg p-5">
          <h3 className="font-medium text-foreground mb-2">¿Necesita más información?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Nuestro equipo está disponible para atender cualquier pregunta sobre el proyecto.
          </p>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
            Contactar al Equipo
          </button>
        </div>
      </div>
    </div>
  );
}
