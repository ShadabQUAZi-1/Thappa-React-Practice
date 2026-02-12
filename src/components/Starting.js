import React, {useState} from 'react'

export default function Starting() {

  // let Ctime = new Date().toLocaleTimeString();
  const [time, settime] = useState()

  const updatedTime = () => {
 let  Ctime = new Date().toLocaleTimeString();
    settime(Ctime);
  }
setInterval(updatedTime, 1000);

    const img1 = "https://picsum.photos/200/300"
    const img2 = "https://picsum.photos/200/300?grayscale"
    const img3 = "https://picsum.photos/200/300"
    const imglink = "https://picsum.photos/"
  return (
    <>

    <div>
      <h1 className='heading'>Practicing React </h1>
      <p className="imgdiv" >{time}</p>
    </div>
    <div className="imgdiv">
        <img src={img1} alt="randomimage" />
        <img src={img2} alt="randomimage" />
        <a href={imglink} target="_page">
          <img src={img3} alt="randomimage" />
        </a>
      </div>

      </>
  )
}

function add (a,b) {
    let sum = a+b;
return sum;
}

export {add};
