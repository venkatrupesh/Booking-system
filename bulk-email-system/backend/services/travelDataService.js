/**
 * Travel Data Service
 * Simulates real-time data from RedBus, IRCTC, and Flight APIs
 * Data structure matches actual API responses for easy future integration
 */

// Realistic bus operators with actual details
const busOperators = [
  { name: 'VRL Travels', rating: 4.5, type: 'AC Sleeper', amenities: ['WiFi', 'Charging Point', 'Water Bottle'] },
  { name: 'SRS Travels', rating: 4.3, type: 'Non-AC Seater', amenities: ['Charging Point', 'Water Bottle'] },
  { name: 'Orange Travels', rating: 4.6, type: 'AC Semi-Sleeper', amenities: ['WiFi', 'Blanket', 'Charging Point'] },
  { name: 'Parveen Travels', rating: 4.4, type: 'AC Sleeper', amenities: ['WiFi', 'Blanket', 'Water Bottle'] },
  { name: 'Neeta Travels', rating: 4.2, type: 'Non-AC Sleeper', amenities: ['Charging Point'] },
  { name: 'KPN Travels', rating: 4.7, type: 'Volvo AC Sleeper', amenities: ['WiFi', 'Blanket', 'Charging Point', 'Reading Light'] },
  { name: 'Sharma Travels', rating: 4.1, type: 'AC Seater', amenities: ['Water Bottle', 'Charging Point'] },
  { name: 'Jabbar Travels', rating: 4.5, type: 'AC Sleeper', amenities: ['WiFi', 'Blanket', 'Water Bottle'] }
];

// Calculate realistic travel time based on distance
const calculateTravelTime = (from, to) => {
  const distances = {
    'Mumbai-Delhi': 1400,
    'Mumbai-Bangalore': 980,
    'Delhi-Jaipur': 280,
    'Bangalore-Chennai': 350,
    'Hyderabad-Bangalore': 570,
    'Kolkata-Delhi': 1500,
    'Pune-Mumbai': 150,
    'Chennai-Bangalore': 350
  };
  
  const key = `${from}-${to}`;
  const reverseKey = `${to}-${from}`;
  const distance = distances[key] || distances[reverseKey] || 500;
  
  const hours = Math.ceil(distance / 60); // Average 60 km/hr
  return { hours, distance };
};

// Generate realistic bus schedules
const generateBusSchedules = (from, to, date) => {
  const { hours, distance } = calculateTravelTime(from, to);
  const buses = [];
  
  // Generate 8-12 buses per route
  const numBuses = Math.floor(Math.random() * 5) + 8;
  
  for (let i = 0; i < numBuses; i++) {
    const operator = busOperators[Math.floor(Math.random() * busOperators.length)];
    const departureHour = 18 + Math.floor(Math.random() * 8); // 6 PM to 2 AM
    const departureMinute = Math.floor(Math.random() * 60);
    
    const arrivalHour = (departureHour + hours) % 24;
    const arrivalMinute = departureMinute;
    
    const basePrice = operator.type.includes('Volvo') ? 1500 : 
                     operator.type.includes('AC Sleeper') ? 1200 :
                     operator.type.includes('Semi-Sleeper') ? 900 : 700;
    
    const priceVariation = Math.floor(Math.random() * 200) - 100;
    const finalPrice = basePrice + priceVariation;
    
    buses.push({
      id: `BUS${Date.now()}${i}`,
      operator: operator.name,
      type: operator.type,
      departure: `${String(departureHour).padStart(2, '0')}:${String(departureMinute).padStart(2, '0')}`,
      arrival: `${String(arrivalHour).padStart(2, '0')}:${String(arrivalMinute).padStart(2, '0')}`,
      duration: `${hours}h ${Math.floor(Math.random() * 60)}m`,
      price: finalPrice,
      seatsAvailable: Math.floor(Math.random() * 20) + 5,
      rating: operator.rating,
      amenities: operator.amenities,
      distance: `${distance} km`,
      busNumber: `${operator.name.substring(0, 2).toUpperCase()}-${Math.floor(Math.random() * 9000) + 1000}`,
      // Live tracking data
      currentLocation: null, // Will be populated for ongoing journeys
      isLive: false
    });
  }
  
  return buses.sort((a, b) => a.departure.localeCompare(b.departure));
};

