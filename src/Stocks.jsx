import { useState } from 'react'
import GenericTable from './Utils.tsx'

var stockColPlaceholder = ["I ", "LOVE", "PENGUINS"];
var stockPlaceHolder = [["one", "two", "three"], ["supper", "for", "puffy"]];

var historyColPlace = ["MESA", "NAME", "JARJAR"];
var historyPlace = [["one", "two", "three"], ["supper", "for", "puffy"]];

export default function Stocks() {
    var [content, setContent] = useState("S");
    return (
        <>
            <header>
                <Title></Title>
            </header>

            <section>
                {content == "S" && <AvailableStocks setState={setContent} />}
                {content == "SH" && <StockHistory setState={setContent} />}

            </section>
        </>

    );
}

function AvailableStocks({ setState }) {
    var [stock, setStock] = useState("");
    return (
        <>
            <div>
                <h3>
                    Your selected stock is {stock}
                </h3>

            </div>
            <div className="seeStockButton">
                <button onClick={() => { setState("SH"); }}> SeeHistory </button>

            </div>
            <div>
                <GenericTable columns={stockColPlaceholder} data={stockPlaceHolder} clickEvent={(t) => setStock(t[0])} />
            </div>

        </>
    );


}

function StockHistory({ setState }) {
    var [stock, setStock] = useState("");

    return (
        <>



            <div className="stockListBack">
                <button onClick={() => { setState("S"); }}> Back To Portfolio </button>

            </div>
            <div>
                <h3>
                    Your selected time is {stock}   <button> remove </button>
                </h3>


            </div>


            <GenericTable columns={historyColPlace} data={historyPlace} clickEvent={(t) => setStock(t[0])} />

            <form className="stockInfoAddEntry"   >
                <input type="text" placeholder="stock info 1" >
                </input>
                <input type="text" placeholder="stock info 2" >
                </input>

                <input type="text" placeholder="stock info 3" >
                </input>


                <input type="submit" name="submit" value="submit">
                </input>


            </form>


        </>


    );
}

function Title() {
    var [content, setContent] = useState("S");

    return (
        <div>
            <h1 className="TheTitle">
                Stocks!!
            </h1>




        </div>


    );
}