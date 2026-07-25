
import './App.css';
import Counter from './Counter.jsx';
import Batsman from './Batsman';
import Blowler from './Bowler.jsx';

function App() {
  //const [count, setCount] = useState(0)
  function handleClick(){
    alert("hi islam uddin bijoy");
  }
  const handleClick3 =()=>{
   alert("tawsif mama");
  }

  const handleadd5=(num)=>{
    const newnum=num+5;
    alert(newnum);
  }
  return (
  <>
     <h1>Vite + react</h1>
  <Counter></Counter>
  <Batsman></Batsman>
  <Blowler></Blowler>
   
      {/* <button onclick="handleClick()">click me</button> */}
      <button onClick={handleClick}>click me</button>
      <button onClick={function handleClick(){
        alert("click me 2")
      }}>click me2</button>
      <button onClick={handleClick3}>click me 3</button>
      <button onClick={()=>alert(" today my mamas birthday")}> click me 4</button>
      <button onClick={()=>handleadd5(10)}>
        click me add 5
      </button>
      
  </>

          
  )
}
export default App
