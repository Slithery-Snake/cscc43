
import './App.css'
import Portfolio from './Portfolio.js'
import Stocks from './Stocks.tsx'
import LogIn from './LogIn.tsx'
import FriendsAndStockLists  from './FriendsAndStockLists.tsx'
import { useState } from 'react'
import Stats from './Stats.tsx'
/*
cd C:\Users\PensivePenguins\Documents\GitHub\PyTorch-Gupper-Identification\torchy\gupper\page\cnn-gooper

*/

//rsync -avz -e "C:\Users\PensivePenguins\Downloads\gupper-key.pem" /. ubuntu@ec2-18-222-189-229.us-east-2.compute.amazonaws.com
//scp -i "C:\Users\PensivePenguins\Downloads\gupper-key.pem"  ec2-user@ec2-18-222-189-229.us-east-2.compute.amazonaws.com:/home/ubuntu/front "/."
//BELOW IS WORKING

//ssh to copy
//ssh -i "C:\Users\PensivePenguins\Downloads\gupper-key.pem" ubuntu@ec2-3-19-61-226.us-east-2.compute.amazonaws.com
///front end copy
//scp -i "C:\Users\PensivePenguins\Downloads\gupper-key.pem" -r "C:\Users\PensivePenguins\Documents\GitHub\PyTorch-Gupper-Identification\torchy\gupper\page\cnn-gooper\dist" ubuntu@ec2-3-19-61-226.us-east-2.compute.amazonaws.com:/home/ubuntu/front
//back end copy
//scp -i "C:\Users\PensivePenguins\Downloads\gupper-key.pem"  "C:\Users\PensivePenguins\Documents\GitHub\PyTorch-Gupper-Identification\torchy\gupper\torchytest.py" ubuntu@ec2-3-19-61-226.us-east-2.compute.amazonaws.com:/home/ubuntu/back

//tmux attach -t uvigup
/*

front end refresh 
sudo rm -rf /var/www/html/*
sudo cp -r dist/* /var/www/html/

sudo chmod -R 755 /var/www/html/assets



remember to build, scp, corect scp destination, move to correct folder, and hard reload

backend activate
#source venv/bin/activate
 # uvicorn main:api --reload --host 127.0.0.1 --port 8000

*/





/*
const otherEntryTest: OtherProps = {

  isin: true,
  pic: "/src/assets/gallery/in/protein.jpg",
  picName: "penguin"

}*/
// array of entries
/*

ssh -i "C:\Users\PensivePenguins\Downloads\guppsite.key" ssh-key-2026-10-04@34.28.157.8
ssh -i "C:\Users\PensivePenguins\Downloads\guppsite.key" -L 5433:localhost:5432 ssh-key-2026-10-04@34.28.157.8

sudo nano /etc/nginx/sites-available/default
sudo nginx -T
sudo systemctl reload nginx
*/

 /*
 scp -i ""C:\Users\PensivePenguins\Downloads\guppsite.key"" -r "C:\Users\PensivePenguins\Documents\GitHub\cscc43\dist" ssh-key-2026-10-04@34.28.157.8:/home/ssh-key-2026-10-04/guppsite/front
scp -i "C:\Users\PensivePenguins\Downloads\guppsite.key" -r "C:\Users\PensivePenguins\Documents\GitHub\cscc43MYSQL" ssh-key-2026-10-04@34.28.157.8:/home/ssh-key-2026-10-04/guppsite/back
sudo chmod -R 755 dist
*/

let username = ""

export default function App() {
  var [content, setContent] = useState("L");
  var [user, setUser] = useState("");
  var [reRender, render] = useState(0);

  var [isfolio, setfolio] = useState(false);
  var [id, setID] = useState(-1);
  var [owner, setOwner] = useState("");
  var [symbol, setSymbol] = useState("");
  function setStatVar(f,i,o,s) {
    setfolio(f)
    setID(i)
    setOwner(o)
    setSymbol(s)
    //setContent("ST")
    console.log("stats set ", f,i,o,s)
  } 
  return (
    <>
{ content != "L" &&
      <nav className='nav'>
        <ul>
          <li><button className="navButton" onClick={() => setContent("P")}> Portfolio</button></li>
         {<li><button className="navButton" onClick={() => setContent("O")}> Stocks</button></li> 
         }
          <li><button className="navButton" onClick={() => setContent("SL")}> FriendsAndStockLists</button></li>
          <li><button className="navButton" onClick={() => setContent("ST")}> Stats</button></li>
        </ul>

      </nav>
}
      <main>
        {content == "L" && <LogIn setState = {setContent} setUser={setUser}/> } 
        {content == "P" && <Portfolio user={user} statVar={setStatVar}/>}
        {content == "O" && <Stocks></Stocks>}
        {content == "SL" && <FriendsAndStockLists  setState = {setContent} user= {user} render = {render} statVar={setStatVar}/> }
        {content == "ST" && <Stats  isPort = {isfolio} id={id} owner={owner} symbol={symbol}/> }
      </main>
    </>
  );
}
