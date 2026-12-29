import React, { useState } from 'react'

const App = () => {
  const [user, setUser] = useState({
    name: 'Arav',
    age: 21,
    city: "Bhopal"
  })
  console.log(user)

  const update = () => {
    setUser((prev) => ({...prev, age: prev.age + 1}));
    console.log(user)
  }

  return (
    <div>
      <h1>Name: {user.name}</h1>
      <h1>Age: {user.age}</h1>
      <h1>City: {user.city}</h1>
      <button onClick={update} className='bg-red-600 rounded p-1.5'>Increase</button>
    </div>
  )
}

export default App