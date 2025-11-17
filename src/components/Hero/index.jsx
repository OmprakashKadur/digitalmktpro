import { ArrowRight, Sparkles } from 'lucide-react';
import Button from '../Button';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4">
      <div className="container mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect border border-teal-500/30 mb-6">
          <Sparkles size={16} className="text-teal-400" />
          <span className="text-sm text-slate-300">Hypothesis-driven marketing</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          We Don't Do Campaigns.
          <br />
          We Run <span className="gradient-text">Experiments</span>.
        </h1>

        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          Outcome Lab is an experimental marketing agency. We test hypotheses, measure outcomes,
          and scale what works. No fluff, no vanity metrics—just ROI.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg">
            Try Campaign Studio
            <ArrowRight size={20} />
          </Button>
          <Button variant="secondary" size="lg">
            View Case Studies
          </Button>
        </div>

        <div className="mt-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-violet-500/20 blur-3xl -z-10" />
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80"
            alt="Analytics Dashboard"
            className="rounded-2xl shadow-2xl glass-effect border border-slate-700"
          />
        </div>
      </div>
    </section>
  );
}
