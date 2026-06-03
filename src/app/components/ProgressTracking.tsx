import { TrendingUp, Building, Zap, Paintbrush, CheckCircle2 } from 'lucide-react';

const projectPhases = [
  {
    name: 'Cimentación',
    icon: Building,
    progress: 100,
    status: 'completed',
    startDate: '2026-01-15',
    endDate: '2026-02-28',
  },
  {
    name: 'Estructura',
    icon: Building,
    progress: 85,
    status: 'inProgress',
    startDate: '2026-03-01',
    endDate: '2026-06-30',
    tasks: [
      { name: 'Nivel 1', progress: 100 },
      { name: 'Nivel 2', progress: 100 },
      { name: 'Nivel 3', progress: 80 },
      { name: 'Nivel 4', progress: 45 },
    ],
  },
  {
    name: 'Instalaciones',
    icon: Zap,
    progress: 45,
    status: 'inProgress',
    startDate: '2026-04-01',
    endDate: '2026-08-15',
    tasks: [
      { name: 'Eléctrico', progress: 60 },
      { name: 'Hidráulico', progress: 55 },
      { name: 'Sanitario', progress: 40 },
      { name: 'Gas', progress: 25 },
    ],
  },
  {
    name: 'Acabados',
    icon: Paintbrush,
    progress: 15,
    status: 'pending',
    startDate: '2026-06-01',
    endDate: '2026-10-31',
  },
];

export default function ProgressTracking() {
  const overallProgress = Math.round(
    projectPhases.reduce((acc, phase) => acc + phase.progress, 0) / projectPhases.length
  );

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      {/* Header */}
      <div className="bg-card border-b border-border p-4 md:p-6 sticky top-0 z-10">
        <h1 className="text-foreground mb-4">Control de Avances</h1>
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Avance General del Proyecto</span>
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <div className="flex items-end gap-3">
            <span className="text-3xl font-semibold text-foreground">{overallProgress}%</span>
            <span className="text-sm text-success mb-1">+5% esta semana</span>
          </div>
          <div className="w-full bg-secondary rounded-full h-3 mt-3">
            <div
              className="h-3 rounded-full bg-primary"
              style={{ width: `${overallProgress}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-6 space-y-4">
        {/* Phases */}
        {projectPhases.map((phase, i) => (
          <div key={i} className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="p-4">
              <div className="flex items-start gap-3 mb-4">
                <div className={`p-2 rounded-lg ${
                  phase.status === 'completed' ? 'bg-success/10' :
                  phase.status === 'inProgress' ? 'bg-primary/10' : 'bg-muted'
                }`}>
                  <phase.icon className={`w-5 h-5 ${
                    phase.status === 'completed' ? 'text-success' :
                    phase.status === 'inProgress' ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-medium text-foreground">{phase.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {new Date(phase.startDate).toLocaleDateString('es-MX', { month: 'short', day: 'numeric' })} - {new Date(phase.endDate).toLocaleDateString('es-MX', { month: 'short', day: 'numeric' })}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs ${
                        phase.status === 'completed' ? 'bg-success/10 text-success' :
                        phase.status === 'inProgress' ? 'bg-primary/10 text-primary' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        {phase.status === 'completed' && <CheckCircle2 className="w-3 h-3" />}
                        {phase.status === 'completed' ? 'Completado' :
                         phase.status === 'inProgress' ? 'En Proceso' : 'Pendiente'}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progreso</span>
                      <span className="font-medium text-foreground">{phase.progress}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          phase.status === 'completed' ? 'bg-success' :
                          phase.status === 'inProgress' ? 'bg-primary' : 'bg-muted-foreground'
                        }`}
                        style={{ width: `${phase.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subtasks */}
              {phase.tasks && (
                <div className="mt-4 pt-4 border-t border-border space-y-3">
                  {phase.tasks.map((task, j) => (
                    <div key={j} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-foreground">{task.name}</span>
                        <span className="text-muted-foreground">{task.progress}%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-1.5">
                        <div
                          className="h-1.5 rounded-full bg-primary"
                          style={{ width: `${task.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Timeline Visual */}
        <div className="bg-card border border-border rounded-lg p-4">
          <h2 className="text-foreground mb-4">Línea de Tiempo</h2>
          <div className="relative">
            {projectPhases.map((phase, i) => (
              <div key={i} className="flex gap-4 pb-6 last:pb-0">
                <div className="flex flex-col items-center">
                  <div className={`w-3 h-3 rounded-full ${
                    phase.status === 'completed' ? 'bg-success' :
                    phase.status === 'inProgress' ? 'bg-primary' : 'bg-muted-foreground'
                  }`}></div>
                  {i < projectPhases.length - 1 && (
                    <div className="w-0.5 h-full bg-border mt-1"></div>
                  )}
                </div>
                <div className="flex-1 pb-2">
                  <p className="font-medium text-foreground">{phase.name}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {new Date(phase.startDate).toLocaleDateString('es-MX', { month: 'long', year: 'numeric' })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
