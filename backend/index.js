console.log('CHEGUEI AQUI')

const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())


// "Banco de dados" fake (por enquanto)
let users = []


app.post('/users', async (req, res) => {
  const { name, email, password } = req.body

  const hash = await bcrypt.hash(password, 10)

  const newUser = {
    id: Date.now(),
    name,
    email,
    password: hash
  }

  users.push(newUser)

  res.json({
  id: newUser.id,
  name: newUser.name,
  email: newUser.email
})
})

//Login usuário
app.post('/login', async (req, res) => {
  const { email, password } = req.body

  const user = users.find(u => u.email === email)

  if (!user) {
    return res.status(401).json({ message: 'Usuário não encontrado' })
  }

  const valid = await bcrypt.compare(password, user.password)

  if (!valid) {
    return res.status(401).json({ message: 'Senha inválida' })
  }

  const token = jwt.sign({ id: user.id }, 'segredo', {
    expiresIn: '1h'
  })

  res.json({ token })
})

function auth(req, res, next) {
  const authHeader = req.headers.authorization

  if (!authHeader) {
    return res.status(401).json({ message: 'Token não enviado' })
  }

  const token = authHeader.split(' ')[1]

  try {
    jwt.verify(token, 'segredo')
    next()
  } catch (error) {
    return res.status(401).json({ message: 'Token inválido' })
  }
}

// Lista de usuários
app.get('/users', auth, (req, res) => {
  const safeUsers = users.map(user => ({
    id: user.id,
    name: user.name,
    email: user.email
  }))

  res.json(safeUsers)
})

console.log('Registrando rota /users')

app.get('/users', (req, res) => {
  res.json(users)
})

// Rota de teste
app.get('/', (req, res) => {
  res.send('API funcionando 🚀')
})

app.listen(3001, () => {
  console.log('Servidor rodando na porta 3001')
})

//Editar usuário
app.put('/users/:id', (req, res) => {
  const { id } = req.params
  const { name, email } = req.body

  const userIndex = users.findIndex(u => u.id == id)

  if (userIndex === -1) {
    return res.status(404).json({ message: 'Usuário não encontrado' })
  }

  users[userIndex] = { ...users[userIndex], name, email }

  res.json(users[userIndex])
})

//Deletar usuário
app.delete('/users/:id', (req, res) => {
  const { id } = req.params

  users = users.filter(u => u.id != id)

  res.json({ message: 'Usuário removido' })
})


setInterval(() => {
  console.log('Servidor ainda rodando...')
}, 3000)