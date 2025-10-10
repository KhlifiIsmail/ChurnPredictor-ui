import PredictionForm from '@/components/PredictionForm';

export default function PredictPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
          Churn Prediction
        </h1>
        <p className="text-slate-400 text-lg">
          AI-powered customer churn risk assessment
        </p>
      </div>

      <div className="h-[calc(100vh-280px)] min-h-[600px]">
        <PredictionForm />
      </div>
    </div>
  );
}
