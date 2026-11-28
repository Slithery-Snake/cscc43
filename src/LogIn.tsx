import { useState } from 'react'
import * as mock from"./mockdata/MockFolioStockList.tsx"
import GenericTable from './Utils.tsx'
export default function LogIn({  setState,setUser})
{   
    var [msg, setMsg] = useState("");
    async function login(e) {
        e.preventDefault();
        const formData = new FormData(e.target);

        const user = formData.get("username")
        const pass = formData.get("password")
        
        
        //console.log(JSON.stringify(send));
        const button = e.submitter.name;
        var endpoint = "/validateUser";
        if (button == "register") 
        {
            endpoint = "/createUser";
        }
         var send = { 
            username : user ,
            password : pass

         }
        var ret = await fetch("http://127.0.0.1:8000" + endpoint, {
            method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
            body: JSON.stringify(send)
        });

        const suc = await ret.json();
        
        if(suc) {
            setState("P");
            setUser(user);

        } else {
            console.log("login fail")
            setMsg("invalid login/registration")
            
        }
        
    }

    return (<>
    <div className="login">
          <h4> {msg}  </h4>
        </div>
        
    <div className="login">
     


    <form onSubmit={login}>
        <label htmlFor="username"> Username </label>
        <input type = "text" id="username" name="username" required></input>
        
        <label htmlFor="password"> Password 
        <input type = "password" id="password" name="password" required></input>
        </label>

        <input type="submit" name="submit" value="submit"/>
        <input type="submit" name="register" value="register"/>
    </form>
        
        </div>
    
    
    </>);
}
