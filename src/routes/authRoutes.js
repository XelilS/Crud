import express from 'express'
import User from '../models/User.js'
import bcrypt from 'bcrypt'

const router = express.Router()

// Show Register Page
router.get('/register', (req, res) => {
  res.render('register', {
    title: 'Register',
    view: 'register.ejs',
    user: req.session.user,
    error_msg: req.flash('error_msg'),
    success_msg: req.flash('success_msg')
  })
})

// Process Register Form
router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body
    const existingUser = await User.findOne({ username })

    if (existingUser) {
      req.flash('error_msg', 'Username already taken')
      return res.redirect('/auth/register')
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const user = new User({ username, password: hashedPassword })
    await user.save()

    req.flash('success_msg', 'Registration successful! You can now log in.')
    res.redirect('/auth/login')
  } catch (err) {
    req.flash('error_msg', 'Error registering user')
    res.redirect('/auth/register')
  }
})

// Show Login Page
router.get('/login', (req, res) => {
  res.render('login', {
    title: 'Login',
    view: 'login.ejs',
    user: req.session.user,
    error_msg: req.flash('error_msg'),
    success_msg: req.flash('success_msg')
  })
})

// Process Login Form
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body
    const user = await User.findOne({ username })

    if (!user) {
      req.flash('error_msg', 'Invalid credentials')
      return res.redirect('/auth/login')
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      req.flash('error_msg', 'Invalid credentials')
      return res.redirect('/auth/login')
    }

    req.session.user = { id: user._id, username: user.username }
    req.flash('success_msg', 'You are now logged in')
    res.redirect('/')
  } catch (err) {
    req.flash('error_msg', 'Error logging in')
    res.redirect('/auth/login')
  }
})

// Logout
router.get('/logout', (req, res) => {
  req.flash('success_msg', 'You have logged out')

  req.session.destroy((err) => {
    if (err) {
      console.error('Logout Error:', err)
      return res.redirect('/')
    }
    res.redirect('/')
  })
})

export default router
