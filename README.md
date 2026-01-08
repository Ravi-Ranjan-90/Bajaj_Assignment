## Setup and Run Instructions

### Prerequisites
- Node.js 
- MongoDB (local)

### Steps to Run
1. Clone the repository
2. Navigate to the Backend folder
3. Install dependencies:
   npm install
4. Create a .env file with:
   PORT=3000
   MONGO_URI=xyz
5. Start the server:
   npm run dev

The server will run on http://localhost:3000

---

## API Details

### Instrument APIs
- GET /api/v1/instruments
- POST /api/v1/instruments

### Order Management APIs
- POST /api/v1/orders
- GET /api/v1/orders/{orderId}

### Trade APIs
- GET /api/v1/trades

### Portfolio APIs
- GET /api/v1/portfolio

---

## Assumptions Made During Implementation

- Authentication is mocked using a single hardcoded user.
- No real market data or live trading integration is used.
- Orders are executed immediately for simplicity.
- Prices are simulated using stored instrument data.
- MongoDB is used as a lightweight local database.
