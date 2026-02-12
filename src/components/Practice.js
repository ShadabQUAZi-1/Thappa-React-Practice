import React, { useEffect, useState, useRef, useContext } from "react";
import { globalvalue } from "../App";

export default function Practice() {
  debugger;
  const {contextobject, contextdata , theme, settheme} = useContext(globalvalue)  
  const [resourcetype, setresourcetype] = useState("posts");
  const [items, setitems] = useState([]);
  const [username, setusername] = useState("")
  // const [count, setcount] = useState(0)
  const preValue = useRef("")

  useEffect(() => {
    preValue.current = username;
  }, [username])
  
  // useeffect example
  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/${resourcetype}`)
      .then((response) => response.json())
      .then((data) => setitems(data));
    // .then(data => console.log(data))
    // console.log("resource changed");
  }, [resourcetype]);
  //   useEffect(() => {
  //     console.log("onmount rendered only one time on the component load");
  //   }, [])

  // const add = () =>  {
  //   setcount((c) => c+1)
  // }

// useref example 
const inputRef = useRef()
const getFocus = () => {
  console.log(inputRef.current);

  inputRef.current.focus()
  inputRef.current.style.backgroundColor = "skyblue";
}

const changetheme = () => {
  contextobject.settheme("red")
}
return (
    <>
    <h1 style={{color : contextobject.theme}}>... {contextobject.contextdata}</h1>
    <button onClick={changetheme}>change theme</button>
    <div className="useref">
      <input ref={inputRef} type="text" placeholder="Username" id="nameinput" value={username} onChange={(e) => setusername(e.target.value)}/>
      <p>The name entered is {!username ? "nothing" : username} and previous name was {preValue.current}</p>
      <br />
      <button onClick={getFocus}>Focus</button>
    </div>
      <div className="useeffect">
        {/* <p>{count}</p>
    <button style={{backgroundColor : "black" , color: "white"}} onClick={add}>count+</button> */}
        <br />
        <button onClick={() => setresourcetype("posts")}>posts</button>
        <button onClick={() => setresourcetype("users")}>users</button>
        <button onClick={() => setresourcetype("comments")}>comments</button>
        <br />
        <h1>{resourcetype}</h1>
        <p>
          {items.map((item) => {
            {/* console.log(item); */}
            {
              /* return <li>{JSON.stringify(item.title)}</li>; */
            }
            return <li>{item.name}</li>;
          })}
        </p>
      </div>
    </>
  );
}
