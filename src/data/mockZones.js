// Hardcoded GeoJSON or just basic lists for the 5 cities
export const CITIES = {
  Bengaluru: ["Koramangala", "Indiranagar", "Whitefield", "HSR Layout", "Jayanagar"],
  Mumbai: ["Andheri", "Bandra", "Dadar", "Thane", "Navi Mumbai"],
  Delhi: ["Connaught Place", "Lajpat Nagar", "Dwarka", "Rohini", "Noida"],
  Hyderabad: ["Hitech City", "Banjara Hills", "Secunderabad", "Gachibowli"],
  Chennai: ["T. Nagar", "Anna Nagar", "Velachery", "Adyar", "Tambaram"]
};

// Colors mapping over the risks
export const RISK_COLORS = {
  Safe: "🟢",
  Moderate: "🟡",
  Risky: "🟠",
  HighRisk: "🔴"
};

export const MOCK_GEOJSON = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        name: "Koramangala",
        riskScore: 78,
        riskLevel: "HighRisk",
        demand: "Low",
        rainDelay: "30 min",
        disruptionChance: 80,
        estimatedLoss: 250,
        coverage: 300,
        aiBreakdown: { rain: 40, traffic: 20, demand: -10 },
        suggestion: "Move to Indiranagar for +₹120 earnings",
        eventMarker: { type: "Rain", coords: [12.93, 77.62], time: "10:40 AM" }
      },
      geometry: { type: "Polygon", coordinates: [[[77.61, 12.92], [77.63, 12.92], [77.63, 12.94], [77.61, 12.94], [77.61, 12.92]]] }
    },
    {
      type: "Feature",
      properties: {
        name: "Indiranagar",
        riskScore: 25,
        riskLevel: "Safe",
        demand: "High",
        rainDelay: null,
        disruptionChance: 15,
        estimatedLoss: 0,
        coverage: 300,
        aiBreakdown: { rain: 5, traffic: 10, demand: 5 },
        suggestion: "Optimal Zone. High surge pricing active.",
        isBestZone: true,
        eventMarker: null
      },
      geometry: { type: "Polygon", coordinates: [[[77.63, 12.97], [77.65, 12.97], [77.65, 12.99], [77.63, 12.99], [77.63, 12.97]]] }
    },
    {
      type: "Feature",
      properties: {
        name: "HSR Layout",
        riskScore: 45,
        riskLevel: "Moderate",
        demand: "Moderate",
        rainDelay: "10 min",
        disruptionChance: 35,
        estimatedLoss: 80,
        coverage: 300,
        aiBreakdown: { rain: 15, traffic: 20, demand: 10 },
        suggestion: "Moderate activity. Consider moving to Indiranagar.",
        eventMarker: null
      },
      geometry: { type: "Polygon", coordinates: [[[77.63, 12.91], [77.65, 12.91], [77.65, 12.93], [77.63, 12.93], [77.63, 12.91]]] }
    },
    {
      type: "Feature",
      properties: {
        name: "Whitefield",
        riskScore: 60,
        riskLevel: "Risky",
        demand: "Moderate",
        rainDelay: "20 min",
        disruptionChance: 55,
        estimatedLoss: 160,
        coverage: 300,
        aiBreakdown: { rain: 30, traffic: 25, demand: 5 },
        suggestion: "High traffic & rain risk. Surge pricing partially offsets risk.",
        eventMarker: null
      },
      geometry: { type: "Polygon", coordinates: [[[77.74, 12.97], [77.76, 12.97], [77.76, 12.99], [77.74, 12.99], [77.74, 12.97]]] }
    },
    {
      type: "Feature",
      properties: {
        name: "Jayanagar",
        riskScore: 18,
        riskLevel: "Safe",
        demand: "High",
        rainDelay: null,
        disruptionChance: 10,
        estimatedLoss: 0,
        coverage: 300,
        aiBreakdown: { rain: 2, traffic: 8, demand: 8 },
        suggestion: "Low risk & high demand. Great earnings potential here.",
        eventMarker: null
      },
      geometry: { type: "Polygon", coordinates: [[[77.57, 12.92], [77.59, 12.92], [77.59, 12.94], [77.57, 12.94], [77.57, 12.92]]] }
    }
  ]
};
