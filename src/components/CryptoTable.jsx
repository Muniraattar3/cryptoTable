import {useMemo, useState } from "react";

function formatMoney(n){
    if(n == null) return "-";
    return n.toLocaleString(undefined, {style:"currency", currency: "USD", maximumFractionDigits: 2});
}

export default function CryptoTable({coins, watchlistIds, onToggleWatch}){
    const [sortKey, setSortKey]= useState("market_cap");
    const [sortDir, setSortDir]= useState("desc");
 
    function setSort(key){
        if(key ===sortKey){
            setSortDir((d)=>(d==="asc" ? "desc" : "asc"));

        }else{
            setSortKey(key);
            setSortDir("desc");
        }
    }
    const sorted = useMemo(()=>{
        const arr = [...coins];
        arr.sort((a, b)=>{
            let A, B;
            if(sortKey === "name"){ A = a.name.toLowerCase(); B=b.name.toLowerCase();}
            if(sortKey === "price"){A = a.current_price; B=b.current_price;}
            if(sortKey ===  "market_cap") {A = a.market_cap; B=b.market_cap}

            if(A ==null) return 1;
            if(B==null) return -1;

            if(A<B) return sortDir ==="asc" ? -1: 1;
            if(A>B) return sortDir ==="asc" ? 1: -1;
            return 0;
        });
        return arr;
     } ,[coins , sortKey, sortDir]);
     const  arrow = sortDir === "asc" ? "▲" : "▼";

     return (
        <div className ="container">
            <div className="card table-wrap">
                <h2 style={{ marginBottom: 8 }}>Market Data</h2>
                <table>
                    <thead>
                        <tr>
                        <th onClick={()=> setSort("name")}>Coin {sortKey === "name" && arrow}</th>
                        <th onClick={()=> setSort("price")}>Price (USD){sortKey ==="price" && arrow}</th>
                        <th onClick={()=> setSort("market_cap")}>Market Cap {sortKey==="market_cap" && arrow}</th>
                    <th>Watch</th>
                     </tr>
                    </thead>
                   <tbody>
                    {sorted.map((c)=>{
                        const isFav = watchlistIds.has(c.id);
                        return(
                            <tr key={c.id}>
                                <td style={{display:"flex", alignItems: "center", gap: 8}}>
                                <img src ={c.image} alt={c.name} width="22" height="22" style={{ borderRadius: 4}}/> 
                                <span>{c.name}</span>
                                <span className="badge">{c.symbol.toUpperCase()}</span>
                                </td>
                                <td>{formatMoney(c.current_price)}</td>
                                <td>{formatMoney(c.market_cap)}</td>
                                <td>
                                    <button
                                    className="star"
                                        title ={isFav ? "Remove from Watchlist" : "Add to Watchlist"}
                                        onClick={()=>onToggleWatch(c)}
                                        >
                                            {isFav ? "⭐" : "☆"}
                                        </button>
                                </td>
                            </tr>
                        );
                    })}
                    {sorted.length ===0 &&(
                        <tr>
                            <td colSpan={4} className="empty">No coins match your search.</td>
                        </tr>
                    )}
                   </tbody>
                </table>
            </div>
        </div>
     );
    }
