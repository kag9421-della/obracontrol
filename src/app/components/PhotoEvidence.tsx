import { Camera, Search } from 'lucide-react';
import { useState } from 'react';
import { MobileHeader } from './Navigation';

const photoCategories = [
  { id: 'all', label: 'Todas', count: 248, color: 'bg-primary' },
  { id: 'progress', label: 'Avance', count: 142, color: 'bg-success' },
  { id: 'incidents', label: 'Incidentes', count: 18, color: 'bg-destructive' },
  { id: 'materials', label: 'Materiales', count: 45, color: 'bg-primary' },
  { id: 'safety', label: 'Seguridad', count: 43, color: 'bg-warning' },
];

const photos = [
  { id: 1, category: 'progress', date: '2026-05-28', time: '10:30', location: 'Nivel 3 - Losa' },
  { id: 2, category: 'progress', date: '2026-05-28', time: '09:15', location: 'Nivel 2 - Instalaciones' },
  { id: 3, category: 'safety', date: '2026-05-27', time: '14:20', location: 'Área de trabajo' },
  { id: 4, category: 'materials', date: '2026-05-27', time: '08:45', location: 'Almacén temporal' },
  { id: 5, category: 'progress', date: '2026-05-26', time: '16:30', location: 'Nivel 3 - Cimbra' },
  { id: 6, category: 'incidents', date: '2026-05-26', time: '11:00', location: 'Nivel 1' },
  { id: 7, category: 'progress', date: '2026-05-25', time: '15:20', location: 'Nivel 2' },
  { id: 8, category: 'safety', date: '2026-05-25', time: '12:10', location: 'Acceso principal' },
  { id: 9, category: 'materials', date: '2026-05-24', time: '08:00', location: 'Almacén' },
];

export default function PhotoEvidence() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  const filteredPhotos = selectedCategory === 'all'
    ? photos
    : photos.filter(p => p.category === selectedCategory);

  return (
    <div className="h-screen flex flex-col" style={{ backgroundColor: '#111412' }}>
      <MobileHeader
        title="Fotos"
        action={
          <button className="w-10 h-10 flex items-center justify-center active:scale-95 transition-transform">
            <Search className="w-5 h-5" style={{ color: '#F0F0EE' }} />
          </button>
        }
      />

      <div className="flex-1 flex flex-col overflow-hidden pb-20">
        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto px-4 py-3 border-b scrollbar-hide" style={{ backgroundColor: '#191B19', borderColor: '#222422' }}>
          {photoCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className="px-4 py-2 rounded-full whitespace-nowrap transition-all font-medium text-sm active:scale-95"
              style={{
                backgroundColor: selectedCategory === cat.id ? cat.color.replace('bg-', '#') : '#222422',
                color: selectedCategory === cat.id ? '#111412' : '#7A7D79'
              }}
            >
              {cat.label} <span className="opacity-75">({cat.count})</span>
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="flex-1 overflow-y-auto p-2">
          <div className="grid grid-cols-3 gap-1">
            {filteredPhotos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setSelectedPhoto(photo.id)}
                className="relative aspect-square rounded-lg overflow-hidden active:scale-95 transition-transform"
                style={{ backgroundColor: '#1E2220' }}
              >
                {/* Camera icon placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Camera className="w-8 h-8" style={{ color: '#3A3D39' }} strokeWidth={1.5} />
                </div>

                {/* Category indicator */}
                <div
                  className="absolute top-1 right-1 w-2 h-2 rounded-full"
                  style={{ backgroundColor: photoCategories.find(c => c.id === photo.category)?.color.replace('bg-', '') }}
                ></div>

                {/* Time badge */}
                <div className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded text-[10px]" style={{ color: '#7A7D79' }}>
                  {photo.time}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Photo Detail Modal */}
        {selectedPhoto && (
          <div
            className="fixed inset-0 z-50 flex flex-col"
            style={{ backgroundColor: '#000000' }}
            onClick={() => setSelectedPhoto(null)}
          >
            <div className="flex items-center justify-between p-4">
              <button
                onClick={() => setSelectedPhoto(null)}
                className="text-sm font-medium active:scale-95 transition-transform"
                style={{ color: '#F0F0EE' }}
              >
                Cerrar
              </button>
              <div className="text-sm" style={{ color: '#F0F0EE' }}>
                {filteredPhotos.findIndex(p => p.id === selectedPhoto) + 1} / {filteredPhotos.length}
              </div>
              <button className="text-sm font-medium active:scale-95 transition-transform" style={{ color: '#F0F0EE' }}>
                Compartir
              </button>
            </div>

            <div className="flex-1 flex items-center justify-center p-4">
              <div className="w-full aspect-square rounded-lg" style={{ backgroundColor: '#1E2220' }}></div>
            </div>

            <div className="backdrop-blur-lg p-4 rounded-t-3xl" style={{ backgroundColor: '#191B19E6' }}>
              <div className="text-sm font-medium mb-1" style={{ color: '#F0F0EE' }}>
                {photos.find(p => p.id === selectedPhoto)?.location}
              </div>
              <div className="text-xs" style={{ color: '#7A7D79' }}>
                {photos.find(p => p.id === selectedPhoto)?.date} • {photos.find(p => p.id === selectedPhoto)?.time}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Camera Button */}
      <button className="fixed bottom-24 right-4 w-16 h-16 rounded-full shadow-lg flex items-center justify-center active:scale-95 transition-transform z-40" style={{ backgroundColor: '#6EE05A' }}>
        <Camera className="w-7 h-7" strokeWidth={2.5} style={{ color: '#111412' }} />
      </button>
    </div>
  );
}
