import { Link } from 'react-router-dom';
import { Check, Star } from 'lucide-react';
import Card from '../Card';
import Button from '../Button';
import Badge from '../Badge';
import { packages } from '../../data/data';

function PackageCard({ pkg }) {
  return (
    <Card className={`relative ${pkg.featured ? 'border-2 border-teal-500' : ''}`}>
      {pkg.featured && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <Badge variant="teal" className="flex items-center gap-1">
            <Star size={14} />
            Most Popular
          </Badge>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
        <p className="text-slate-400 mb-4">{pkg.tagline}</p>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold gradient-text">{pkg.price}</span>
          <span className="text-slate-500">/ {pkg.duration}</span>
        </div>
      </div>

      <div className="mb-6">
        <div className="text-sm font-semibold text-teal-400 mb-2">Best for:</div>
        <div className="text-slate-300">{pkg.bestFor}</div>
      </div>

      <div className="mb-6">
        <div className="text-sm font-semibold mb-3">Includes:</div>
        <ul className="space-y-2">
          {pkg.includes.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-slate-400">
              <Check size={18} className="text-teal-400 flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-6">
        <div className="text-sm font-semibold mb-2">Outcomes:</div>
        <div className="flex flex-wrap gap-2">
          {pkg.outcomes.map((outcome, idx) => (
            <Badge key={idx} variant="violet">
              {outcome}
            </Badge>
          ))}
        </div>
      </div>

      <Link to={`/packages/${pkg.slug}`}>
        <Button variant={pkg.featured ? 'primary' : 'secondary'} className="w-full">
          {pkg.cta}
        </Button>
      </Link>
    </Card>
  );
}

export default function OutcomePackages() {
  return (
    <section id="packages" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Productized <span className="gradient-text">Outcomes</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Fixed-scope engagements designed for speed and measurable results.
            No hourly billing, no bloated retainers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>
      </div>
    </section>
  );
}
