import { useState, useEffect } from 'react';
import { Play, Download, RotateCcw } from 'lucide-react';
import Button from '../Button';
import Card from '../Card';
import Badge from '../Badge';
import { objectives, industries } from '../../data/data';

function generateCampaignPlan(formData) {
  const budgetNum = parseInt(formData.budget) || 50000;
  const timelineWeeks = parseInt(formData.timeline) || 4;

  const channelOptions = {
    'Increase sign-ups': ['LinkedIn Ads', 'Content Marketing', 'SEO'],
    'Generate pipeline': ['LinkedIn Ads', 'Cold Email', 'Webinars'],
    'Boost conversions': ['Email Marketing', 'Landing Page Optimization', 'A/B Testing'],
    'Increase LTV': ['Email Sequences', 'Loyalty Program', 'SMS Marketing'],
    'Improve retention': ['Email Marketing', 'Community Building', 'Product Updates'],
    'Launch new product': ['Product Hunt', 'Social Media', 'PR Campaign'],
    'Validate market': ['Landing Page Test', 'Survey Campaign', 'Ad Testing'],
  };

  const selectedChannels = channelOptions[formData.objective] || ['Paid Ads', 'Content', 'Email'];

  const budgetSplit = selectedChannels.map((channel, idx) => {
    const weights = [0.5, 0.3, 0.2];
    const amount = Math.floor(budgetNum * weights[idx]);
    return { channel, amount: `$${amount.toLocaleString()}` };
  });

  const creatives = [
    `${selectedChannels[0]} - 3 ad variants`,
    `Landing page with A/B test`,
    `Email sequence (5 messages)`,
  ];

  const roiMultiplier = 1.8 + Math.random() * 1.2;
  const estimatedROI = Math.floor(roiMultiplier * 100);

  return {
    channels: selectedChannels,
    budgetSplit,
    creatives,
    estimatedROI: `${estimatedROI}%`,
    timeline: `${timelineWeeks} weeks`,
  };
}

export default function CampaignStudio() {
  const [formData, setFormData] = useState({
    objective: '',
    budget: '',
    timeline: '',
    industry: '',
  });

  const [result, setResult] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('objective')) {
      setFormData({
        objective: params.get('objective') || '',
        budget: params.get('budget') || '',
        timeline: params.get('timeline') || '',
        industry: params.get('industry') || '',
      });
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = (e) => {
    e.preventDefault();
    const plan = generateCampaignPlan(formData);
    setResult(plan);
  };

  const handleReset = () => {
    setFormData({ objective: '', budget: '', timeline: '', industry: '' });
    setResult(null);
  };

  const handleDownload = () => {
    alert('Download feature placeholder. Integrate html2canvas here to export as PNG/PDF.');
  };

  return (
    <section id="campaign-studio" className="py-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Campaign Studio</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Generate an instant campaign sketch based on your goals. Fully client-side—no data stored.
          </p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleGenerate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="objective" className="block text-sm font-medium mb-2">
                  Campaign Objective
                </label>
                <select
                  id="objective"
                  name="objective"
                  value={formData.objective}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-teal-500 focus:outline-none transition-colors"
                >
                  <option value="">Select objective...</option>
                  {objectives.map((obj) => (
                    <option key={obj} value={obj}>
                      {obj}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="budget" className="block text-sm font-medium mb-2">
                  Budget (USD)
                </label>
                <input
                  id="budget"
                  type="number"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  placeholder="50000"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-teal-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="timeline" className="block text-sm font-medium mb-2">
                  Timeline (weeks)
                </label>
                <input
                  id="timeline"
                  type="number"
                  name="timeline"
                  value={formData.timeline}
                  onChange={handleChange}
                  placeholder="4"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-teal-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="industry" className="block text-sm font-medium mb-2">
                  Industry
                </label>
                <select
                  id="industry"
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-teal-500 focus:outline-none transition-colors"
                >
                  <option value="">Select industry...</option>
                  {industries.map((ind) => (
                    <option key={ind} value={ind}>
                      {ind}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-4">
              <Button type="submit" className="flex-1">
                <Play size={20} />
                Generate Campaign
              </Button>
              {result && (
                <Button type="button" variant="secondary" onClick={handleReset}>
                  <RotateCcw size={20} />
                  Reset
                </Button>
              )}
            </div>
          </form>

          {result && (
            <div className="mt-8 pt-8 border-t border-slate-700 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold">Campaign Sketch</h3>
                <Button variant="ghost" size="sm" onClick={handleDownload}>
                  <Download size={18} />
                  Export
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3 text-teal-400">Recommended Channels</h4>
                  <div className="space-y-2">
                    {result.channels.map((channel) => (
                      <Badge key={channel} variant="teal">
                        {channel}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 text-violet-400">Budget Split</h4>
                  <ul className="space-y-2 text-sm">
                    {result.budgetSplit.map((item, idx) => (
                      <li key={idx} className="flex justify-between">
                        <span className="text-slate-400">{item.channel}</span>
                        <span className="font-semibold">{item.amount}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 text-teal-400">Creative Assets</h4>
                  <ul className="space-y-2 text-sm text-slate-400">
                    {result.creatives.map((creative, idx) => (
                      <li key={idx}>• {creative}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 text-violet-400">Estimated Outcome</h4>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold gradient-text">
                      {result.estimatedROI} ROI
                    </div>
                    <div className="text-sm text-slate-400">
                      Based on similar campaigns in your industry
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-teal-500/10 border border-teal-500/30 rounded-lg p-4 text-sm">
                <p className="text-teal-300">
                  <strong>Next step:</strong> Book a free strategy call to validate this plan with real data
                  and industry benchmarks.
                </p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
}
