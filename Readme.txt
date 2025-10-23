==========================
✈️ Flight Tracker System (FlightAware Clone)
==========================

Developed By: Sohaib Liaqat  
Course: Artificial Intelligence  
Instructor: [Your Instructor’s Name]  
Date: [Your Submission Date]

--------------------------------------------------
PROJECT OVERVIEW
--------------------------------------------------
This project is a Flight Tracking System inspired by FlightAware.
It simulates how planes send radio signal data to a server that tracks their real-time location, updates their flight status, and logs completed flights.

The system uses Node.js, Express, and MongoDB to:
- Store and track flight data
- Update flight positions in real-time
- Log completed flights once they land

--------------------------------------------------
TECHNOLOGIES USED
--------------------------------------------------
1. Node.js - Server runtime
2. Express.js - Web framework
3. MongoDB - NoSQL database
4. Mongoose - ODM for MongoDB
5. Dotenv - For environment configuration

--------------------------------------------------
FOLDER STRUCTURE
--------------------------------------------------
flight-tracker/
│
├── models/
│   └── Flight.js
│
├── routes/
│   └── flightRoutes.js
│
├── public/
│   └── index.html
│
├── server.js
├── package.json
├── .env
└── README.txt

--------------------------------------------------
HOW TO RUN THE PROJECT
--------------------------------------------------
1. Clone or extract the project folder.
2. Open it in Visual Studio Code.
3. Run these commands in the terminal:

   npm install
   node server.js

4. Ensure MongoDB is running locally at:
   mongodb://127.0.0.1:27017/flight_tracker

5. Open your browser and visit:
   http://localhost:3000

--------------------------------------------------
API ENDPOINTS
--------------------------------------------------

1) Add / Update Flight Data
----------------------------------
URL: /api/flight  
Method: POST  
Description: Adds or updates a flight’s current position and status in MongoDB.

Example Request Body:
{
  "flightNumber": "PK123",
  "latitude": 24.8607,
  "longitude": 67.0011,
  "altitude": 30000,
  "status": "enroute"
}

----------------------------------
2) Get Flight Tracking Info
----------------------------------
URL: /api/flight/:flightNumber  
Method: GET  
Description: Returns the latest position and status of a given flight.

Example:
http://localhost:3000/api/flight/PK123

Example Response:
{
  "_id": "66e45e83a123b09f8a123456",
  "flightNumber": "PK123",
  "latitude": 24.8607,
  "longitude": 67.0011,
  "altitude": 30000,
  "status": "enroute",
  "updatedAt": "2025-10-22T19:21:00.000Z"
}

----------------------------------
3) Get All Completed Flight Logs
----------------------------------
URL: /api/logs  
Method: GET  
Description: Shows all flights that have landed and were moved to the logs collection.

Example Response:
[
  {
    "flightNumber": "EK201",
    "origin": "Dubai",
    "destination": "London",
    "path": [
      { "latitude": 25.2048, "longitude": 55.2708 },
      { "latitude": 51.5074, "longitude": -0.1278 }
    ],
    "status": "landed"
  }
]

--------------------------------------------------
DATABASE COLLECTIONS
--------------------------------------------------
1. flights → Stores active flights currently in the air
2. flightlogs → Stores completed flights that have landed

--------------------------------------------------
WORKFLOW EXAMPLE
--------------------------------------------------
1. Use POST API to add flight data.
2. Use GET API to track flight status.
3. When flight status changes to "landed", it automatically moves to flightlogs collection.
4. View all completed flights using /api/logs.

--------------------------------------------------
BONUS FEATURE
--------------------------------------------------
A bonus visualization can be created using Leaflet.js or MapBox
to display flight paths dynamically on a world map using flight coordinates.

--------------------------------------------------
GRADING BREAKDOWN
--------------------------------------------------
Schema Design ..................... 25 Marks  
API Design ........................ 25 Marks  
Implementation Correctness ........ 25 Marks  
Documentation ..................... 5 Marks  
Bonus (Map Visualization) ......... 20 Marks  

--------------------------------------------------
CONCLUSION
--------------------------------------------------
This project successfully demonstrates a simplified version of FlightAware’s real-time flight tracking system using Node.js, Express, and MongoDB. 
It covers all required APIs, database design, and implementation goals for tracking and logging flights efficiently.
