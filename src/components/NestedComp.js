import React from 'react'
import { useContext } from 'react';
// import { ThemeContext } from "./"
import { Themecontext } from "../Thecontext";


export default function NestedComp() {
    const theme = useContext(Themecontext)
  return (
    <div style={{backgroundColor: "yellow"}}>
      This yellow div is the nested component 
    <h2>The color is {theme}</h2>
    </div>
  )
}
