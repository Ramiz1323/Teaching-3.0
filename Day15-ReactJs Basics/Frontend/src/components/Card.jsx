import React from 'react'

const Card = (props) => {
  console.log(props.name)
  return (
    <>
      <h1>Name: {props.name}</h1>
    </>
  )
}

export default Card