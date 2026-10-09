
import { useState } from 'react'
import * as mock from"./mockdata/MockFolioStockList.tsx"
import GenericTable from './Utils.tsx'
var whatStockFolio:StockFolioData = {id:0,user:"hello"};
whatStockFolio.id=0;
var currUser:string = "Gupper"; /* replace with cookies in future :( */

var genericColTest = ["hello", "chocolate", "gupper" ];
var     genericDataTest = [["one", "two", "three"], ["supper", "for", "puffy"] ];
type StockFolioData = {
    id:number;
    user:string;

}
export default function Portfolio() {
    
 var [content, setContent] = useState("P");

  return (
    <>

      <header>
        <Title></Title>
      </header>

    <section>



         {content == "P" && <PortfolioList setState={setContent}/>}
         {content == "PSL" && <ShowStocksInFolio props={whatStockFolio} setState={setContent} />}
        
   {/* <PortfolioList></PortfolioList>
   
   
   */
   }
  
    </section>
    <h1> asdfasdf</h1>
    <GenericTable columns={genericColTest} data={genericDataTest} clickEvent={(t)=> console.log(t)} />            
    

    </>
  );

}


function getCash () {

    return 90
}


function Title() {

return(
        <div>
        <h1 className="TheTitle">
        Your Portfolio!!!
        </h1>
         <form className ="TheTitle" className="stockInfoAddEntry"   >
            <input type = "text" placeholder="portfolio name" >
            </input>
    
            
            
            <input type ="submit" name="create" value="create">
            </input>
           
            
            </form>  
        <h2 className="TheTitle">
            Your cash {getCash()}

                  
            </h2>

            <form className ="TheTitle">
            <input type = "number" >
        
            </input>
            <input type ="submit" name="deposit" value="deposit">
            </input>
            <input type = "submit" name="withdraw" value="withdraw">

            </input>
            
            </form>  
           </div> 

              
);
}


function PickPortfolio(id:number, user:string)

{
 
    whatStockFolio.id = id;
    whatStockFolio.user = user;
    console.log(id);
    console.log(user);
}



function PortfolioList({setState} ) {

  return(
        <div className="portfolio">
        <div className={["scrollable"].join(' ') }>
        <table className = "scrollTable">
            <thead>
            <tr>
            <th>Portfolio Name </th>
            </tr>
            </thead>

        <tbody>
            {

                mock.Portfolios.map(
                    
                    (entry,i) =>
                        
                        {
                        const key = entry["id"];
                        return(
                        <tr key={key}>

                        <td>  <button className="navButton" onClick ={()=> {PickPortfolio(key, currUser); setState("PSL"); } }> {String(key)} </button> </td>

                        </tr>);

                    }


                )

            }
            </tbody>
        </table>

            </div>
            </div>
    )


}





function ShowStocksInFolio({  props ,  setState} ) {

    return(
        <>

        <div className = "stockListBack"> 
            <button onClick = {()=> {setState("P");   }}> Back To Portfolio </button>

            </div>


        <div className="portfolio">
        <div className={["scrollable"].join(' ') }>
        <table className = "scrollTable">
            <thead>
            <tr>
            <th>Stock Symbol </th>
            <th>Shares </th>
            </tr>
            </thead>

        <tbody>
            {

                mock.StockToStorage.map(
                    (entry,i) => {
                        
                       console.log(props.user);
                       console.log(props.id);
                      
                        return entry["user"] === props.user && entry["id"] == String(props.id) &&
                       
                         ( 
                       
                       <tr key={entry["id"]}>

                        <td>  <button className="navButton"> {String(entry["symbol"])} </button> </td>

                        <td>  <button className="navButton"> {String(entry["shares"])} </button> </td>
                         
                        </tr> );
                        
                        
                    
                    
                    }


                )

            }
            </tbody>
        </table>

            </div>
            </div>


            </>
    )

}

function Table({arr}) 
{
    const columns = Object.keys(arr[0]);
return(
    
    <table>
        <thead>
    <tr>
        {
            columns.map(
                (name,i) => (
                <th key={String(name)}> {String(name)} </th>

            )

            )
        }

        </tr>
        </thead>

        <tbody>

            {
                arr.map(
                    (entry,i) => (
                        <tr key={i}>
                       
                        {
                            columns.map(
                     (name,i) => (
                       
                        <th key={String(name)}> {String(entry[name])} </th>
                        ))
                            

                        }    
                        
                        </tr>

                    )


                )

            }


            </tbody>
        </table>





);


}
