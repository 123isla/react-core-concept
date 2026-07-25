import './App.css';
import ToDo from './ToDo';
import Actor from './Actor';
import Singer from './Singer';
import Library from './Library';

function App() {
  const actors=['bappa raj','omar sany','salman shah'];
  const singer=[
    {id:1,name:"islam",age:23},
    {id:2,name:"tawsif",age:2}
  ]
  const books=[
    {id:1,name:'Structure',price:200},
    {id:2,name:'ds',price:300},
    {id:3,name:'java',price:400}
  ]
  //const time=50;
 return (
  <>
  <Library books={books}></Library>
  {
    actors.map(actor=><Actor actor={actor}></Actor>)

  }
  {
    singer.map(singer=><Singer singer={singer}></Singer>)
  }
  {
    singer.map(singer=><Singer singer={singer}></Singer>)
  }

  <h1>Vite+Learn</h1>
  <ToDo task='learn react' isdone={true} time={time}></ToDo>
  <ToDo task='learn react' isdone={true} time='1000'></ToDo>
  <ToDo task='not learn react' isdone={false} time='1000'></ToDo>
  <Person></Person>
  <Sports></Sports>
  <Pet> </Pet>
  <Student></Student>
   <Developer name="Mozumder" tech='js'></Developer>
   <Developer name="Islam"react tech=''></Developer>
    <Developer name="Islam"></Developer>
     <Player name='Tamim' runs='2000'></Player>
     <Salami salami='Exam' amount='500'></Salami>

  </>
 )

  
}
function Salami({salami,amount}){
  return (
   <div className='Student'> 
    <p> Salami for:{salami}</p>
    <p>AMounts:{amount}</p>
   </div>
  )
}
function Player({name,runs}){
  
return (
    <div className='Student'>
    <h2>Nmae:{name}</h2>
    <p>Runs:{runs}</p>
  </div>
)
}
function Developer(props){
  console.log(props);
  return (
    <div style={{border:'2px solid red'}}>
      <h>
   Developer:{props.name}
      </h>
      <p> Technology:{props.tech}</p>
    </div>
  )
}
function Person(){
  const age=23
  const name="jalil"
  const personstyle={
    color :'red',
    textAling:'right'
  }
  return (
    <p id='' title='' style={personstyle}>I am a person:{name}: {age}</p>
  
  )
}
function Student(){
  return (
    <div className='Student'>
      <p>name:</p>
      <p>Dept:</p>
    </div>
  )
}
function Sports(){
  return (
    <div>
      <h3>I am a football player and cricket player. much also instergram</h3>
      <ul>
        <li>kola
        </li>
        <li>komola</li>
      </ul>
    </div>
    
    
  )
}
function Pet(){
  return (
   <p>Hi islam uddin Bijoy</p>

  )
  
}

export default App
