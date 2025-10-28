import React from 'react';
import Navbar from './components/Navbar';
import Rutas from './routes/Rutas';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-teal-50 text-gray-800">
      <Navbar />
      <main className="max-w-5xl mx-auto p-6">
        <Rutas />
      </main>
    </div>
  );
}
