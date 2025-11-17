import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter';
import { proofMetrics } from '../../data/data';

function MetricCard({ label, value, suffix, duration }) {
  const count = useAnimatedCounter(value, duration);

  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
        {count}{suffix}
      </div>
      <div className="text-slate-400">{label}</div>
    </div>
  );
}

export default function ProofWall() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.3 });

  return (
    <section ref={ref} className="py-20 px-4">
      <div className="container mx-auto">
        <div className="glass-effect rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Proven Track Record
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {isVisible && proofMetrics.map((metric, idx) => (
              <MetricCard key={idx} {...metric} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
