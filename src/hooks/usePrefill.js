import { useNavigate } from 'react-router-dom';

export function usePrefill() {
  const navigate = useNavigate();

  const prefillCampaign = (data) => {
    const params = new URLSearchParams({
      objective: data.objective || '',
      budget: data.budget || '',
      timeline: data.timeline || '',
      industry: data.industry || '',
    });

    navigate(`/?${params.toString()}#campaign-studio`);
  };

  return prefillCampaign;
}