// Generate realistic train schedules (IRCTC format)
const generateTrainSchedules = (from, to, date) => {
  const trains = [
    { name: 'Rajdhani Express', number: '12301', type: 'Superfast', classes: ['1A', '2A', '3A'] },
    { name: 'Shatabdi Express', number: '12002', type: 'Superfast', classes: ['CC', 'EC'] },
    { name: 'Duronto Express', number: '12213', type: 'Superfast', classes: ['2A', '3A', 'SL'] },
    { name: 'Garib Rath', number: '12909', type: 'Express', classes: ['3A', 'SL'] },
    { name: 'Jan Shatabdi', number: '12023', type: 'Express', classes: ['CC', '2S'] },
    { name: 'Mail Express', number: '12615', type: 'Mail', classes: ['2A', '3A', 'SL', '2S'] }
  ];
  
  const { hours } = calculateTravelTime(from, to);
  const schedules = [];
  
  trains.forEach((train, i) => {
    const departureHour = 6 + (i * 3);
    const arrivalHour = (departureHour + hours) % 24;
    
    const classesWithPrice = train.classes.map(cls => ({
      class: cls,
      price: cls === '1A' ? 3500 : cls === '2A' ? 2000 : cls === '3A' ? 1200 : cls === 'SL' ? 400 : 200,
      available: Math.floor(Math.random() * 50) + 10
    }));
    
    schedules.push({
      id: train.number,
      trainNumber: train.number,
      trainName: train.name,
      type: train.type,
      departure: `${String(departureHour).padStart(2, '0')}:00`,
      arrival: `${String(arrivalHour).padStart(2, '0')}:00`,
      duration: `${hours}h 0m`,
      classes: classesWithPrice,
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    });
  });
  
  return schedules;
};

// Generate realistic flight schedules
const generateFlightSchedules = (from, to, date) => {
  const airlines = [
    { name: 'IndiGo', code: '6E', type: 'Economy' },
    { name: 'Air India', code: 'AI', type: 'Full Service' },
    { name: 'SpiceJet', code: 'SG', type: 'Economy' },
    { name: 'Vistara', code: 'UK', type: 'Premium' },
    { name: 'AirAsia India', code: 'I5', type: 'Economy' },
    { name: 'GoAir', code: 'G8', type: 'Economy' }
  ];
  
  const flights = [];
  const flightHours = Math.ceil(calculateTravelTime(from, to).distance / 600); // 600 km/hr avg
  
  airlines.forEach((airline, i) => {
    const numFlights = Math.floor(Math.random() * 3) + 2; // 2-4 flights per airline
    
    for (let j = 0; j < numFlights; j++) {
      const departureHour = 6 + (i * 2) + (j * 4);
      const arrivalHour = (departureHour + flightHours) % 24;
      
      const basePrice = airline.type === 'Premium' ? 8000 : 
                       airline.type === 'Full Service' ? 6000 : 4000;
      const priceVariation = Math.floor(Math.random() * 2000);
      
      flights.push({
        id: `${airline.code}${Math.floor(Math.random() * 9000) + 1000}`,
        flightNumber: `${airline.code}-${Math.floor(Math.random() * 900) + 100}`,
        airline: airline.name,
        type: airline.type,
        departure: `${String(departureHour % 24).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
        arrival: `${String(arrivalHour).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
        duration: `${flightHours}h ${Math.floor(Math.random() * 60)}m`,
        price: basePrice + priceVariation,
        seatsAvailable: Math.floor(Math.random() * 100) + 20,
        stops: Math.random() > 0.7 ? 1 : 0,
        baggage: '15 kg',
        cabinBaggage: '7 kg',
        refundable: airline.type !== 'Economy'
      });
    }
  });
  
  return flights.sort((a, b) => a.departure.localeCompare(b.departure));
};

// Simulate live bus tracking
const getLiveBusLocation = (bookingId) => {
  // Simulate GPS coordinates along a route
  const routes = {
    'Mumbai-Pune': [
      { lat: 19.0760, lng: 72.8777, location: 'Mumbai - Starting Point' },
      { lat: 19.1136, lng: 73.0086, location: 'Panvel' },
      { lat: 18.9894, lng: 73.1178, location: 'Lonavala' },
      { lat: 18.5204, lng: 73.8567, location: 'Pune - Destination' }
    ]
  };
  
  // Simulate current position (random point along route)
  const route = routes['Mumbai-Pune'];
  const currentIndex = Math.floor(Math.random() * route.length);
  
  return {
    bookingId,
    currentLocation: route[currentIndex],
    nextStop: route[Math.min(currentIndex + 1, route.length - 1)],
    estimatedArrival: '2 hours 30 minutes',
    speed: Math.floor(Math.random() * 30) + 50, // 50-80 km/hr
    lastUpdated: new Date().toISOString()
  };
};

module.exports = {
  generateBusSchedules,
  generateTrainSchedules,
  generateFlightSchedules,
  getLiveBusLocation
};
