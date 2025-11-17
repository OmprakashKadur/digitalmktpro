import Hero from '../components/Hero';
import CampaignStudio from '../components/CampaignStudio';
import OutcomePackages from '../components/OutcomePackages';
import CaseStudyPreview from '../components/CaseStudyPreview';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import ProofWall from '../components/ProofWall';

export default function Home() {
  return (
    <>
      <Hero />
      <ProofWall />
      <CampaignStudio />
      <OutcomePackages />
      <CaseStudyPreview />
      <TestimonialsCarousel />
    </>
  );
}
