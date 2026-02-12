import React, { useState } from "react";

// export default function Form() {
//     const [finalValue, setfinalValue] =       useState({
//          fname: "",
//         lname: "",
//         email: ""
//      })

//      const inputEvent = (event)=>{
//       const {name, value} = event.target;
//       // here setfinalValue have access to useState initial value (object) as oldValues, so oldValues =  {
//     //      fname: "",
//     //      lname: "",
//     //      email: ""
//     //   }
//       setfinalValue((oldValues) => {
//         return {
//             ...oldValues,
//             [name]: value,
//         }
//       })
//      }
//      const add=(event) =>{
//         event.preventDefault();
//         alert("Form submited");
//      }
//         return (
//             <div>
//             <form onSubmit={add}>
//             <h1>Hello {finalValue.fname} {finalValue.lname}</h1>
//             <p>{finalValue.email}</p>

//             <input type="text"
//             name='fname'
//             value={finalValue.fname} placeholder='Enter Your first Name'
//             onChange={inputEvent} /> <br/>

//             <input type="text"  name='lname'
//             value={finalValue.lname} placeholder='Enter Your last Name'
//             onChange={inputEvent} /> <br/>

//             <input type="text"  name='email'
//             value={finalValue.email} placeholder='Enter Your email'
//             onChange={inputEvent} /> <br/>
// <button>submit</button>

//             </form>
//             </div>
//   )
// }

//
// const animalSounds = {cat: 'meow', dog: 'bark'};

// const animal = 'lion';

// const sound = 'roar';

// {...animalSounds, [animal]: sound};
// The result will be

// {cat: 'meow', dog: 'bark', lion: 'roar'};

export default function Form() {
  const [lastname, setlastname] = useState([]);
  const [finalvalueTwo, setfinalvalueTwo] = useState();
  const [name, setName] = useState("");
  const [finalValue, setfinalValue] = useState();
  let inputEvent = (event) => {
    setName(event.target.value);
  };
  const add = (event) => {
    event.preventDefault();
    setfinalValue(name);
    setfinalvalueTwo(lastname);
  };

  const inputEventLast = (event) => {
    const newVal = event.target.value
    // setlastname((oldVal) => { return [...oldVal, newVal]});
    // .........OR.................
    setlastname(newVal)
  };
  return (
    <div>
      <form onSubmit={add}>
        <h1>
          Hello {finalValue} {finalvalueTwo}
        </h1>
        <input
          type="text"
          placeholder="Enter Your Name"
          onChange={inputEvent}
        />
        <br />
        <input
          type="text"
          placeholder="Enter Your Last Name"
          onChange={inputEventLast}
        />
        <br />
        <button>Click 👍</button>
      </form>
    </div>
  );
}

// export default function Y5_Form() {
//     const [name,setName]=useState("");
//     let final ="";
//     let inputEvent = (event)=>{
//       final=event.target.value

//     }
//     const add=() =>{
//         setName(final)
//     }
//   return (
//     <div>
//       <h1>Hello {name}</h1>
//       <input type="text" placeholder='Enter Your Name' onChange={inputEvent} />
//       <button onClick={add}>Click 👍</button>
//     </div>
//   )
// }
