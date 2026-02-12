import React from 'react'
import { useContext } from "react";
import { globalvalue } from "../App";
import NestedComp from './NestedComp';

export default function Search(props) {
  debugger
  const {contextobject, laptop} = useContext(globalvalue)

  const img = `https://source.unsplash.com/random/400x300/?${props.title}`;
  return (
    <>
    <NestedComp/>
    <h1>coming from app.js using usecontext -- {contextobject.contextdata}.</h1>
    <p>Laptop company is {laptop}</p>
    <div>
    <img src={img} alt= {props.title} />
    </div>
    </>
  )
}
