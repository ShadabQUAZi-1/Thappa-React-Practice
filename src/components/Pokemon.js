import React, { useState, useEffect } from "react";
import axios from "axios";
// import useParams from "react-router-dom";

export default function Pokemon() {

  // const [first, setfirst] = useState(second)
  const [digit, setdigit] = useState(1);
  const [name, setname] = useState();
  const [moves, setmoves] = useState();

  useEffect(() => {
    async function getdata() {
      const res = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${digit}/`
      );
      setname(res.data.name);
      setmoves(res.data.moves.length);
    }
    getdata();
  });

  const func = (event) => {
    setdigit(event.target.value);
  };
  return (
    <>
    
    <div className="center">
      <h3>
        You selected number
        <span style={{ color: "red" }}> {digit}</span> and the Pokemon is
        <span style={{ color: "red" }}> {name}</span>, it has
        <span style={{ color: "red" }}> {moves}</span> moves.
      </h3>
      <select onChange={func}>
        <option value="1">1</option>
        <option value="25">25</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
      </select>
    </div>
    </>
  );
}
