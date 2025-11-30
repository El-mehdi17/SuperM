import { useEffect, useState } from "react"



export default function Login(){
 let [color,setcolor]=useState("#0a0a0a")
  useEffect(() => {
    const timer = setTimeout(() => {
      setcolor(prev => prev === "#0a0a0a" ? "white" : "#0a0a0a");
    }, 1000);

    return () => clearTimeout(timer);
  }, [color]);


    return (<>
     <div className="loud" style={{transform:"translate(300px,0)",width:"fit-content"}}>
        <h2>Login</h2>
        <p>Entre votre email :example1@gmail.com; et votre mot de passe @#!"£$....</p>
        </div>
        <div className="hadlogin " style={{ borderColor:color }}
>
          
            <label htmlFor="email" id="emaili">Email:</label><br />
            <input type="email" name="email" id="email" required /><br />
            
            <label htmlFor="pass">Password:</label><br />
            <input type="password" name="pass" id="pass" minLength={6} required/><br /><br />
            <button className="button">Connect</button>
        </div>
        </>
    )
}