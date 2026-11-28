const http = require('http');

async function main() {
  const payload = {
    variety: 'Blue Sapphire',
    caratWeight: 3.20,
    color: {
      hue: 'Royal Blue',
      tone: '6',
      saturation: 'Vivid',
      distribution: 'Even',
      zoning: 'None',
    },
    clarity: {
      nakedEye: 'Clean',
      loupe10x: 'Very Slight',
      inclusionType: 'Silk needles',
      severity: 'Minor',
    },
    cut: {
      length: 8.5,
      width: 6.8,
      depth: 4.5,
      symmetry: 'Good',
      polish: 'Good',
      windowing: 'None',
      extinction: 'None',
      bulging: 'None',
    },
    treatment: { status: 'Heated', type: 'Traditional Heat' },
    origin: { value: 'Sri Lanka', reliability: 'High' },
    informationReliability: {
      measurements: 'Measured',
      treatment: 'Laboratory Verified',
      origin: 'Laboratory Verified',
    },
  };

  const res = await fetch('http://localhost:3000/api/evaluations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  console.log('Status:', res.status);
  console.log('Evaluation ID:', data.evaluation?._id);
  console.log('Price Suggestion:', JSON.stringify(data.evaluation?.priceSuggestion, null, 2));
}

main().catch(console.error);
