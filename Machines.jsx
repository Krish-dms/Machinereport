import React, { useEffect, useState } from 'react';

export default function Machines(){
  const API = import.meta.env.VITE_API_URL || (process.env.REACT_APP_API_URL || 'http://localhost:5000/api');
  const [machines, setMachines] = useState([]);
  const [form, setForm] = useState({ name: '', code: '', location: '' });
  const [error, setError] = useState(null);

  const load = async ()=>{
    try{
      const res = await fetch(`${API}/machines`);
      const data = await res.json();
      setMachines(data);
    }catch(e){ setError('Server error while loading machines'); }
  };

  useEffect(()=>{ load(); },[]);

  const add = async (e)=>{
    e.preventDefault(); setError(null);
    if(!form.name||!form.code){ setError('Name and code required'); return; }
    try{
      const res = await fetch(`${API}/machines`, { method: 'POST', headers:{'content-type':'application/json'}, body: JSON.stringify(form) });
      if(!res.ok){ const j=await res.json(); setError(j.message||'Add failed'); return; }
      setForm({ name:'', code:'', location:'' });
      load();
    }catch(e){ setError('Network error'); }
  };

  const remove = async (id)=>{
    if(!confirm('Delete this machine?')) return;
    try{
      const res = await fetch(`${API}/machines/${id}`, { method: 'DELETE' });
      if(!res.ok){ const j=await res.json(); setError(j.message||'Delete failed'); return; }
      load();
    }catch(e){ setError('Network error'); }
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Machines</h2>
      {error && <div className="mb-2 text-red-600">{error}</div>}
      <form onSubmit={add} className="flex gap-2 mb-4">
        <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name" className="p-2 border rounded" />
        <input value={form.code} onChange={e=>setForm({...form,code:e.target.value})} placeholder="Code" className="p-2 border rounded" />
        <input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="Location" className="p-2 border rounded" />
        <button className="px-4 py-2 bg-[#0f4c81] text-white rounded">Add</button>
      </form>

      <table className="w-full table-auto">
        <thead><tr><th>Name</th><th>Code</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {machines.map(m=> (
            <tr key={m._id} className="border-t">
              <td>{m.name}</td>
              <td>{m.code}</td>
              <td>{m.status}</td>
              <td>
                <button onClick={()=>remove(m._id)} className="px-3 py-1 rounded bg-red-600 text-white">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}