
import './App.css'
import Portfolio from './Portfolio.tsx'
import Stocks from './Stocks.tsx'
import { useState } from 'react'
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




function Other() {




  return (
    <>
    <h2 className="TheTitle">
        These are some of my favorite photos of my plushies.
       <br></br> You may donwload these to test out the penguin identifier. <br></br> Note photos marked with "in" were used to train the neural network (the identifier).
       <br></br> Photos that are "not in" will give you a more honest result. <br></br>Note training data is still being expanded on, and the identifer can be very flawed :(
        
        </h2>
    </>
  );
}

export default function App() {
  var [content, setContent] = useState("P");
  return (
    <>

      <nav className='nav'>
        <ul>
          <li><button className="navButton" onClick={() => setContent("P")}> Portfolio</button></li>
          <li><button className="navButton" onClick={() => setContent("O")}> Stocks</button></li>
          <li><button className="navButton" > FriendsAndStockLists</button></li>
        </ul>

      </nav>
      <main>
        {content == "P" && <Portfolio></Portfolio>}
        {content == "O" && <Stocks></Stocks>}

      </main>
    </>
  );
}
