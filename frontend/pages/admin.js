import {useEffect, useState} from 'react';
import axios from 'axios';
export default function Admin(){
  const [payments,setPayments]=useState([]);
  useEffect(()=>{ async function load(){ const token = localStorage.getItem('bf_token'); if(!token) return; try{ const r = await axios.get(process.env.NEXT_PUBLIC_API+'/api/admin/payments', {headers:{Authorization:'Bearer '+token}}); setPayments(r.data.payments); }catch(err){console.log(err);} } load(); },[]);
  async function approve(id){ const token = localStorage.getItem('bf_token'); await axios.post(process.env.NEXT_PUBLIC_API+'/api/admin/payments/'+id+'/approve', {}, {headers:{Authorization:'Bearer '+token}}); alert('approved'); window.location.reload(); }
  async function reject(id){ const token = localStorage.getItem('bf_token'); await axios.post(process.env.NEXT_PUBLIC_API+'/api/admin/payments/'+id+'/reject', {reason:'invalid'}, {headers:{Authorization:'Bearer '+token}}); alert('rejected'); window.location.reload(); }
  return (<div style={{maxWidth:1000, margin:'40px auto'}}><h2>Admin - Payments</h2><table border={1} cellPadding={6}><thead><tr><th>ID</th><th>User</th><th>Amount(kobo)</th><th>Plan</th><th>Status</th><th>Actions</th></tr></thead><tbody>{payments.map(p=>(<tr key={p.id}><td>{p.id}</td><td>{p.email}</td><td>{p.amount_bigint}</td><td>{p.plan}</td><td>{p.status}</td><td>{p.status==='pending' && (<span><button onClick={()=>approve(p.id)}>Approve</button> <button onClick={()=>reject(p.id)}>Reject</button></span>)}</td></tr>))}</tbody></table></div>)
}
