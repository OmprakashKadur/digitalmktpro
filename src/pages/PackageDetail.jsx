import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Check, Calendar } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { packages } from '../data/data';

export default function PackageDetail() {
  const { slug } = useParams();
  const pkg = packages.find((p) => p.slug === slug);

  if (!pkg) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="pt-24 pb-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8">
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">{pkg.name}</span>
          </h1>
          <p className="text-2xl text-slate-400 mb-6">{pkg.tagline}</p>
          <div className="flex items-baseline justify-center gap-2 mb-4">
            <span className="text-5xl font-bold">{pkg.price}</span>
            <span className="text-slate-500">/ {pkg.duration}</span>
          </div>
          <Button size="lg">
            <Calendar size={20} />
            {pkg.cta}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <Card>
            <h2 className="text-2xl font-bold mb-4">Best For</h2>
            <p className="text-slate-300 text-lg">{pkg.bestFor}</p>
          </Card>

          <Card>
            <h2 className="text-2xl font-bold mb-4">Timeline</h2>
            <p className="text-slate-300 text-lg">{pkg.duration} of focused execution</p>
          </Card>
        </div>

        <Card className="mb-8">
          <h2 className="text-2xl font-bold mb-6">What's Included</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pkg.includes.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <Check size={20} className="text-teal-400 flex-shrink-0 mt-1" />
                <span className="text-slate-300">{item}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-2xl font-bold mb-6">Expected Outcomes</h2>
          <div className="flex flex-wrap gap-3 mb-6">
            {pkg.outcomes.map((outcome, idx) => (
              <Badge key={idx} variant="violet" className="text-base px-4 py-2">
                {outcome}
              </Badge>
            ))}
          </div>
          <p className="text-slate-400">
            Every engagement is designed to deliver measurable outcomes. We track metrics that matter
            to your business, not vanity numbers.
          </p>
        </Card>

        <div className="mt-12 text-center">
          <Card className="bg-gradient-to-br from-teal-500/10 to-violet-500/10 border-2 border-teal-500/30">
            <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Book a free 30-minute strategy call to discuss your goals and see if {pkg.name} is
              the right fit for your business.
            </p>
            <Button size="lg">
              <Calendar size={20} />
              Schedule Strategy Call
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
