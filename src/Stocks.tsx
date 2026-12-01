import { useState, useEffect } from 'react'
import GenericTable from './Utils.tsx'


export default function Stocks() {




    const [renderHist, setRenderHist] = useState("F");
    var [selected, setSelected] = useState("")
    var stockCol = ["Symbol"]
    var stockRow = []
    var [stocks, setStocks] = useState([]);
    var [variance, setVariance] = useState("");
    var [beta, setBeta] = useState("");
    async function getStock() {
        setSelected("")
        stockRow = []
        const response = await fetch("http://localhost:8000/individualStock");
        const data = await response.json();
        data.map(
            (pair) => {
                stockRow.push([pair.stock])
            }
        )
        setStocks(stockRow)
    }
    var historyCol = ["time", "open", "high", "low", "close", "volume"]
    var historyRow = []

    const [history, setHistory] = useState([]);
    async function clickedStock(e) {
        setSelected(e[0])
        getHist(e[0])

    }
    async function getHist(s) {
        setHistory([])
        historyRow = []
        const response = await fetch("http://localhost:8000/getStockHistory/" + s);
        const data = await response.json();
        data.map(
            (pair) => {
                historyRow.push([pair.time, pair.open, pair.high, pair.low, pair.close, pair.volume])
            }
        )
        setHistory(historyRow)
        setRenderHist("T")
    }

    useEffect(() => {
        getStock()

    }, []);

    async function addHistory(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        var time = formData.get("time")
        var open = formData.get("open")
        var high = formData.get("high")
        var low = formData.get("low")
        var close = formData.get("close")
        var volume = formData.get("volume")
        var send = {
            symbol: selected,
            time: time,
            open: open,
            high: high,
            low: low,
            close: close,
            volume: volume
        }
        console.log(send)
        var ret = await fetch("http://127.0.0.1:8000/addNewStockHistory", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(send)
        });

        const suc = await ret.json();
        getHist(selected)

    }
    async function getvarbeta(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        var startDate = formData.get("start")
        var endDate = formData.get("end")

        var send = {
            symbol: selected,
            startDate: startDate,
            endDate: endDate
        }
        console.log(send)
        var ret = await fetch("http://127.0.0.1:8000/variationAndBeta", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(send)
        });

        const suc = await ret.json();
        setBeta(suc.beta)
        setVariance(suc.variance)
    }
    const [img, setIMG] = useState(null);
    async function sendPrediction(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        var range = formData.get("days")
        var send = {
            symbol: selected,
            range: range
        }
        console.log(send)
        var ret = await fetch("http://127.0.0.1:8000/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(send)
        });
        const suc = await ret.blob()
        const link = URL.createObjectURL(suc)
        setIMG(link)
    }

    return (
        <>
            <header>
                <div>
                    <h1 className="TheTitle">
                        Stock history, click to see!!
                    </h1>
                </div>
            </header>
            <section>

                <div>
                    <form onSubmit={clickedStock}>


                        <h3> Your selected stock is {selected} </h3>


                    </form>
                    <GenericTable columns={stockCol} data={stocks} clickEvent={(t) => { clickedStock(t) }} />
                </div>
                {
                    renderHist != "F" &&
                    <div>

                        <GenericTable columns={historyCol} data={history} clickEvent={(t) => { clickedStock(t) }} />


                        <h3>Add history here  </h3>

                        <form onSubmit={addHistory} className='genericform'>
                            <input type="date" id="time" name="time" required></input>
                            <input type="number" id="open" name="open" step=".01" min="0" placeholder="open price" required></input>
                            <input type="number" id="high" name="high" step=".01" min="0" placeholder="highest price" required></input>
                            <input type="number" id="low" name="low" step=".01" min="0" placeholder="lowest price" required></input>
                            <input type="number" id="close" name="close" step=".01" min="0" placeholder="close price" required></input>
                            <input type="number" id="volume" name="volume" min="0" placeholder="volume traded in a day" required></input>

                            <input type="submit" name="submit" value="submit" />
                        </form>

                    </div>


                }
                {
                    renderHist != "F" &&
                    <div>




                        <h3>Variance is: {variance}   Beta is {beta}  </h3>

                        <form onSubmit={getvarbeta} className='genericform'>
                            <input type="date" id="start" name="start" required></input>
                            <input type="date" id="end" name="end" required></input>

                            <input type="submit" name="submit" value="submit" />
                        </form>

                    </div>


                }
                {renderHist != "F" &&
                    <div>
                        <h3>Graph the stock, choose how many days to predict </h3>

                        <form onSubmit={sendPrediction} className='genericform'>

                            <input type="number" id="days" name="days" min="0" required></input>

                            <input type="submit" name="predict" value="predict" />
                        </form>

                        {img && (
                            <img className="genericform" src={img} alt="Stock graph failed to render" />
                        )}



                    </div>}


            </section>
        </>

    );
}

