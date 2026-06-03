import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface ConfirmStepProps {
  onNext: () => void;
}

const categories = [
  { id: 'progress', label: 'Avance', color: '#6EE05A' },
  { id: 'incident', label: 'Incidente', color: '#FF5A5A' },
  { id: 'material', label: 'Material', color: '#5BA3FF' },
  { id: 'safety', label: 'Seguridad', color: '#F5B830' },
];

const fronts = [
  { id: 'structure', label: 'Estructuras' },
  { id: 'installations', label: 'Instalaciones' },
  { id: 'finishes', label: 'Acabados' },
  { id: 'general', label: 'General' },
];

export default function ConfirmStep({ onNext }: ConfirmStepProps) {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('progress');
  const [selectedFront, setSelectedFront] = useState('structure');
  const [note, setNote] = useState('');

  return (
    <div className="h-screen flex flex-col" style={{ backgroundColor: '#111412' }}>
      <div className="flex-1 overflow-y-auto">
        {/* Photo Preview - Half Screen */}
        <div className="h-1/2 rounded-b-2xl overflow-hidden" style={{ backgroundColor: '#1E2220' }}>
          {/* Placeholder for captured photo */}
        </div>

        <div className="p-4 space-y-4">
          {/* Note Field */}
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Nota de voz transcrita automáticamente..."
            rows={3}
            className="w-full px-4 py-3 rounded-xl resize-none text-[14px]"
            style={{
              backgroundColor: '#1E2220',
              border: 'none',
              color: '#F0F0EE'
            }}
          />

          {/* Category Chips */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className="px-4 py-2.5 rounded-full whitespace-nowrap text-[14px] font-semibold active:scale-95 transition-transform min-h-[56px]"
                style={{
                  backgroundColor: selectedCategory === cat.id ? cat.color : '#1E2220',
                  color: selectedCategory === cat.id ? '#111412' : '#7A7D79'
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Front Chips */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {fronts.map((front) => (
              <button
                key={front.id}
                onClick={() => setSelectedFront(front.id)}
                className="px-4 py-2.5 rounded-full whitespace-nowrap text-[14px] font-semibold active:scale-95 transition-transform min-h-[56px]"
                style={{
                  backgroundColor: selectedFront === front.id ? '#7A7D79' : '#1E2220',
                  color: selectedFront === front.id ? '#F0F0EE' : '#7A7D79'
                }}
              >
                {front.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Publish Button */}
      <div className="p-4 safe-area-inset-bottom">
        <button
          onClick={onNext}
          className="w-full rounded-2xl text-[16px] font-bold active:scale-[0.98] transition-transform"
          style={{ backgroundColor: '#6EE05A', color: '#111412', height: '56px' }}
        >
          Publicar Reporte
        </button>
      </div>
    </div>
  );
}
