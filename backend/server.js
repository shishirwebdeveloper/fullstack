const express = require('express')
const pool = require('./db')
const dotenv = require('dotenv')
const cors = require('cors');

const app = express()
dotenv.config()

app.use(cors({
  origin: 'http://localhost:3000' // only allow your frontend
}));

app.use(express.json())


// Basic health
app.get('/health', (req, res) => res.json({ ok: true }))


// GET /users - returns all users
app.get('/users', async (req, res) => {
try {
const [rows] = await pool.query('SELECT * FROM users')
// Transform rows to nested fields similar to dummyjson
const users = rows.map(r => ({
id: r.id,
firstName: r.first_name,
lastName: r.last_name,
company: { name: r.company },
role: r.role,
address: { country: r.country }
}))
res.json({ users })
} catch (err) {
console.error('DB error', err)
res.status(500).json({ error: 'Failed to fetch users' })
}
})


const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`)
})