export default function Spinner({label =  "Loading..." }){
    return(
        <div style={{padding:16, textAlign: "center", opacity: 0.9}}>
        <div  className="badge">{label}</div>
        </div>
    );
}