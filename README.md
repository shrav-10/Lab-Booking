# Lab Equipment Booking

Students reserve lab equipment for a time slot, without double bookings.

## Features
- Register and login (hashed passwords, JWT)
- Book equipment, view and cancel your own bookings
- Blocks overlapping and past bookings
- Shows already booked slots
- Limits each booking to 3 hours
- Past dates can't be selected
- Admins can add and remove equipment

## Tech and architecture
React (Vite) → Express REST API → MongoDB (Mongoose)
- `client/` React app
- `server/` API: `routes`, `models`, `middleware`

## Run locally
Needs Node.js and MongoDB running locally.

Create `server/.env`:

    MONGO_URI=mongodb://127.0.0.1:27017/lab_booking
    JWT_SECRET=your_long_random_text
    PORT=5000

Backend:

    cd server
    npm install
    node seed.js
    node index.js

Frontend (second terminal):

    cd client
    npm install
    npm run dev

Open http://localhost:5173

## Screenshots
![Login](screenshots/login.png)
![Booking](screenshots/booking.png)
![Validation](screenshots/alreadybooked.png)
![admin](screenshots/Admin.png)

## Testing (manual)
Checked: registration, duplicate email, wrong password, booking, cancelling, past time, end before start, exact and partial overlap, deleted user's token.

## Known limitations
- Two simultaneous requests could both book a slot
- No automated tests or login rate limiting
- Expired sessions need a manual logout
- Admin role is assigned manually in the database
- No email verification

## Code0 usage
Activity 1
Task: Asked Code0 to explain the booking flow.
Help: Traced it from the React form through the API helper and Express route to MongoDB.
Verified: Checked against my code. It missed the auth middleware and time validation, and showed slightly different variable names.
Outcome: Understood the full flow, including where the user ID comes from.
Activity 2
Task: Asked Code0 to review the backend for security issues and edge cases.
Help: It flagged weak date validation, a missing user check and a race condition.
Verified: Checked each against my code, then deleted a test user and confirmed their token was rejected.
Outcome: Fixed the user check in auth.js. The race condition remains a known limitation.
Activity 3
Task: Asked Code0 to plan showing booked time slots.
Help: Suggested one new route and a list on the dashboard, without user names.
Verified: Added it manually, also hid past bookings and refreshed the list after changes, then tested in the browser.
Outcome: Users can see taken slots before booking.
## AI assistance
An AI assistant (Claude) provided code and step-by-step guidance.
Admin access is granted by setting a user's role to admin in the database.