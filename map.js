const map = L.map("map").setView([30.3753, 69.3451], 5); // Center Pakistan

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
}).addTo(map);

const flightMarkers = {};

async function updateFlights() {
  const flightIds = ["PK123", "EK201", "QR612"];
  
  for (const flightId of flightIds) {
    const res = await fetch(`/api/flights/${flightId}`);
    if (!res.ok) continue;
    
    const flight = await res.json();
    const lastUpdate = flight.updates.at(-1);
    if (!lastUpdate) continue;

    const { latitude, longitude, speed, altitude, timestamp, status } = lastUpdate;

    if (!flightMarkers[flightId]) {
      flightMarkers[flightId] = L.marker([latitude, longitude])
        .addTo(map)
        .bindPopup(`<b>${flightId}</b><br>Status: ${status}<br>Speed: ${speed} km/h<br>Altitude: ${altitude} ft<br>Updated: ${new Date(timestamp).toLocaleString()}`);
    } else {
      flightMarkers[flightId].setLatLng([latitude, longitude]);
      flightMarkers[flightId].setPopupContent(
        `<b>${flightId}</b><br>Status: ${status}<br>Speed: ${speed} km/h<br>Altitude: ${altitude} ft<br>Updated: ${new Date(timestamp).toLocaleString()}`
      );
    }
  }
}

setInterval(updateFlights, 5000);
updateFlights();
