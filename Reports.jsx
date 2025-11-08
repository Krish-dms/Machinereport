import React, { useState } from 'react';

export default function Reports(){
  const API = import.meta.env.VITE_API_URL || (process.env.REACT_APP_API_URL || 'http://localhost:5000/api');
  const [date, setDate] = useState('');
  const [month, setMonth] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const getDaily = async ()=>{
    setError(null);
    if(!date) { setError('Choose date'); return; }
    try{
      const res = await fetch(`${API}/reports/daily?date=${date}`);
      const j = await res.json(); setResult(j);
    }catch(e){ setError('Error'); }
  };

  const getMonthly = async ()=>{
    setError(null);
    if(!month) { setError('Choose month'); return; }
    try{
      const res = await fetch(`${API}/reports/monthly?month=${month}`);
      const j = await res.json(); setResult(j);
    }catch(e){ setError('Error'); }
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Reports</h2>
      {error && <div className="mb-2 text-red-600">{error}</div>}
      <div className="flex gap-2 items-center mb-4">
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="p-2 border rounded" />
        <button onClick={getDaily} className="px-3 py-1 rounded bg-[#0f4c81] text-white">Daily</button>
        <input type="month" value={month} onChange={e=>setMonth(e.target.value)} className="p-2 border rounded" />
        <button onClick={getMonthly} className="px-3 py-1 rounded bg-[#0f4c81] text-white">Monthly</button>
      </div>

      {result && (
        <div>
          <h3 className="font-medium">Results</h3>
          <pre className="bg-gray-100 p-2 rounded max-h-96 overflow-auto">{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}