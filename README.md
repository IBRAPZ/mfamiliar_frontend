MFamiliar Frontend (connects to your existing backend)

How to run:
1. Ensure your backend is running at http://localhost:8080
2. In this frontend folder run:
   npm install
   npm run dev

Tailwind: the project includes Tailwind as dev dependency. If classes don't appear, run:
  npx tailwindcss -i ./src/styles/tailwind.css -o ./src/styles/output.css --watch

API endpoints used:
POST /usuarios (register)
POST /usuarios/login (login)
GET /usuarios
GET /usuarios/{id}
GET /familiares

Make sure your backend accepts requests from http://localhost:5173 (CORS) or configure controllers with @CrossOrigin.
