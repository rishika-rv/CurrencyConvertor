import {useEffect, useState} from 'react';
//https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/{currency}.json
//https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json
export default function useCurrencyInfo(currency) {

    const [data ,setdata]=useState ({})
 
    useEffect(()=>
         {
            fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((res)=>res.json())
        .then((res)=>setdata(res[currency]))
         console.log(data)
        }
    ,[currency])

}

 