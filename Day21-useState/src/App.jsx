import React, { useState } from 'react'

const App = () => {
  // const [email, setEmail] = useState('')
  // const [password, setPassword] = useState('')
  const [form, setForm] = useState({
    email: '',
    password: ''
  })

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))

    // console.log(`${e.target.name} : ${e.target.value}`)
  }
  return (
    <form className='border p-3'>
      <input
        name="email"
        value={form.email}
        placeholder='Email'
        onChange={handleChange}
      />
      <input
        name="password"
        // type='password'
        value={form.password}
        placeholder='Password'
        onChange={handleChange}
      />
    </form>
  )
}

export default App