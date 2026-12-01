
import { useState, useEffect } from 'react'
import * as mock from "./mockdata/MockFolioStockList.tsx"
import StockSelector from './StockSelector.tsx';
import GenericTable from './Utils.tsx'
var whatStockFolio: StockFolioData = { id: 0, user: "hello" };
whatStockFolio.id = 0;
var currUser: string = "Gupper"; /* replace with cookies in future :( */

var genericColTest = ["hello", "chocolate", "gupper"];
var genericDataTest = [["one", "two", "three"], ["supper", "for", "puffy"]];
type StockFolioData = {
    id: number;
    user: string;

}
export default function Portfolio({ user ,statVar}) {
    const portCol = ["ID"]
    var portRow = []
    var [portfolios, setPortfolios] = useState([]);


    async function updateCash(id) {
        var response = await fetch("http://localhost:8000/getMyFolioCash/" + user + "/" + String(id));
        var data = await response.json();
        setCash(Number(data))
    }
    async function getFolio() {
        portRow = []
        var response = await fetch("http://localhost:8000/getMyFolio/" + user);
        var data = await response.json();
        data.map(
            (d) => {
                portRow.push([d.id])
            }
        )
        setPortfolios(portRow)


    }
    var stockCol = ["Symbol", "Shares"]
    var stockRow = []
    var [stocks, setStocks] = useState([])
    var historyCol = ["Symbol", "Time", "Shares", "Cost"]
    var historyRow = []
    var [history, setHistory] = useState([]);
    async function getStocks(d) {
        stockRow = []
        var response = await fetch("http://localhost:8000/getStoredInFolio/" + user + "/" + String(Number(d)));
        var data = await response.json();
        data.map(
            (pair) => {
                stockRow.push([pair.symbol, pair.share])
            }
        )
        setStocks(stockRow)
        console.log("got stocks for folio")
        console.log(stockRow)
        response = await fetch("http://localhost:8000/getTransactionHistory/" + user + "/" + String(Number(d)));
        var data2 = await response.json();
        data2.map(
            (pair) => {
                if(!pair.ispurchase) {
                    pair.cost *= -1
                }
                historyRow.push([pair.symbol, pair.time,pair.shares,pair.cost])
            }
        )

        setHistory(historyRow)
        
    }
    var [renderP, setRender] = useState("F");
    var [id, setID] = useState(-1);
    var [cash, setCash] = useState(-1);
    async function selectFolio(e) {
        console.log("selected folios")
        setID(e[0])

        updateCash(e[0])

        await getStocks(e[0])
        if (renderP == "T") {
            setRender("F")
        } else {
            setRender("T")
        }
    }
    async function createPort(e) {

        e.preventDefault();
        var send = {
            id: id,
            username: user
        }
        var ret = await fetch("http://127.0.0.1:8000/createPortfolio/" + user, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(send)
        });
        getFolio()
    }
    async function deletePort(e) {

        e.preventDefault();
        var send = {
            id: id,
            username: user
        }
        var ret = await fetch("http://127.0.0.1:8000/deletePortfolio/" + user, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(send)
        });
        var del = await ret.json()
        if (Boolean(del)) {

            getFolio()
            setRender("F")
        }
        statVar(false, -1,"","")
    }
    function getCost() {

        const form = document.getElementById('costform') as HTMLFormElement
        const formData = new FormData(form)
        const num = formData.get("cost per stock")
        return num;
    }
    function handleStockClick(e) {
        
        statVar(true, id,user, e[0])

    }
    useEffect(() => {
        getFolio()

    }, []);
    return (
        <>

            <header>
                <Title></Title>
            </header>

            <section>
                <div className='slminitables'>

                    <div className='tablewrapper'>
                        <h3> Your Portfolios :) </h3>
                        <GenericTable columns={portCol} data={portfolios} clickEvent={(t) => { selectFolio(t) }} />
                            <form onSubmit={createPort}>
                                <label htmlFor="create">  </label>
                                <input type="submit" name="create" value="create a portfolio" />
                            </form>
                    </div>
                    {renderP == "T" &&

                        <div className='tablewrapper'>
                            <h3> what stocks  :) </h3>
                            <GenericTable columns={stockCol} data={stocks} clickEvent={(t) => { handleStockClick(t) }} />
                        </div>

                    }
                     {renderP == "T" &&

                        <div className='tablewrapper'>
                            <h3> your transaction history  :) </h3>
                            <GenericTable columns={historyCol} data={history} clickEvent={(t) => {}} />
                        </div>

                    }
                    {renderP == "T" &&
                        <div className='tablewrapper'>
                            <form onSubmit={deletePort}>
                                <label htmlFor="delete">  </label>
                                <input type="submit" name="delete" value="delete this portfolio" />
                            </form>

                            <form className='tablewrapper' id="costform" name="costform">
                                <label htmlFor="cost per stock"> cost per stock </label>
                                <input type="number" id="cost per stock" name="cost per stock" min="0" required />
                            </form>
                            <StockSelector setState={null} isfolio={true} id={id} owner={user} refreshStored={() => { getStocks(id) }} getCost={getCost} />
                        </div>
                    }


                </div>
            </section>



        </>
    );
    async function money(e) {
        e.preventDefault();
        const formData = new FormData(e.target);

        const cash = formData.get("cashto")


        const button = e.submitter.name;
        var isAdd = false;
        if (button == "deposit") {
            isAdd = true
        }
        var send = {
            pid: id,
            cash: cash,
            isAdd: isAdd

        }
        var ret = await fetch("http://127.0.0.1:8000/changeCashFolio/" + user, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(send)
        });
        updateCash(id)

    }

    function Title() {

        return (
            <div>
                <h1 className="TheTitle">
                    Your Portfolio!!!
                </h1>

                {renderP == "T" && <h2 className="TheTitle">
                    Selected portfolio ID {id}


                </h2>}
                {renderP == "T" &&
                    <h2 className="TheTitle">
                        Your cash {cash}


                    </h2>}

                {renderP == "T" && <form className="TheTitle" onSubmit={money}>
                    <input type="number" name="cashto" min="0" step="any" >

                    </input>
                    <input type="submit" name="deposit" value="deposit">
                    </input>
                    <input type="submit" name="withdraw" value="withdraw">

                    </input>

                </form>}
            </div>


        );
    }
}





function PickPortfolio(id: number, user: string) {

    whatStockFolio.id = id;
    whatStockFolio.user = user;
    console.log(id);
    console.log(user);
}



