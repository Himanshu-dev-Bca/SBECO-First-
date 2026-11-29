import * as THREE from 'three';

// Convert latitude & longitude (degrees) to 3D Vector3 on sphere of given radius
export function latLonToVector3(lat, lon, radius = 2) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return new THREE.Vector3(x, y, z);
}

// 5 Critical Tracking Events (CTEs) conforming to FDA FSMA 204 & GS1 EPCIS
export const TRACE_NODES = [
  {
    id: 'harvest',
    stepNumber: 1,
    cteCode: 'CTE-HARVEST',
    title: 'Harvest & Packhouse Inception',
    location: 'Salinas Valley, CA · Field 14B',
    lat: 36.6777,
    lon: -121.6555,
    tag: 'Commissioning Event',
    detail: 'Hydro-vacuum cooled to 34.0°F within 90 minutes. GS1 GTIN-14 and digital lot assigned under PrimusGFS audit.',
    metrics: { pulpTemp: '34.0°F', humidity: '94% RH', certStatus: 'USDA Organic' },
    color: '#d4b483', // Champagne gold
  },
  {
    id: 'transporter',
    stepNumber: 2,
    cteCode: 'CTE-SHIPPING',
    title: 'Refrigerated Line-Haul Transit',
    location: 'I-80 East Corridor · Reefer Unit 104',
    lat: 35.3733,
    lon: -119.0187,
    tag: 'Carrier Telemetry',
    detail: 'Autonomous cellular BLE dataloggers streaming setpoint vs. return-air delta every 120s. Zero thermal excursion.',
    metrics: { airTemp: '34.2°F', setpoint: '34.0°F', shock: '< 0.05g' },
    color: '#4db2ff', // Atmosphere blue
  },
  {
    id: 'warehouse',
    stepNumber: 3,
    cteCode: 'CTE-TRANSFORMATION',
    title: 'Cold Storage & Distribution Hub',
    location: 'Denver Distribution Center · Dock 12',
    lat: 39.7392,
    lon: -104.9903,
    tag: 'Automated Receiving',
    detail: 'Optical quality grading scan and tamper-seal verification. Multi-signature digital BOL acceptance logged.',
    metrics: { intakeTemp: '33.8°F', ethylene: '0.012 ppm', sealVerified: '100% Intact' },
    color: '#4db2ff',
  },
  {
    id: 'retailer',
    stepNumber: 4,
    cteCode: 'CTE-RECEIVING',
    title: 'Supermarket Shelf Receiving',
    location: 'FreshMarket Co. · Manhattan, NY',
    lat: 41.8781,
    lon: -87.6298,
    tag: 'Inventory Intake',
    detail: 'Dock scan ingests lot into smart refrigerated display shelves. Arrhenius freshness index computes optimal shelf rotation.',
    metrics: { displayTemp: '35.1°F', remainingLife: '8 Days', markdownRisk: 'Zero' },
    color: '#bc490b', // Twilight orange
  },
  {
    id: 'consumer',
    stepNumber: 5,
    cteCode: 'CTE-VERIFICATION',
    title: 'Consumer Point-of-Sale Resolution',
    location: 'Brooklyn, New York',
    lat: 40.7128,
    lon: -74.0060,
    tag: 'GS1 Digital Link',
    detail: 'Smartphone camera resolves standardized GS1 Digital Link. Harvest date, cold-chain temperature curve, and provenance audit presented instantly.',
    metrics: { resolutionTime: '320ms', authStatus: 'Cryptographic', appRequired: 'None' },
    color: '#d4b483',
  }
];

// Generate 3D curved arc points between two coordinates
export function createArcCurve(vStart, vEnd, altitude = 0.4) {
  const distance = vStart.distanceTo(vEnd);
  const mid = vStart.clone().add(vEnd).multiplyScalar(0.5);
  const midLen = mid.length();
  
  // Elevate midpoint outward along normal vector
  mid.normalize().multiplyScalar(midLen + distance * altitude);

  return new THREE.QuadraticBezierCurve3(vStart, mid, vEnd);
}
