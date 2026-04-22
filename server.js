const path = require('path')
const fastify = require('fastify')({ logger: true })

// static
fastify.register(require('@fastify/static'), {
  root: path.join(__dirname, 'public'),
  prefix: '/public/',
})

// pug
fastify.register(require('@fastify/view'), {
  engine: {
    pug: require('pug'),
  },
  root: path.join(__dirname, 'views'),
})

// "База данных"
let users = [
  { id: 1, name: 'Иван', email: 'ivan@mail.com' },
  { id: 2, name: 'Мария', email: 'maria@mail.com' },
]

// список пользователей
fastify.get('/users', (req, reply) => {
  return reply.view('users.pug', { users })
})

// форма создания
fastify.get('/users/create', (req, reply) => {
  return reply.view('create-user.pug')
})

// обработка формы
fastify.post('/users', async (req, reply) => {
  const { name, email } = req.body

  const newUser = {
    id: users.length + 1,
    name,
    email,
  }

  users.push(newUser)

  return reply.redirect('/users')
})

// запуск
const start = async () => {
  try {
    await fastify.listen({ port: 3000 })
    console.log('Server started on http://localhost:3000')
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

start()