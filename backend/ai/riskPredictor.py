import sys
import json
import random

def calculate_risk(city, platform):
    # Dummy logic to simulate an ML model evaluating risk based on city
    city = city.lower()
    
    # Base probabilities
    rain_risk = "Low"
    heat_risk = "Low"
    aqi_risk = "Low"
    
    if city in ["mumbai", "kochi", "goa"]:
        rain_risk = "High"
    elif city in ["delhi", "gurgaon", "noida"]:
        aqi_risk = "High"
        heat_risk = "Medium"
    elif city in ["chennai", "hyderabad", "jaipur"]:
        heat_risk = "High"
    
    if random.random() > 0.8:
         curr_risk = random.choice(["rain", "heat", "aqi"])
         if curr_risk == "rain": rain_risk = "High"
         if curr_risk == "heat": heat_risk = "High"
         if curr_risk == "aqi": aqi_risk = "High"
         
    # Calculate price dynamically
    base_price = 30 # standard plan
    
    if rain_risk == "High": base_price += 5
    if heat_risk == "High": base_price += 3
    if aqi_risk == "High": base_price += 4
    
    print(json.dumps({
        "rainRisk": rain_risk,
        "heatRisk": heat_risk,
        "aqiRisk": aqi_risk,
        "recommendedPrice": base_price
    }))

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print(json.dumps({"error": "Missing arguments"}))
        sys.exit(1)
        
    city_arg = sys.argv[1]
    platform_arg = sys.argv[2]
    
    calculate_risk(city_arg, platform_arg)
