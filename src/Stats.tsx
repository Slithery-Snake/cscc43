import { useState, useEffect } from 'react'
import GenericTable from './Utils.tsx'


export default function Stats({ isPort, id, symbol, owner }) {

    var covCol = ["Stock1", "Stock2", "Covariance"]
    var covRow = []

    const [covariance, setCovariance] = useState([]);

    async function getCov(e) {
        e.preventDefault()
        if (id > 0) {
            setCovariance([])
            covRow = []
            const formData = new FormData(e.target);
            var startDate = formData.get("start")
            var endDate = formData.get("end")
            var send = {
                isPort: isPort,
                id: id,
                symbol: symbol,
                startDate: startDate,
                endDate: endDate
            }
            console.log(send)
            const response = await fetch("/api/matrix/" + owner, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(send)
            }


            );
            //const { job_id } = await response.json();
            var result = await response.json();
            result.map(
                (pair) => {
                    covRow.push([pair.symbol1, pair.symbol2, pair.cov])
                })
                setCovariance(covRow) 
            /*
            let result;
            while (true) {
    await new Promise(resolve => setTimeout(resolve, 3000));
                console.log("still waiting for mat");
                const statusResponse = await fetch(
                    "/api/chocolate/" + job_id
                );

                if (!statusResponse.ok) {
                    throw new Error("RUH ROH");
                }

                const data = await statusResponse.json();

                if (data.status === "completed") {
                    result = data.result;
                    result.map(
                (pair) => {
                    covRow.push([pair.symbol1, pair.symbol2, pair.cov])
                })
                setCovariance(covRow) 
                    break;
                }

                if (data.status === "failed") {
                    throw new Error(data.error);
                }

                if (data.status === "not_found") {
                    throw new Error("Calculation job not found");
                }
            }*/
            

        }
    }

    return (

        <>

            <form onSubmit={getCov} className='genericform'>
                <input type="date" id="start" name="start" required></input>
                <input type="date" id="end" name="end" required></input>

                <input type="submit" name="submit" value="submit" />
            </form>
            <div>
                <h3> Select a portfolio/stocklist and click on a stock to see its covariance with other stocks !1!11!</h3>
                <h3>  Table of covariances !!! </h3>
                <h3> selected stock {symbol}</h3>

                <GenericTable columns={covCol} data={covariance} clickEvent={(t) => { }} />
            </div>

        </>

    )

}

