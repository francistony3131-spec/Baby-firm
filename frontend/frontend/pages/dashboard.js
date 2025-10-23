import {useEffect, useState} from 'react';
import axios from 'axios';
export default function Dashboard(){
  const [signals,setSignals]=useState([]);
  useEffect(()=>{ async function load(){ const token = localStorage.getItem('bf_token'); if(!token) return; try{ const r = await axios.get(process.env.NEXT_PUBLIC_API+'/api/protected/signals', { headers: { Authorization: 'Bearer '+token } }); setSignals(r.data.signals || []); }catch(err){ console.log(err); } } load(); },[]);
  return (<div style={{maxWidth:800, margin:'40px auto'}}><h2>Dashboard</h2><pre>{JSON.stringify(signals,null,2)}</pre></div>)
}
