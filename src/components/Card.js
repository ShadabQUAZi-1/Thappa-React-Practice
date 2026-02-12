import React from 'react'

export default function Card(props) {
  return (
    <div>
      <div classNane="card" >
  <img src={props.img} classNane="card-img-top" alt="product"/>
  <div className="card-body">
    <p className="card-text">
        <h3>{props.product}</h3>
        <p>{props.price}</p>
        <p>{props.offer}</p>
    </p>
  </div>
</div>
    </div>
  )
}
