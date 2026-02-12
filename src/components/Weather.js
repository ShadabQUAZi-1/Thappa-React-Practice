import React, {useState, useEffect} from 'react'

export default function Weather() {
  const [city, setcity] = useState(null);
  const [search, setsearch] = useState("Pune");

  useEffect(() => {
const fetchApi = async () => {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=a61dc0f7d6e4c889a9c08da9b716a61a&units=metric`;
    const response = await fetch(url);
    const apidata = await response.json();
    setcity(apidata.main);
};
// only main part of the api json data
    fetchApi();
  }, [search])
  
  const place = (event) => { 
    const inputdata = event.target.value;
    setsearch(inputdata);
  }
    return (
    <div className='main'>
    <h1>Weather App</h1>
      <div className='input'>
        <input type="text" onChange={place} />
      </div>
      {!city ? (<p>No data found</p>)  : (

      <div className="info">
        <h2>{search}</h2>
        <h2>{city.temp} °C
</h2>
        <h4>Min: {city.temp_min} °C
 | Max:  {city.temp_max} °C
</h4>

      </div>
      )}
    </div>
  )
}
