import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Users() {
  const [users, setUsers] = useState([])
  const navigate = useNavigate()

  const getUsers = async () => {
    const token = localStorage.getItem('token')

    if (!token) {
      navigate('/')
      return
    }

    const response = await fetch('http://localhost:3001/users', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    const data = await response.json()

    if (data.message) {
      alert(data.message)
      navigate('/')
    } else {
      setUsers(data)
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    navigate('/')
  }

  useEffect(() => {
    getUsers()
  }, [])

  const deleteUser = async (id) => {
    const token = localStorage.getItem('token')

        await fetch(`http://localhost:3001/users/${id}`, {
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

    // Atualiza lista depois de deletar
    getUsers()
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Usuários</h1>

      <button onClick={logout}>Logout</button>

      <ul>
        {users.map(user => (
            <li key={user.id}>
                {user.name} - {user.email}

                <button onClick={() => deleteUser(user.id)}>
                    Deletar
                </button>
            </li>
        ))}
      </ul>
    </div>
  )
}

export default Users