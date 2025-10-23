import {useState} from 'react';
import axios from 'axios';
export default function Subscribe(){
  const [plan,setPlan]=useState('monthly');
  const [amount,setAmount]=useState(70000);
  const [file,setFile]=useState(null);
  async function submit(e){ e.preventDefault();
    const token = localStorage.getItem('bf_token');
    if(!token){ alert('login first'); return; }
    const form = new FormData();
    form.append('plan', plan);
    form.append('amount', amount);
    form.append('method', 'bank_transfer');
    if(file) form.append('proof', file);
    try{
      await axios.post(process.env.NEXT_PUBLIC_API+'/api/payments/create', form, { headers: { Authorization: 'Bearer '+token, 'Content-Type': 'multipart/form-data' }});
      alert('Payment submitted. Wait for admin approval.');
    }catch(err){ alert('error submitting'); }
  }
  return (<div style={{maxWidth:700, margin:'40px auto'}}><h2>Subscribe</h2>
    <form onSubmit={submit}>
      <label>Plan: <select value={plan} onChange={e=>setPlan(e.target.value)}><option value='weekly'>Weekly - ₦20,000</option><option value='monthly'>Monthly - ₦70,000</option><option value='yearly'>Yearly - ₦850,000</option></select></label>
      <p>For bank transfer, send to:<br/>Account Name: Anthony Ebube Ezenwanne<br/>Account Number: 7043771952<br/>Bank: OPAY or UBA</p>
      <label>Upload proof (optional): <input type='file' onChange={e=>setFile(e.target.files[0])} /></label><br/>
      <button>Submit Payment Proof</button>
    </form>
  </div>)
}
