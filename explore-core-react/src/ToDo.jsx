// export default function ToDo({task,isdone}){
//    return (
//     <li>task : {task} :{isdone}</li>
//    )
// }
export default function ToDo({task,isdone}){
     let listitem;
   if(isdone==true){
     
        listitem= <li>task: {task}</li>
      
   }
   else{
     
        listitem= <li>pending:{task}</li>
    
   }
   return listitem;
}
// export default function ToDo({task,isdone,time=0}){
//   // return isdone? <li>Done:{task} time:{time}</li>:<li>Not DOne:{task}</li>
//    return isdone || <li> not Done:{task} time:{time}</li>
// }