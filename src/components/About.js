import React, {useState} from 'react'
import Search from './Search';

export default function About() {
  const [img, setimg] = useState('')
  const whichimage = ( event) => {
    const data = event.target.value;
    setimg(data);
  }
  
  return (
    <>
    <div>
      <h1>Search here</h1>
      <input type="text" onChange={whichimage} placeholder='Search for image' value={img} />
      <button>search</button>
    </div>
   {/* {img ? <Search title = {img}/> : ""} */}
   {img === "" ? "" : <Search title = {img}/> }
    </>
  )
}
