import { Truck, Fuel, Clock, MapPin, AlertTriangle } from 'lucide-react';

const equipment = [
  {
    id: 1,
    name: 'Grúa Torre GT-500',
    type: 'Grúa',
    status: 'active',
    operator: 'M. Sánchez',
    location: 'Nivel 3',
    hours: 245,
    fuel: 75,
    lastMaintenance: '2026-05-15',
    nextMaintenance: '2026-06-15',
  },
  {
    id: 2,
    name: 'Revolvedora R-350',
    type: 'Mezcladora',
    status: 'active',
    operator: 'R. López',
    location: 'Planta baja',
    hours: 180,
    fuel: 45,
    lastMaintenance: '2026-05-20',
    nextMaintenance: '2026-06-20',
  },
  {
    id: 3,
    name: 'Vibrador VE-200',
    type: 'Vibrador',
    status: 'maintenance',
    operator: '-',
    location: 'Taller',
    hours: 310,
    fuel: null,
    lastMaintenance: '2026-05-27',
    nextMaintenance: '2026-05-29',
  },
  {
    id: 4,
    name: 'Planta Soldadura PS-400',
    type: 'Soldadora',
    status: 'idle',
    operator: '-',
    location: 'Almacén',
    hours: 156,
    fuel: 90,
    lastMaintenance: '2026-05-10',
    nextMaintenance: '2026-06-10',
  },
];

const fuelRecords = [
  { date: '2026-05-28', equipment: 'Grúa Torre GT-500', amount: 45, operator: 'M. Sánchez' },
  { date: '2026-05-28', equipment: 'Revolvedora R-350', amount: 25, operator: 'R. López' },
  { date: '2026-05-27', equipment: 'Grúa Torre GT-500', amount: 50, operator: 'M. Sánchez' },
  { date: '2026-05-27', equipment: 'Planta Soldadura PS-400', amount: 15, operator: 'J. Pérez' },
];

export default function Equipment() {
  const activeEquipment = equipment.filter(e => e.status === 'active').length;
  const needsMaintenance = equipment.filter(e => {
    const nextDate = new Date(e.nextMaintenance);
    const today = new Date();
    const daysUntil = Math.ceil((nextDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntil <= 7;
  }).length;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      {/* Header */}
      <div className="bg-card border-b border-border p-4 md:p-6 sticky top-0 z-10">
        <h1 className="text-foreground mb-4">Control de Maquinaria</h1>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-3">
            <p className="text-sm text-muted-foreground mb-1">Equipo Activo</p>
            <p className="text-2xl font-semibold text-foreground">{activeEquipment}/{equipment.length}</p>
          </div>
          <div className="bg-gradient-to-br from-warning/10 to-warning/5 border border-warning/20 rounded-lg p-3">
            <p className="text-sm text-muted-foreground mb-1">Mantenimiento</p>
            <p className="text-2xl font-semibold text-foreground">{needsMaintenance}</p>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-6 space-y-4">
        {/* Equipment Cards */}
        <div>
          <h2 className="text-foreground mb-3">Inventario de Equipo</h2>
          <div className="space-y-3">
            {equipment.map((eq) => {
              const nextDate = new Date(eq.nextMaintenance);
              const today = new Date();
              const daysUntilMaintenance = Math.ceil((nextDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
              const needsMaintenanceSoon = daysUntilMaintenance <= 7 && daysUntilMaintenance > 0;

              return (
                <div key={eq.id} className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-start gap-3 flex-1">
                      <div className={`p-2 rounded-lg ${
                        eq.status === 'active' ? 'bg-success/10' :
                        eq.status === 'maintenance' ? 'bg-warning/10' :
                        'bg-muted'
                      }`}>
                        <Truck className={`w-5 h-5 ${
                          eq.status === 'active' ? 'text-success' :
                          eq.status === 'maintenance' ? 'text-warning' :
                          'text-muted-foreground'
                        }`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-foreground">{eq.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{eq.type}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs whitespace-nowrap ${
                      eq.status === 'active' ? 'bg-success/10 text-success' :
                      eq.status === 'maintenance' ? 'bg-warning/10 text-warning' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      {eq.status === 'active' ? 'Activo' :
                       eq.status === 'maintenance' ? 'Mantenimiento' : 'Inactivo'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span className="text-foreground">{eq.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-foreground">{eq.hours}h</span>
                    </div>
                  </div>

                  {eq.operator !== '-' && (
                    <div className="mb-3">
                      <p className="text-sm text-muted-foreground">Operador: <span className="text-foreground">{eq.operator}</span></p>
                    </div>
                  )}

                  {eq.fuel !== null && (
                    <div className="mb-3">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <div className="flex items-center gap-2">
                          <Fuel className="w-4 h-4 text-muted-foreground" />
                          <span className="text-muted-foreground">Combustible</span>
                        </div>
                        <span className="text-foreground font-medium">{eq.fuel}%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            eq.fuel > 50 ? 'bg-success' :
                            eq.fuel > 25 ? 'bg-warning' : 'bg-destructive'
                          }`}
                          style={{ width: `${eq.fuel}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  <div className={`text-xs p-2 rounded-lg ${
                    needsMaintenanceSoon ? 'bg-warning/10 text-warning' :
                    eq.status === 'maintenance' ? 'bg-warning/10 text-warning' :
                    'bg-muted text-muted-foreground'
                  }`}>
                    {eq.status === 'maintenance' ? (
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-3 h-3" />
                        <span>En mantenimiento hasta {new Date(eq.nextMaintenance).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })}</span>
                      </div>
                    ) : needsMaintenanceSoon ? (
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Mantenimiento programado en {daysUntilMaintenance} días</span>
                      </div>
                    ) : (
                      <span>Próximo mantenimiento: {new Date(eq.nextMaintenance).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Fuel Records */}
        <div className="bg-card border border-border rounded-lg">
          <div className="p-4 border-b border-border">
            <h2 className="text-foreground">Registro de Combustible</h2>
          </div>
          <div className="divide-y divide-border">
            {fuelRecords.map((record, i) => (
              <div key={i} className="p-4 hover:bg-secondary/50 transition-colors">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{record.equipment}</p>
                    <p className="text-xs text-muted-foreground mt-1">{record.operator}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">{record.amount}L</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(record.date).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })}
                    </p>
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
