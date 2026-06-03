import { useState } from 'react';
import CaptureStep from './CaptureStep';
import ConfirmStep from './ConfirmStep';
import SuccessStep from './SuccessStep';

export default function NewReportFlow() {
  const [step, setStep] = useState(1);

  if (step === 1) {
    return <CaptureStep onNext={() => setStep(2)} />;
  }

  if (step === 2) {
    return <ConfirmStep onNext={() => setStep(3)} />;
  }

  return <SuccessStep onNewReport={() => setStep(1)} />;
}
