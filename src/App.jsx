import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import SearchBar from "./components/SearchBar.jsx";
import CryptoTable from "./components/CryptoTable.jsx";
import Watchlist from "./components/Watchlist.jsx";
import Spinner from "./components/Spinner.jsx";
import useLocalStorage from "./hooks/useLocalStorage.jsx";

const API =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false";

export default function App() {
  const [coins, setCoins]= useState([]);
  const [loading, setLoading] = useState(false);
  const [error ,setError] =useState("");

  const [search, setSearch] = useState("");

  const [watchlist, setWatchlist] = useLocalStorage("watchlist", []);

  const fetchCoins = async () => {
    setLoading(true);
    setError("");
    try{
      const res = await fetch(API,{headers: { accept: "application/json" } });
      if(!res.ok) throw new Error (`HTTP ${res.status}`);
      const data = await res.json();
      setCoins(data || []);

    }catch(e){
      setError(e.message || "Failed to fetch" )
      setCoins ([]);
    }finally{
      setLoading(false);
    }
  };

  useEffect(()=>{
    fetchCoins();
  },[]);

  const filteredCoins = useMemo(()=>{
    const q =search.trim().toLowerCase();
    if(!q) return coins;
    return coins.filter((c)=> c.name.toLowerCase().includes(q) || c.symbol.toLowerCase(q));
  },[coins, search]);

  const toggleWatchlist = (coin)=>{
    const exists = watchlist.some ((c)=> c.id === coin.id);
    if(exists){
      setWatchlist(watchlist.filter((c)=> c.id === coin.id));
    }else{
      const lite ={
        id: coin.id,
        name: coin.name,
        symbol: coin.image,
        current_price: coin.current_price,
      };
      setWatchlist([...watchlist, lite]);
    }
  };

  const watchlistIds = useMemo(()=> new Set(watchlist.map((c)=> c.id)),[watchlist])

  return (
   <>
   <Navbar onReefresh={fetchCoins} loading={loading}/>
   <SearchBar value={search} onChange={setSearch}/>

   {error && (
    <div className="container">
      <div className="card error">Error: {error}</div>
    </div>
   )}

   {loading ?(
    <Spinner label= "Fetching coins..." />
   ):(
    <CryptoTable 
    coins ={filteredCoins}
    watchlistIds={watchlistIds}
    onToggleWatch={toggleWatchlist}>

    </CryptoTable>

   )}
   <Watchlist items={watchlist} onToggleWatch={toggleWatchlist}/>
   </>
  );
}


