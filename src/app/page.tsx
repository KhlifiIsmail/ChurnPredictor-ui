import MetabaseEmbed from '@/components/MetabaseEmbed';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
          Customer Analytics Dashboard
        </h1>
        <p className="text-slate-400 text-lg">
          Real-time insights into customer behavior and churn patterns
        </p>
      </div>

      <div className="h-[calc(100vh-280px)] min-h-[600px]">
        <MetabaseEmbed />
      </div>
    </div>
  );
}
