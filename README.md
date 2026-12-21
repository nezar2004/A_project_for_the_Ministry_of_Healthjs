# Amal API

Backend for the [Amal website](https://github.com/nezar2004/A_project_for_the_Ministry_of_Health).

```text
server/                 Express API, Firebase integration and booking/login services
  server.js             Application and API routes
  firebase-backend.js    Authenticated Firebase integration
  patient-login.js       National ID sign-in
  booking-service.js     Booking authorization and transactions
  booking-core.js        Shared booking calculations
bot/
  chat-provider.js       Gemini provider integration and retry handling
tests/                  Unit and emulator integration checks
server.js               Compatibility entry point
```

Run `npm ci`, then `npm start`. Existing hosting commands (`npm start` or `node server.js`) still work through the root entry point. `npm test` runs the unit tests. Integration tests continue to use the root `firebase.test.json`.

Environment configuration is unchanged: `GOOGLE_API_KEY`, optional `GEMINI_MODEL`, `ALLOWED_ORIGINS`, `FIREBASE_SERVICE_ACCOUNT_JSON`, and any existing Firebase authentication settings. Keep credentials in the hosting environment. Reorganizing files does not change API paths, Firebase data, permissions, or the listening port.
