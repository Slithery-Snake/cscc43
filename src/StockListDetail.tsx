import { useState, useEffect } from 'react'
import GenericTable from './Utils.tsx'
import StockSelector from './StockSelector.tsx';

export default function StockListdDetail({ setState, id, owner, user, getSl, statVar }) {







    async function deleteSlHandle(e) {
        e.preventDefault();
        var send = {
            id: id,
            username: user
        }
        var ret = await fetch("http://127.0.0.1:8000/deleteStockList/" + user, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(send)
        });
        var del = await ret.json()
        if (Boolean(del)) {
            console.log("deleted but why is this happening")
            setState("F")
            getSl()
        }
        statVar(false, -1, "", "")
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


    function handleStockClick(e) {

        statVar(true, id, user, e[0])

    }
    async function deleteReview(t) {
        var author = t[0]
        if (author == user || owner == user) {
            const isConfirmed = window.confirm('Delete this review?????');
            if (isConfirmed) {
                var send = {
                    owner:owner,
                    sid: id,
                    author:author,
                    text:""
                }
                var ret = await fetch("http://127.0.0.1:8000/deleteAReview/" + user, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(send)
                });

                getReviews()
            }


        }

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
        getReviews()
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
                        <form onSubmit={deleteSlHandle}>
                            <label htmlFor="delete">  </label>
                            <input type="submit" name="delete" value="delete this stocklist" />
                        </form>
                        <StockSelector setState={setState} isfolio={false} id={id} owner={user} refreshStored={getStocks} getCost={null} />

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