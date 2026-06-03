import { Calendar, Users, Cloud, CheckCircle2, AlertCircle, Camera, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { MobileHeader } from './Navigation';

export default function DailyReport() {
  const [selectedDate] = useState('2026-05-28');

  const reportData = {
    weather: { condition: 'Soleado', temp: '28°C', icon: '☀️' },
    personnel: { total: 24, present: 22, absent: 2 },
    activities: [
      { name: 'Colado losa nivel 3', status: 'completed', progress: 100, crew: 'Estructuras' },
      { name: 'Instalación eléctrica nivel 2', status: 'inProgress', progress: 60, crew: 'Instalaciones' },
      { name: 'Acabados departamento 201', status: 'pending', progress: 20, crew: 'Acabados' },
    ],
    materials: [
      { name: 'Concreto premezclado', quantity: '15 m³', status: 'received' },
      { name: 'Acero corrugado', quantity: '2.5 ton', status: 'pending' },
      { name: 'Cable eléctrico', quantity: '500 m', status: 'received' },
    ],
  };

  return (
    <div className="h-screen flex flex-col" style={{ backgroundColor: '#111412' }}>
      <MobileHeader
        title="Reporte Diario"
        action={
          <button className="text-sm font-medium active:scale-95 transition-transform" style={{ color: '#6EE05A' }}>
            Enviar
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto pb-20">
        {/* Date Selector */}
        <div className="border-b px-4 py-3" style={{ backgroundColor: '#191B19', borderColor: '#222422' }}>
          <button className="flex items-center gap-2 active:scale-95 transition-transform" style={{ color: '#F0F0EE' }}>
            <Calendar className="w-4 h-4" style={{ color: '#7A7D79' }} />
            <span className="font-medium">Miércoles, 28 de Mayo</span>
            <ChevronDown className="w-4 h-4 ml-auto" style={{ color: '#7A7D79' }} />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {/* Weather & Personnel */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl p-4" style={{ backgroundColor: '#5BA3FF1A', border: '1px solid #5BA3FF33' }}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{reportData.weather.icon}</span>
                <span className="text-xs" style={{ color: '#7A7D79' }}>Clima</span>
              </div>
              <div className="text-xl font-semibold" style={{ color: '#F0F0EE' }}>{reportData.weather.temp}</div>
              <div className="text-xs" style={{ color: '#7A7D79' }}>{reportData.weather.condition}</div>
            </div>
            <div className="rounded-2xl p-4" style={{ backgroundColor: '#6EE05A1A', border: '1px solid #6EE05A33' }}>
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4" style={{ color: '#6EE05A' }} />
                <span className="text-xs" style={{ color: '#7A7D79' }}>Personal</span>
              </div>
              <div className="text-xl font-semibold" style={{ color: '#F0F0EE' }}>{reportData.personnel.present}/{reportData.personnel.total}</div>
              <div className="text-xs" style={{ color: '#7A7D79' }}>presentes</div>
            </div>
          </div>

          {/* Activities */}
          <div>
            <h2 className="font-semibold mb-3" style={{ color: '#F0F0EE' }}>Actividades del Día</h2>
            <div className="space-y-3">
              {reportData.activities.map((activity, i) => (
                <div key={i} className="rounded-2xl p-4" style={{ backgroundColor: '#191B19', border: '1px solid #222422' }}>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex-1">
                      <div className="font-medium mb-1" style={{ color: '#F0F0EE' }}>{activity.name}</div>
                      <div className="text-xs" style={{ color: '#7A7D79' }}>{activity.crew}</div>
                    </div>
                    <span
                      className="px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap"
                      style={{
                        backgroundColor: activity.status === 'completed' ? '#6EE05A1A' :
                                       activity.status === 'inProgress' ? '#F5B8301A' : '#222422',
                        color: activity.status === 'completed' ? '#6EE05A' :
                              activity.status === 'inProgress' ? '#F5B830' : '#7A7D79'
                      }}
                    >
                      {activity.status === 'completed' ? 'Completado' :
                       activity.status === 'inProgress' ? 'En Proceso' : 'Pendiente'}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span style={{ color: '#7A7D79' }}>Avance</span>
                      <span className="font-semibold" style={{ color: '#F0F0EE' }}>{activity.progress}%</span>
                    </div>
                    <div className="w-full rounded-full h-2" style={{ backgroundColor: '#222422' }}>
                      <div
                        className="h-2 rounded-full"
                        style={{
                          width: `${activity.progress}%`,
                          backgroundColor: activity.status === 'completed' ? '#6EE05A' :
                                         activity.status === 'inProgress' ? '#F5B830' : '#7A7D79'
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Materials */}
          <div>
            <h2 className="font-semibold mb-3" style={{ color: '#F0F0EE' }}>Materiales</h2>
            <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#191B19', border: '1px solid #222422' }}>
              {reportData.materials.map((material, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-4 active:bg-black/20 transition-colors"
                  style={{ borderBottom: i < reportData.materials.length - 1 ? '1px solid #222422' : 'none' }}
                >
                  <div className="flex-1">
                    <div className="text-sm font-medium" style={{ color: '#F0F0EE' }}>{material.name}</div>
                    <div className="text-xs mt-0.5" style={{ color: '#7A7D79' }}>{material.quantity}</div>
                  </div>
                  {material.status === 'received' ? (
                    <div className="flex items-center gap-2">
                      <span className="text-xs" style={{ color: '#6EE05A' }}>Recibido</span>
                      <CheckCircle2 className="w-5 h-5" style={{ color: '#6EE05A' }} />
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-xs" style={{ color: '#FF7A3D' }}>Pendiente</span>
                      <AlertCircle className="w-5 h-5" style={{ color: '#FF7A3D' }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Photo Evidence */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold" style={{ color: '#F0F0EE' }}>Fotos</h2>
              <button className="w-10 h-10 rounded-xl flex items-center justify-center active:scale-95 transition-transform" style={{ backgroundColor: '#6EE05A' }}>
                <Camera className="w-5 h-5" style={{ color: '#111412' }} />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="aspect-square rounded-xl border" style={{ backgroundColor: '#1E2220', borderColor: '#222422' }}></div>
              ))}
            </div>
          </div>

          {/* Save Draft Button */}
          <button className="w-full px-4 py-4 rounded-2xl font-medium active:scale-[0.98] transition-transform" style={{ border: '1px solid #222422', color: '#F0F0EE' }}>
            Guardar Borrador
          </button>
        </div>
      </div>
    </div>
  );
}
