import { useState, useEffect } from 'react'
import GenericTable from './Utils.tsx'
import StockListdDetail from './StockListDetail.tsx';


export default function FriendsAndStockLists({ setState, user, render, statVar }) {
    // generic tables for requests, friends, my stocklists, reviews of stocklists,
    var emptyRow = [];
    var friendCol = ["Friend Name"];
    var requestCol = ["Sender Name"];
    var slCol = ["ID", "Owner"];
    var slColMine = ["ID", "Owner", "is public"];
    var friendCol = ["Friend Name"];



    //friends page
    var friendsRow = [];
    const [friends, setFriends] = useState([]);

    async function getFriends() {
        friendsRow = []
        const response = await fetch("http://localhost:8000/getFriends/" + user);
        const data = await response.json();


        data.map(
            (pair) => {
                if (pair.sender === user) {
                    friendsRow.push([pair.recipient])
                }
                else {
                    friendsRow.push([pair.sender])
                }

            }
        )
        setFriends(friendsRow)
    }
    //delete friend
    async function deleteFriend(t) {
        const isConfirmed = window.confirm('Remove user as friend?');
        if (isConfirmed) {
            var send = {
                username: t[0]

            }
            console.log("user name", t[0])
            var ret = await fetch("http://127.0.0.1:8000/removeFriend/" + user, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(send)
            });

            const suc = await ret.json();
            getFriends()
        }
    }

    //get requests
    var requestsRow = []
    var [requests, setRequests] = useState([]);
    async function getRequests() {
        requestsRow = []
        const response = await fetch("http://localhost:8000/getIncomingRequests/" + user);
        const data = await response.json();


        data.map(
            (pair) => {
                requestsRow.push([pair.sender])
            }
        )
        setRequests(requestsRow)
    }
    async function handleRequest(t) {
        const isConfirmed = window.confirm('Accept friend request?');
        if (!isConfirmed) {
            var endpoint = "denyFriendRequest/" + user


        } else {
            var endpoint = "acceptFriendRequest/" + user
        }
        var send = {
            username: t[0]

        }
        console.log("user name", t[0])
        var ret = await fetch("http://127.0.0.1:8000/" + endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(send)
        });

        const suc = await ret.json();
        getRequests()
        getFriends()
    }

    //sl
    var slRow = []

    const [sl, setSl] = useState([]);
    const [slPub, setPubSl] = useState([]);
    const [slShared, setSharedSL] = useState([]);
    async function getSl() {
        var response = await fetch("http://localhost:8000/getSharedStockLists/" + user);
        var data = await response.json();
        data.map(
            (d) => {
                slRow.push([d.id, d.username])
            }
        )
        setSharedSL(slRow)

        slRow = []
        response = await fetch("http://localhost:8000/getPublicStockLists/" + user);
        data = await response.json();
        data.map(
            (d) => {
                slRow.push([d.id, d.username])
            }
        )
        setPubSl(slRow)

        slRow = []
        response = await fetch("http://localhost:8000/getMyStockList/" + user);
        data = await response.json();
        data.map(
            (d) => {
                slRow.push([d.id, d.username,String(d.ispub)])
            }
        )
        //this one
        setSl(slRow)
    }

    useEffect(() => {
        console.log("use")
        getFriends()

        getRequests()
        getSl()
    }, []);


    var [sendFriendStr, setFriendStr] = useState("")
    async function friendRequest(e) {
        e.preventDefault();
        const formData = new FormData(e.target);

        const recipient = formData.get("username")
        var send = {
            username: recipient

        }
        var ret = await fetch("http://127.0.0.1:8000/sendFriendRequest/" + user, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(send)
        });

        const suc = await ret.json();

        if (suc) {
            setFriendStr("request has been sent")
        }
        else {
            setFriendStr("invalid user/5 minute cooldown!")
        }

    }
    async function createSl(e) {
        e.preventDefault();

        const button = e.submitter.name;
        var endpoint = "/createStocklist/";
        if (button == "private") {
            console.log("create private")
            endpoint = "/createStockListPriv/";
        }
        var ret = await fetch("http://127.0.0.1:8000" + endpoint + user, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },

        });

        const suc = await ret.json();

        getSl()

    }

    function switchSL(e) {
        setOwner(e[1])
        setId(e[0])
        if (renderSl == "T") {
            setRenderSl("F")
        } else {
            setRenderSl("T")
        }
        
    }
    function switchSLMine(e) {
        switchSL(e)
        if(e[2] == "true")
        {setPub(true)} else{
            setPub(false)
        }
    }
    var [pubby, setPub] = useState(false)
    var [renderSl, setRenderSl] = useState("")
    var [owner, setOwner] = useState(user)
    var [id, setId] = useState(-1)
    var [pubby, setPub] = useState(false)
    async function shareTo(t) {
        const isConfirmed = window.confirm('Share stocklist to friend?');
        if (isConfirmed) {
            var send = {
                id:id,
                username:user,
                recipient:t[0]

            }

            console.log(send)
            console.log("user name", t[0])
            var ret = await fetch("http://127.0.0.1:8000/shareStockList/" + user, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(send)
            });

            const suc = await ret.json();
        
        }
    }
    return (
        <>
            <div className='slminitables'>
                <div className='tablewrapper'>
                    <h3> Your friends :) </h3>
                    <GenericTable columns={friendCol} data={friends} clickEvent={(t) => { deleteFriend(t) }} />
                    <h3> send friends here </h3>
                    <div className="login">
                        <form onSubmit={friendRequest}>
                            <label htmlFor="username"> Username </label>
                            <input type="text" id="username" name="username" required></input>



                            <input type="submit" name="submit" value="submit" />

                        </form>

                    </div>
                    <h3> {sendFriendStr}  </h3>


                </div>
                <div className='tablewrapper'>
                    <h3> Your friend requests :) </h3>
                    <GenericTable columns={requestCol} data={requests} clickEvent={(t) => { handleRequest(t) }} />
                </div>
                <div className='tablewrapper'>
                    <h3> Your Stock Lists :) </h3>
                    <GenericTable columns={slColMine} data={sl} clickEvent={(t) => { switchSLMine(t) }} />
                    <h3> create public/private stocklists </h3>
                    <div className="login">
                        <form onSubmit={createSl}>


                            <input type="submit" name="public" value="public" />
                            <input type="submit" name="private" value="private" />
                        </form>

                    </div>

                </div>
                <div className='tablewrapper'>
                    <h3> Friends' Stock Lists :) </h3>
                    <GenericTable columns={slCol} data={slShared} clickEvent={(t) => { switchSL(t) }} />
                </div>
                <div className='tablewrapper'>
                    <h3> Public Stock Lists :) </h3>
                    <GenericTable columns={slCol} data={slPub} clickEvent={(t) => { switchSL(t) }} />
                </div>

            </div>
            <div>

                {
                    renderSl == "T" && <StockListdDetail setState={setRenderSl} id={id} owner={owner} user={user} getSl={getSl} statVar={statVar} />

                }
                {   (renderSl =="T" && owner == user && pubby==false) &&
                    <div>
                    <h3> select to share :) </h3>
                    <GenericTable columns={friendCol} data={friends} clickEvent={(t) => { shareTo(t) }} />
                    </div>
                }


            </div>

        </>
    );


}