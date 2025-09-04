import express from 'express'
import Snippet from '../models/Snippet.js'
import { isAuthenticated } from '../middleware/authMiddleware.js'

const router = express.Router()

// View all snippets
router.get('/', async (req, res) => {
  try {
    const snippets = await Snippet.find().populate('user', 'username')
    res.render('snippets', {
      title: 'Snippets',
      snippets,
      user: req.session.user,
      view: 'snippets.ejs'
    })
  } catch (err) {
    req.flash('error_msg', 'Error fetching snippets')
    res.redirect('/')
  }
})

// Show Create Snippet Page
router.get('/create', isAuthenticated, (req, res) => {
  res.render('createSnippet', {
    title: 'Create Snippet',
    user: req.session.user,
    view: 'createSnippet.ejs'
  })
})

// Create a new snippet
router.post('/', isAuthenticated, async (req, res) => {
  try {
    const { title, code } = req.body
    const newSnippet = new Snippet({
      title,
      code,
      user: req.session.user.id
    })

    await newSnippet.save()
    req.flash('success_msg', 'Snippet created successfully!')
    res.redirect('/snippets')
  } catch (err) {
    req.flash('error_msg', 'Error creating snippet')
    res.redirect('/snippets')
  }
})

// Show Edit Snippet Page
router.get('/edit/:id', isAuthenticated, async (req, res) => {
  try {
    const snippet = await Snippet.findById(req.params.id)

    if (!snippet || snippet.user.toString() !== req.session.user.id) {
      req.flash('error_msg', 'Forbidden: You do not own this snippet')
      return res.redirect('/snippets')
    }

    res.render('editSnippet', {
      title: 'Edit Snippet',
      snippet,
      user: req.session.user,
      view: 'editSnippet.ejs'
    })
  } catch (err) {
    req.flash('error_msg', 'Error loading edit page')
    res.redirect('/snippets')
  }
})

// Update an existing snippet
router.put('/:id', isAuthenticated, async (req, res) => {
  try {
    const snippet = await Snippet.findById(req.params.id)

    if (!snippet || snippet.user.toString() !== req.session.user.id) {
      req.flash('error_msg', 'Forbidden: You do not own this snippet')
      return res.redirect('/snippets')
    }

    snippet.title = req.body.title || snippet.title
    snippet.code = req.body.code || snippet.code
    await snippet.save()

    req.flash('success_msg', 'Snippet updated successfully!')
    res.redirect('/snippets')
  } catch (err) {
    req.flash('error_msg', 'Error updating snippet')
    res.redirect('/snippets')
  }
})

// Delete a snippet
router.delete('/:id', isAuthenticated, async (req, res) => {
  try {
    const snippet = await Snippet.findById(req.params.id)

    if (!snippet || snippet.user.toString() !== req.session.user.id) {
      req.flash('error_msg', 'Forbidden: You do not own this snippet')
      return res.redirect('/snippets')
    }

    await snippet.deleteOne()
    req.flash('success_msg', 'Snippet deleted successfully!')
    res.redirect('/snippets')
  } catch (err) {
    req.flash('error_msg', 'Error deleting snippet')
    res.redirect('/snippets')
  }
})

export default router
