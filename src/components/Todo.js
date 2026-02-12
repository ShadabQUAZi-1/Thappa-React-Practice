import React, {useState} from 'react'

export default function Todo() {
    const [note, setnote] = useState("")
    const [itemval, setitemval] = useState([])
    const listItems = (event) => {
        setnote(event.target.value);
    }

    const addlist = () => {
        // event.preventDefault();
setitemval((olditem) => {
    return [...olditem, note]
})
// to clear the input field
setnote("")

}
const deletenote = (id) =>{
  debugger
  console.log("deleted");
 setitemval((olditem) => {
     return olditem.filter((Element, index )=>{
       console.log(index !== id);
       return index !== id;
       
     })
 })
}
  return (
    <div>
      <h1>ToDo List</h1>
      <input type="text" value={note} onChange={listItems} />
      <button onClick={addlist}>➕</button>
      <ol>
      {itemval.map((itemnaam,id)=>{
        return <li id = {id}  key={id}   >
        {/* style= {{fontSize: "18px", color:"red"}} */}
        <i className="fa fa-remove" onClick={() => {deletenote(id)}}></i>     {itemnaam}</li>
      })
      }
      </ol>
    </div>
  )
}

// import React, { useState } from "react";
// export default function Todo() {
//   const [note, setnote] = useState("");
//   const [notelists, setnotelists] = useState([]);
//   const getnote = (e) => {
//     setnote(e.target.value);
//   };
//   const shownote = () => {
//     console.log(note);
//     setnotelists((olditem) => {
//           return [...olditem, note]
//       })
//     };
//     setnote("");
//   return (
//     <div>
//       <h1>Todo list</h1>
//       <input type="text" id="inputTodo" value={note} onChange={getnote} />
//       <button onClick={shownote}>add Note</button>
//       <ol>
//     {/* {notelists.map((itenname, index, id) => {
//       return <li>{itenname}</li>
//     })} */}

//       {notelists.map((itemnaam,index,id)=>{
//          return <li>  id = {index}  key={index}
//          {itemnaam}</li>})}
//       </ol>
//     </div>
//   );
// }
