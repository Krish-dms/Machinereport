import React, { useEffect, useState } from 'react';

export default function Repairs(){
  const API = import.meta.env.VITE_API_URL || (process.env.REACT_APP_API_URL || 'http://localhost:5000/api');
  const [repairs, setRepairs] = useState([]);
  const [form, setForm] = useState({ machine: '', reason: '', takenBy: '' });
  const [machines, setMachines] = useState([]);
  const [error, setError] = useState(null);

  useEffect(()=>{ (async()=>{
    try{
      const mres = await fetch(`${API}/machines`); setMachines(await mres.json());
      const rres = await fetch(`${API}/repairs`); setRepairs(await rres.json());
    }catch(e){ setError('Error loading'); }
  })(); },[]);

  const submit = async e => {
    e.preventDefault(); setError(null);
    if(!form.machine || !form.takenBy) { setError('Machine and takenBy required'); return; }
    try{
      const res = await fetch(`${API}/repairs`, { method: 'POST', headers:{'content-type':'application/json'}, body: JSON.stringify(form) });
      if(!res.ok){ const j=await res.json(); setError(j.message||'Failed'); return; }
      setForm({ machine:'', reason:'', takenBy:'' });
      const rres = await fetch(`${API}/repairs`); setRepairs(await rres.json());
    }catch(e){ setError('Network error'); }
  };

  const markReturned = async id=>{
    try{
      const res = await fetch(`${API}/repairs/${id}`, { method: 'PUT', headers:{'content-type':'application/json'}, body: JSON.stringify({ status: 'returned', returnedAt: new Date().toISOString(), returnedBy: 'Warehouse' }) });
      if(!res.ok){ const j=await res.json(); setError(j.message||'Failed'); return; }
      const rres = await fetch(`${API}/repairs`); setRepairs(await rres.json());
    }catch(e){ setError('Network error'); }
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Repairs / Outward Tracking</h2>
      {error && <div className="mb-2 text-red-600">{error}</div>}
      <form onSubmit={submit} className="flex gap-2 mb-4">
        <select value={form.machine} onChange={e=>setForm({...form,machine:e.target.value})} className="p-2 border rounded">
          <option value="">Select Machine</option>
          {machines.map(m=> <option value={m._id} key={m._id}>{m.name} ({m.code})</option>)}
        </select>
        <input value={form.takenBy} onChange={e=>setForm({...form,takenBy:e.target.value})} placeholder="Taken By" className="p-2 border rounded" />
        <input value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})} placeholder="Reason/Notes" className="p-2 border rounded" />
        <button className="px-4 py-2 bg-[#0f4c81] text-white rounded">Create</button>
      </form>

      <ul className="space-y-2">
        {repairs.map(r=> (
          <li key={r._id} className="p-2 border rounded flex justify-between">
            <div>
              <div><strong>{r.machine?.name || '—'}</strong> — {r.reason}</div>
              <div className="text-sm text-gray-500">Taken by: {r.takenBy} on {new Date(r.takenAt).toLocaleString()}</div>
            </div>
            <div className="flex items-center gap-2">
              {r.status !== 'returned' && <button onClick={()=>markReturned(r._id)} className="px-3 py-1 rounded bg-green-600 text-white">Mark Returned</button>}
              <div className="text-sm">{r.status}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}