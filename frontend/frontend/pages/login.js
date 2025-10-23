import {useState} from 'react';
import axios from 'axios';
import Router from 'next/router';
export default function Login(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  async function submit(e){ e.preventDefault(); try{ const r = await axios.post(process.env.NEXT_PUBLIC_API+'/api/auth/login',{email,password}); localStorage.setItem('bf_token', r.data.token); alert('logged in'); Router.push('/subscribe'); }catch(err){alert('error')}}
  return (<div style={{maxWidth:600, margin:'40px auto'}}><h2>Login</h2><form onSubmit={submit}><input placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} /><br/><input placeholder='Password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /><br/><button>Login</button></form></div>)
}
