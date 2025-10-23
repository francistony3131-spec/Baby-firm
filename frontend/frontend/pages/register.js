import {useState} from 'react';
import axios from 'axios';
import Router from 'next/router';
export default function Register(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [name,setName]=useState('');
  async function submit(e){ e.preventDefault(); try{ await axios.post(process.env.NEXT_PUBLIC_API+'/api/auth/register',{email,password,name}); alert('registered, please login'); Router.push('/login'); }catch(err){alert('error')}}
  return (<div style={{maxWidth:600, margin:'40px auto'}}><h2>Register</h2><form onSubmit={submit}><input placeholder='Name' value={name} onChange={e=>setName(e.target.value)} /><br/><input placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} /><br/><input placeholder='Password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /><br/><button>Register</button></form></div>)
}
