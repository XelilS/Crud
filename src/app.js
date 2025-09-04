import express from 'express'
import session from 'express-session'
import dotenv from 'dotenv'
import methodOverride from 'method-override'
import path from 'path'
import { fileURLToPath } from 'url'
import flash from 'connect-flash'
import connectDB from '../config/db.js'
import expressLayouts from 'express-ejs-layouts'

// Import routes
import snippetRoutes from './routes/snippetRoutes.js'
import authRoutes from './routes/authRoutes.js'

dotenv.config()

// Directory path
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Start Express
const app = express()

// Middleware
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(methodOverride('_method'))
app.use('/images', express.static(path.join(__dirname, 'images')))

app.use(expressLayouts)
app.set('layout', 'layout')

// Session Middleware
app.use(session({
  secret: process.env.SESSION_SECRET || 'supersecretkey',
  resave: true,
  saveUninitialized: true,
  cookie: {
    httpOnly: true,
    secure: false,
    maxAge: 1000 * 60 * 60
  }
}))

// Flash Messages Middleware
app.use(flash())

// Global Middleware to Pass Flash Messages
app.use((req, res, next) => {
  res.locals.messages = {
    success_msg: req.flash('success_msg') || [],
    error_msg: req.flash('error_msg') || []
  }
  next()
})

// Static File Serving
app.use(express.static(path.join(__dirname, 'public')))

// Set EJS as the template engine
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

// Use routes
app.use('/snippets', snippetRoutes)
app.use('/auth', authRoutes)

// Test to verify Sessions
app.get('/test-session', (req, res) => {
  req.session.test = 'Session is working!'
  res.send('Test session set. Refresh to check.')
})

// Homepage Route
app.get('/', (req, res) => {
  res.render('index', { title: 'Home', user: req.session.user, view: 'index.ejs' })
})

connectDB()

export default app
