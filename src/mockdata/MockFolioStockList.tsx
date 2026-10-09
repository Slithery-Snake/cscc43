
type Portfolio = {
    id: number;
    cash: number;
    
    username: string;


};

export var Portfolios :Portfolio[] =  [

   { id:1,
    cash:100,
    user:"Gupper"}
    ,
    {
    id:2,
    cash:10000,
    user:"Gupper"
    },
    {
    id:3,
    cash:10000,
    user:"Gupper"
    },
    {
    id:4,
    cash:10000,
    user:"Gupper"
    },
    {
    id:5,
    cash:10000,
    user:"Gupper"
    },
    {
    id:6,
    cash:10000,
    user:"Gupper"
    },

];

type Stock =
{
    symbol:string;

};

export var StockHistorical : Stock[] =[ 
    {
        symbol:"GUP"

    }, {

        symbol:"HELP"
    }
  


];
export var StockManual : Stock[] =[ 
    


];

type StoredIn = {
    id: number;
    user:string;
    symbol:string;
    shares:number;

};

export var StockToStorage: StoredIn[] = [

{
    id:1,
    user:"Gupper",
    symbol:"GUP",
    shares:14

}

];
type StockHistory = {
    symbol:string;
    time:string;
    open:number;
    high:number;
    low:number;
    close:number;
    volume:number;

};


export var StockHistories : StockHistory[] = [
    {
        symbol:"GUP",
        time:"2026-10-01T14:32:27",
        open: 0.99,
        high: 9999.97,
        low : .20,
        close: 9999.98,
        volume: 10

    },
     {
        symbol:"GUP",
        time:"2026-09-30",
        open: 0.40,
        high: 19.99,
        low : .39,
        close: .52,
        volume: 2

    }



];