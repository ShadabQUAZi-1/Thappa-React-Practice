import React, {useState} from 'react'

export default function Time() {
  let colour = "white";
  const [bgcolor, setbgcolor] = useState(colour);
const [names, setnames] = useState(" Hower to Brown bg")
 const changeBg = () => {
  let newColour = "brown"
  setbgcolor(newColour);
  setnames("bg changed")
 }
    const date = new Date();
  const todaysDate = date.toLocaleDateString();
  const todaysTime = date.toLocaleTimeString();
  const time = date.getHours()
  //setHours(8, 0, 0, 0)
  const styling = {
    color: "blue",
    fontSize: "34px",
    textDecoration: "underline"
  };
  const cssstyle = {};
  const greeting = () => {
    if (time >= 5 && time < 12) {
      cssstyle.color = "Green";
      return "Good morning";
    } else if (time >= 12 && time < 18) {
      cssstyle.color = "red";
      return "Good Afternoon";
    } else {
      cssstyle.color = "orange";
      return "Good Evening";
    }
  };
  return (
    <div >
       <div>
      <h3
        // style={{color:'blue', fontSize: '54px'}}
        // we can also pass the object to the inline style
        style={styling}
      >
        Time and Date{" "} 
      </h3>
      <p>{`Today's date is ${todaysDate}`}</p>
      <p>{`Current time is ${todaysTime}`}</p>
      
      <div style={{backgroundColor: bgcolor}}>
        <p>
          Hello sir.. <span style={cssstyle}>{greeting()}</span>
        </p>
      </div>
      <button onMouseEnter={changeBg}> {names}</button>
    </div>
    </div>
  )
};
