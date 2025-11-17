import { ArrowRight, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '../Card';
import Button from '../Button';
import Badge from '../Badge';
import { caseStudies } from '../../data/data';
import { usePrefill } from '../../hooks/usePrefill';

function CaseCard({ caseStudy }) {
  const prefillCampaign = usePrefill();

  const handleRerun = (e) => {
    e.preventDefault();
    prefillCampaign({
      objective: caseStudy.objective,
      budget: caseStudy.budget,
      timeline: caseStudy.timeline.split(' ')[0],
      industry: caseStudy.industry,
    });
  };

  return (
    <Card className="h-full flex flex-col">
      <div className="relative h-48 -m-6 mb-4 overflow-hidden rounded-t-2xl">
        <img
          src={caseStudy.image}
          alt={caseStudy.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
      </div>

      <Badge variant="teal" className="mb-3 w-fit">
        {caseStudy.industry}
      </Badge>

      <h3 className="text-xl font-bold mb-3">{caseStudy.title}</h3>

      <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
        <div>
          <div className="text-slate-500 text-xs mb-1">Conversions</div>
          <div className="font-semibold text-teal-400">{caseStudy.results.conversions}</div>
        </div>
        <div>
          <div className="text-slate-500 text-xs mb-1">ROI</div>
          <div className="font-semibold text-violet-400">{caseStudy.results.roi}</div>
        </div>
        <div>
          <div className="text-slate-500 text-xs mb-1">Timeline</div>
          <div className="font-semibold">{caseStudy.timeline}</div>
        </div>
      </div>

      <div className="mt-auto flex gap-2">
        <Link to={`/case/${caseStudy.id}`} className="flex-1">
          <Button variant="secondary" className="w-full" size="sm">
            Read Story
            <ArrowRight size={16} />
          </Button>
        </Link>
        <Button variant="ghost" size="sm" onClick={handleRerun} title="Re-run this test">
          <RotateCcw size={16} />
        </Button>
      </div>
    </Card>
  );
}

export default function CaseStudyPreview() {
  return (
    <section id="case-studies" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Real Tests. Real <span className="gradient-text">Results</span>.
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Every case study is a documented experiment with clear hypotheses and measurable outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseStudies.map((cs) => (
            <CaseCard key={cs.id} caseStudy={cs} />
          ))}
        </div>
      </div>
    </section>
  );
}
