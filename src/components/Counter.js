import React, { useState, useReducer } from "react";
import { FaPlus } from "react-icons/fa6";
import Tooltip from "@mui/material/Tooltip";
import { FcMinus } from "react-icons/fc";
import { VscDebugRestart } from "react-icons/vsc";

import Card from "./Card";
export default function Counter() {
  const [numbr, setnumbr] = useState(0);
  const reducer = (state, action) => {
    console.log(state, action);
    if (action.type === "increment") {
      return state + 1;
    }
    if (action.type === "decrement") {
      return state - 1;
    }
  };
  const [count, dispatch] = useReducer(reducer, 0);

  const reset = () => {
    setnumbr(0);
  };
  const add = () => {
    setnumbr(numbr + 1);
  };
  const remove = () => {
    if (numbr <= 0) {
      setnumbr(0);
    } else {
      setnumbr(numbr - 1);
    }
  };

  return (
    <>
      <div>
        <h1>Counter</h1>
        <p>{numbr}</p>
        <Tooltip>
          <span onClick={add}>
            {" "}
            <FaPlus />{" "}
          </span>
          <span onClick={remove}>
            {" "}
            <FcMinus />
          </span>
          <span onClick={reset}>
            {" "}
            <VscDebugRestart />
          </span>
        </Tooltip>
      </div>

      <div className="usereducer">
        <p>{count}</p>
        <button onClick={() => dispatch({ type: "increment" })}>add</button>
        <button onClick={() => dispatch({ type: "decrement" })}>
          substract
        </button>
      </div>
      <div className="shopping">
        <Card
          img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHikGkKCcrk3UX6YXIAf03JtGuwAIOKiTgMQ&usqp=CAU"
          price="starting from Rs 400"
          product="Shoes"
          offer="75% OFF"
        />
        <Card
          img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT489UfEEO4ED2ZjF07Dz9vaywwtrzaR72DnQ&usqp=CAU"
          product="T-Shirts"
          price="starting from Rs 200"
          offer="30% OFF"
        />
        <Card
          img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRx9ROH07PAkBiZ5yT-rfJZgcWycwIaSejm3v-dUuI-FMCcq-Enk0RfmY5QJ397Aeb2Ns&usqp=CAU"
          price="starting from Rs 100"
          product="Caps"
          offer="50% OFF"
        />
      </div>
    </>
  );
}
