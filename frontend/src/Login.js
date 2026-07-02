import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = async () => {
    const response = await fetch('http://localhost:3001/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })

    const data = await response.json()

    if (data.token) {
      localStorage.setItem('token', data.token)
      navigate('/users')
    } else {
      alert(data.message)
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Login</h1>

      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <br /><br />

      <input type="password" placeholder="Senha" onChange={e => setPassword(e.target.value)} />
      <br /><br />

      <button onClick={handleLogin}>Entrar</button>
    </div>
  )
}

export default Login