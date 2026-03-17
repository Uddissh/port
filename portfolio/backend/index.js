require('dotenv').config()
const express = require('express')
const bodyParser = require('body-parser')
const path = require('path')
const sqlite3 = require('sqlite3').verbose()
const nodemailer = require('nodemailer')

const app = express()
const PORT = process.env.PORT || 3001

// DB setup
const dbFile = path.join(__dirname, 'data', 'contacts.db')
let db = new sqlite3.Database(dbFile, (err) => {
  if (err) {
    console.error('DB init error', err)
  } else {
    db.run(`CREATE TABLE IF NOT EXISTS submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`)
  }
})

app.use(bodyParser.json())

// Health
app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

// Uptime
app.get('/api/uptime', (req, res) => {
  res.json({ uptime: process.uptime(), timestamp: new Date() })
})

// Projects data (seeded from JSON in code in this repo)
let projects = []
try{ projects = require('./data/projects.json') }catch(e) { projects = [] }
app.get('/api/projects', (req, res) => res.json(projects))

// Contact endpoint
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {}
  if(!name || !email || !message || !/^[^@]+@[^@]+$/.test(email) || message.length < 20){
    return res.status(400).json({ error: 'Invalid payload' })
  }
  // Persist to SQLite
  db.run(`INSERT INTO submissions (name, email, message) VALUES (?, ?, ?)`, [name, email, message], function(err){
    if(err){
      console.error('DB insert error', err)
      return res.status(500).json({ error: 'DB error' })
    }
    // Email notification if SMTP is configured
    const env = process.env
    if(env.SMTP_HOST && env.SMTP_USER){
      let transporter = nodemailer.createTransport({
        host: env.SMTP_HOST,
        port: parseInt(env.SMTP_PORT) || 587,
        secure: false,
        auth: {
          user: env.SMTP_USER,
          pass: env.SMTP_PASS
        }
      })
      const mailOptions = {
        from: env.SMTP_USER,
        to: env.CONTACT_EMAIL || env.SMTP_USER,
        subject: 'New portfolio contact submission',
        text: `Name: ${name}\nEmail: ${email}\nMessage:\n${message}`
      }
      transporter.sendMail(mailOptions, (err, info) => {
        if(err) console.error('Email error', err)
      })
    }
    res.status(201).json({ ok: true, id: this.lastID })
  })
})

// Serve static for minimal SPA if needed in production (optional)
app.use(express.static(path.join(__dirname, 'public')))

app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`)
})
