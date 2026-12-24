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