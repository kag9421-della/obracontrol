import { X, Image, Mic } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CaptureStepProps {
  onNext: () => void;
}

export default function CaptureStep({ onNext }: CaptureStepProps) {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col" style={{ backgroundColor: '#000000' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 h-14 safe-area-inset-top">
        <span className="text-[15px] font-semibold" style={{ color: '#FFFFFF' }}>
          Nuevo Reporte
        </span>
        <button
          onClick={() => navigate('/')}
          className="w-11 h-11 flex items-center justify-center active:scale-95 transition-transform"
        >
          <X className="w-6 h-6" style={{ color: '#FFFFFF' }} strokeWidth={2} />
        </button>
      </div>

      {/* Camera Viewfinder - Full Black */}
      <div className="flex-1" style={{ backgroundColor: '#000000' }}>
      </div>

      {/* Camera Controls */}
      <div className="flex items-center justify-center gap-16 py-10 pb-12 safe-area-inset-bottom" style={{ backgroundColor: '#000000' }}>
        {/* Gallery Icon */}
        <button className="w-14 h-14 flex items-center justify-center active:scale-95 transition-transform min-h-[56px]">
          <Image className="w-7 h-7" style={{ color: '#9CA3AF' }} strokeWidth={2} />
        </button>

        {/* Capture Button */}
        <button
          onClick={onNext}
          className="w-[72px] h-[72px] rounded-full flex items-center justify-center active:scale-95 transition-transform"
          style={{ backgroundColor: '#FFFFFF' }}
        >
        </button>

        {/* Voice Note Icon */}
        <button className="w-14 h-14 flex items-center justify-center active:scale-95 transition-transform min-h-[56px]">
          <Mic className="w-7 h-7" style={{ color: '#F5B830' }} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
