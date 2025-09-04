import mongoose from 'mongoose'

const SnippetSchema = new mongoose.Schema({
  title: { type: String, required: true },
  code: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Ref. to the user
  createdAt: { type: Date, default: Date.now }
})

const Snippet = mongoose.model('Snippet', SnippetSchema)
export default Snippet
