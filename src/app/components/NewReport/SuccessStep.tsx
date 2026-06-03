import { CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface SuccessStepProps {
  onNewReport: () => void;
}

export default function SuccessStep({ onNewReport }: SuccessStepProps) {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col items-center justify-center px-4" style={{ backgroundColor: '#111412' }}>
      {/* Success Icon */}
      <div className="mb-6">
        <CheckCircle2 className="w-24 h-24" style={{ color: '#6EE05A' }} strokeWidth={2} />
      </div>

      {/* Success Text */}
      <h1 className="text-[20px] font-bold mb-2" style={{ color: '#FFFFFF' }}>
        Reporte publicado
      </h1>
      <p className="text-[14px] text-center mb-12" style={{ color: '#7A7D79' }}>
        Hace unos segundos · Avance · Estructuras
      </p>

      {/* Actions */}
      <div className="w-full max-w-sm space-y-3">
        <button
          onClick={onNewReport}
          className="w-full rounded-2xl text-[15px] font-semibold border-2 active:scale-[0.98] transition-transform min-h-[56px]"
          style={{
            borderColor: '#F5B830',
            color: '#F5B830',
            backgroundColor: 'transparent'
          }}
        >
          Nuevo reporte
        </button>
        <button
          onClick={() => navigate('/')}
          className="w-full rounded-2xl text-[15px] font-semibold active:scale-[0.98] transition-transform min-h-[56px]"
          style={{
            color: '#7A7D79',
            backgroundColor: 'transparent'
          }}
        >
          Ir al inicio
        </button>
      </div>
    </div>
  );
}
