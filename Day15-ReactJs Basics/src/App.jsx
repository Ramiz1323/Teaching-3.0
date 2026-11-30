import React from 'react'
import Card from "./components/Card"

const App = () => {

  let arr = ["Srijan", "Sneha", "Chutiya", "Panty", "Lawra"]
  return (
    <>
    {arr.map((elem) => {
      return <Card name={elem}/>
    })}
    </>
  )
}

export default App