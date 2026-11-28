import { useState, useEffect } from 'react'
import GenericTable from './Utils.tsx'


export default function StockListdDetail({ setState, id, owner, user }) {







    function statHandle(e) {


    }
    //stock stored in
    var stockCol = ["Symbol", "Shares"]
    var stockRow = []
    const [stocks, setStocks] = useState([]);
    async function getStocks() {
        stockRow = []
        const response = await fetch("http://localhost:8000/getStoredInStocklist/" + owner + "/" + String(Number(id)));
        const data = await response.json();
        data.map(
            (pair) => {
                stockRow.push([pair.symbol, pair.share])
            }
        )
        setStocks(stockRow)
    }

    //reviews
    var ReviewCol = ["Author", "Text"]
    var reviewRow = []
    const [reviews, setReviews] = useState([]);
    async function getReviews() {
        stockRow = []
        const response = await fetch("http://localhost:8000/getReviewOn/" + owner + "/" + String(Number(id)));
        const data = await response.json();
        data.map(
            (pair) => {
                reviewRow.push([pair.author, pair.text])
            }
        )
        setReviews(reviewRow)
    }


    function handleStockClick(t) {

    }

    function deleteReview(t) {

    }

    async function leaveReview(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        var text = formData.get("reviewtext")
        var send = {
            owner: owner,
            sid: id,
            author: user,
            text: text

        }
        console.log(text)
        var ret = await fetch("http://127.0.0.1:8000/leaveAReview/" + user, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(send)
        });
        if (Boolean(ret) == true) {
            alert("review sent")
        } else {
            alert("you already reviewed!")
        }
    }


    useEffect(() => {
        getStocks()
        getReviews()
    }, []);

    return (
        <>

            <div className='slminitables'>


                <div className='tablewrapper'>
                    <h3> what stocks  :) </h3>
                    <GenericTable columns={stockCol} data={stocks} clickEvent={(t) => { handleStockClick(t) }} />
                </div>
                <div className='tablewrapper'>
                    <h3> stock reviews  :) </h3>
                    <GenericTable columns={ReviewCol} data={reviews} clickEvent={(t) => { deleteReview(t) }} />
                </div>



                {owner == user &&
                    <div>
                        <form onSubmit={statHandle}>
                            <label htmlFor="username">  </label>
                            <input type="submit" name="delete" value="delete this stocklist" />
                        </form>

                    
                    </div>
                }

                {owner != user &&
                    <form onSubmit={leaveReview}>


                        <label htmlFor="reviewtext"> ReviewText
                            <input type="text" id="reviewtext" name="reviewtext" required></input>
                        </label>

                        <input type="submit" name="send" value="send" />

                    </form>


                }

            </div>

        </>
    );

}