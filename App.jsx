import React from 'react';
import Machines from './components/Machines';
import Repairs from './components/Repairs';
import Reports from './components/Reports';

export default function App(){
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow p-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-[#0f4c81]">Jalpooree Maintenance System</h1>
        <div className="text-sm">Logged in as: <strong>Maintenance Exec</strong></div>
      </header>
      <main className="p-4 grid grid-cols-4 gap-4">
        <nav className="col-span-1 bg-white p-4 rounded-xl shadow">
          <ul className="space-y-2">
            <li className="font-medium">Navigation</li>
            <li><a href="#machines" className="block py-2">Machines</a></li>
            <li><a href="#repairs" className="block py-2">Repairs / Outward</a></li>
            <li><a href="#reports" className="block py-2">Reports</a></li>
          </ul>
        </nav>
        <section id="machines" className="col-span-3 bg-white p-4 rounded-xl shadow">
          <Machines />
        </section>

        <section id="repairs" className="col-span-3 bg-white p-4 rounded-xl shadow">
          <Repairs />
        </section>

        <section id="reports" className="col-span-3 bg-white p-4 rounded-xl shadow">
          <Reports />
        </section>
      </main>
    </div>
  );
}