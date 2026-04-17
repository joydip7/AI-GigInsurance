export const MOCK_WORKERS = Array.from({ length: 100 }, (_, i) => {
  const platforms = ['Swiggy', 'Zomato', 'Zepto'];
  const cities = ['Bengaluru', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai'];
  const zones = {
    'Bengaluru': ["Koramangala", "Indiranagar", "Whitefield", "HSR Layout", "Jayanagar"],
    'Mumbai': ["Andheri", "Bandra", "Dadar", "Thane", "Navi Mumbai"],
    'Delhi': ["Connaught Place", "Lajpat Nagar", "Dwarka", "Rohini", "Noida"],
    'Hyderabad': ["Hitech City", "Banjara Hills", "Secunderabad", "Gachibowli"],
    'Chennai': ["T. Nagar", "Anna Nagar", "Velachery", "Adyar", "Tambaram"]
  };
  const statuses = ['Active', 'Idle', 'At Risk'];
  const risks = ['Low', 'Moderate', 'High'];
  const plans = ['Basic', 'Standard', 'Premium'];

  const city = cities[Math.floor(Math.random() * cities.length)];
  const zone = zones[city][Math.floor(Math.random() * zones[city].length)];
  const status = statuses[Math.floor(Math.random() * statuses.length)];
  const risk = status === 'At Risk' ? 'High' : risks[Math.floor(Math.random() * risks.length)];
  const plan = plans[Math.floor(Math.random() * plans.length)];
  
  // Base coordinates for mapping (centered around common city clusters)
  const baseCoords = {
    'Bengaluru': { lat: 12.9716, lng: 77.5946 },
    'Mumbai': { lat: 19.0760, lng: 72.8777 },
    'Delhi': { lat: 28.6139, lng: 77.2090 },
    'Hyderabad': { lat: 17.3850, lng: 78.4867 },
    'Chennai': { lat: 13.0827, lng: 80.2707 }
  };

  const coords = [
    baseCoords[city].lat + (Math.random() - 0.5) * 0.1,
    baseCoords[city].lng + (Math.random() - 0.5) * 0.1
  ];

  return {
    id: `WRK-${1000 + i}`,
    name: [
      'Arun', 'Priya', 'Rohan', 'Ananya', 'Vikram', 'Sanya', 'Amit', 'Neha', 'Suresh', 'Meera',
      'Rahul', 'Kavita', 'Sanjay', 'Deepa', 'Rajesh', 'Sunita', 'Anil', 'Pooja', 'Vijay', 'Anita'
    ][Math.floor(Math.random() * 20)] + ' ' + String.fromCharCode(65 + Math.floor(Math.random() * 26)) + '.',
    platform: platforms[Math.floor(Math.random() * platforms.length)],
    city,
    location: zone,
    coords,
    plan,
    earnings: Math.floor(Math.random() * 800) + 200,
    reputation: Math.floor(Math.random() * 400) + 600,
    riskLevel: risk,
    status,
    lastActive: `${Math.floor(Math.random() * 10) + 1}m ago`,
    suspiciousBehavior: Math.random() > 0.9,
    gpsInconsistency: Math.random() > 0.92,
    payoutHistory: [],
    insights: {
      earningsTrend: Array.from({ length: 7 }, () => Math.floor(Math.random() * 100) + 50),
      claims: Math.floor(Math.random() * 5),
      fraudAnalysis: Math.random() > 0.85 ? "Frequent high-value claims in short intervals" : "Consistent delivery patterns",
      trustBreakdown: {
        identity: Math.floor(Math.random() * 20) + 80,
        behavior: Math.floor(Math.random() * 20) + 80,
        network: Math.floor(Math.random() * 20) + 80
      }
    }
  };
});

export const CITY_COORDS = {
    'Bengaluru': [12.9716, 77.5946],
    'Mumbai': [19.0760, 72.8777],
    'Delhi': [28.6139, 77.2090],
    'Hyderabad': [17.3850, 78.4867],
    'Chennai': [13.0827, 80.2707]
};

export const ZONES = {
    'Bengaluru': ["Koramangala", "Indiranagar", "Whitefield", "HSR Layout", "Jayanagar"],
    'Mumbai': ["Andheri", "Bandra", "Dadar", "Thane", "Navi Mumbai"],
    'Delhi': ["Connaught Place", "Lajpat Nagar", "Dwarka", "Rohini", "Noida"],
    'Hyderabad': ["Hitech City", "Banjara Hills", "Secunderabad", "Gachibowli"],
    'Chennai': ["T. Nagar", "Anna Nagar", "Velachery", "Adyar", "Tambaram"]
};
