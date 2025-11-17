import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { caseStudies } from '../data/data';
import { usePrefill } from '../hooks/usePrefill';

export default function CaseStudy() {
  const { id } = useParams();
  const caseStudy = caseStudies.find((cs) => cs.id === id);
  const prefillCampaign = usePrefill();

  if (!caseStudy) {
    return <Navigate to="/" replace />;
  }

  const handleRerun = () => {
    prefillCampaign({
      objective: caseStudy.objective,
      budget: caseStudy.budget,
      timeline: caseStudy.timeline.split(' ')[0],
      industry: caseStudy.industry,
    });
  };

  return (
    <div className="pt-24 pb-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8">
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden mb-8">
          <img
            src={caseStudy.image}
            alt={caseStudy.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <Badge variant="teal" className="mb-4">
              {caseStudy.industry}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold">{caseStudy.title}</h1>
          </div>
        </div>

        <Card className="mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-slate-500 text-sm mb-1">Client</div>
              <div className="font-semibold">{caseStudy.client}</div>
            </div>
            <div>
              <div className="text-slate-500 text-sm mb-1">Budget</div>
              <div className="font-semibold">${caseStudy.budget.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-slate-500 text-sm mb-1">Timeline</div>
              <div className="font-semibold">{caseStudy.timeline}</div>
            </div>
            <div>
              <div className="text-slate-500 text-sm mb-1">ROI</div>
              <div className="font-semibold text-teal-400">{caseStudy.results.roi}</div>
            </div>
          </div>
        </Card>

        <Card className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Channels Used</h2>
          <div className="flex flex-wrap gap-2">
            {caseStudy.channels.map((channel) => (
              <Badge key={channel} variant="violet">
                {channel}
              </Badge>
            ))}
          </div>
        </Card>

        <div className="space-y-8 mb-8">
          {caseStudy.story.map((phase, idx) => (
            <Card key={idx}>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-violet-500 flex items-center justify-center font-bold">
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2 text-teal-400">{phase.phase}</h3>
                  <p className="text-slate-300 leading-relaxed">{phase.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="bg-gradient-to-br from-teal-500/10 to-violet-500/10 border-2 border-teal-500/30">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">Key Results</h3>
              <ul className="space-y-2 text-slate-300">
                <li>• {caseStudy.results.conversions}</li>
                <li>• {caseStudy.results.roi} ROI</li>
                <li>• {caseStudy.results.cac}</li>
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <Button onClick={handleRerun}>
                <RotateCcw size={20} />
                Re-run This Test
              </Button>
              <Button variant="secondary">Book a Strategy Call</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
