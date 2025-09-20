import { useRouter } from "next/router";
import { useState } from "react";
import api from "../lib/api";

export default function Register(){
  const [username,setU]=useState("");
  const [email,setE]=useState("");
  const [password,setP]=useState("");
  const [password_confirm,setP2]=useState("");   // <-- confirm
  const [first_name,setFN]=useState("");
  const [last_name,setLN]=useState("");
  const [role,setR]=useState("client");
  const [phone,setPhone]=useState("");
  const [msg,setMsg]=useState("");
  const [err,setErr]=useState("");
  const router=useRouter();

  async function submit(e:React.FormEvent){
    e.preventDefault(); setMsg(""); setErr("");
    if (password !== password_confirm) {
      setErr("Passwords don't match"); return;
    }
    try{
      await api.post("auth/register/", {
        username, email, password, password_confirm,
        first_name, last_name, role, phone
      });
      setMsg("Account created. You can login now.");
      setTimeout(()=>router.push("/login"), 700);
    }catch(e:any){
      const data = e?.response?.data;
      setErr(data ? (typeof data==="string"? data : JSON.stringify(data, null, 2))
                  : (e.message || "Registration failed"));
    }
  }

  return (
    <main className="container" style={{maxWidth:420}}>
      <h1 className="title">Register</h1>
      <form onSubmit={submit} className="grid gap">
        <input placeholder="Username" value={username} onChange={e=>setU(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e=>setE(e.target.value)} />
        <input placeholder="First name" value={first_name} onChange={e=>setFN(e.target.value)} />
        <input placeholder="Last name" value={last_name} onChange={e=>setLN(e.target.value)} />
        <input placeholder="Phone" value={phone} onChange={e=>setPhone(e.target.value)} />
        <select value={role} onChange={e=>setR(e.target.value)}>
          <option value="client">Client</option>
          <option value="pharmacy_staff">Pharmacy Staff</option>
          <option value="hospital_staff">Hospital Staff</option>
          <option value="clinic_staff">Clinic Staff</option>
          <option value="delivery">Delivery</option>
          <option value="admin">Admin</option>
        </select>
        <input placeholder="Password" type="password" value={password} onChange={e=>setP(e.target.value)} />
        <input placeholder="Confirm password" type="password" value={password_confirm} onChange={e=>setP2(e.target.value)} />
        {err && <pre className="note" style={{color:"crimson", whiteSpace:"pre-wrap"}}>{err}</pre>}
        {msg && <p className="note" style={{color:"green"}}>{msg}</p>}
        <button type="submit">Create account</button>
      </form>
    </main>
  );
}
