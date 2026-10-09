import { useState } from 'react'
import GenericTable from './Utils.tsx'

var stockColPlaceholder = ["hello", "chocolate", "gupper" ];
var     stockPlaceHolder = [["one", "two", "three"], ["supper", "for", "puffy"] ];

var historyColPlace = ["MESA", "NAME", "JARJAR" ];
var     historyPlace = [["one", "two", "three"], ["supper", "for", "puffy"] ];

export default function Stocks () {
     var [content, setContent] = useState("P");
    return(
        <>
          <Title></Title>
    
        </> 

    );    
}

function Title() {

return(
        <div>
        <h1 className="TheTitle">
        Stocks!!
        </h1>


        <GenericTable columns={stockColPlaceholder} data={stockPlaceHolder} clickEvent={(t)=> console.log(t)} /> 
        <GenericTable columns={stockColPlaceholder} data={stockPlaceHolder} clickEvent={(t)=> console.log(t)} /> 

           </div> 

              
);
}