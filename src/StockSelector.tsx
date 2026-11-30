
import { useState, useEffect } from 'react'
import GenericTable from './Utils.tsx'

export default function StockSelector({ setState, isfolio, id, owner, refreshStored, getCost,statVar }) {

    var [selected, setSelected] = useState("")



    async function changeShare(e) {
        e.preventDefault();
        if (selected != "") 
        {

            
            const formData = new FormData(e.target);
            var shares = formData.get("quantity")
            if (!isfolio) {

                var send = {
                    id: id,
                    username: owner,
                    symbol: selected,
                    shares: shares
                }
                var ret = await fetch("http://127.0.0.1:8000/changeShareStockList/" + owner, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(send)
                });

                const suc = await ret.json();
            } else {
                var ispurchase = true;
                var sharesNum = Number(shares)
                if (sharesNum < 0) {
                    ispurchase = false
                    sharesNum *= -1;
                }
                var costPStock = getCost()
                const now = new Date();

                const time = now.getFullYear() + "-" +
                    String(now.getMonth() + 1).padStart(2, "0") + "-" +
                    String(now.getDate()).padStart(2, "0") + " " +
                    String(now.getHours()).padStart(2, "0") + ":" +
                    String(now.getMinutes()).padStart(2, "0") + ":" +
                    String(now.getSeconds()).padStart(2, "0");
                var send2 = {
                    id: id,
                    username: owner,
                    symbol: selected,
                    shares: shares,
                    costPStock: costPStock,
                    ispurchase: ispurchase,
                    time: time

                }
                console.log({ time, costPStock })
                var ret = await fetch("http://127.0.0.1:8000/changeShareFolio/" + owner, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(send2)
                });

            }
            refreshStored()
        } else {
            console.log("no selected stock :(")
        }


    }
    var stockCol = ["Symbol"]
    var stockRow = []
    const [stocks, setStocks] = useState([]);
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
    function clickedStock(e) {
        setSelected(e[0])
    }


    useEffect(() => {
        getStock()

    }, []);





    return (
        <div>
            <form onSubmit={changeShare}>


                <h3> Your selected stock is {selected} </h3>
                <input type="number" id="quantity" name="quantity" />
                <input type="submit" name="send" value="send" />

            </form>
            <GenericTable columns={stockCol} data={stocks} clickEvent={(t) => { clickedStock(t) }} />
        </div>

    );

}