export default function Singer({singer}){
    
       return (
        <div className="singer">
        <p> hello id nai kuch batao id:{singer.id}</p>
        <h2>name:{singer.name}</h2>
        <p>age:{singer.age}</p>
        </div>
       )
}
