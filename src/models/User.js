import mongoose from 'mongoose'
import bcrypt from 'bcrypt'

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true },
  password: { type: String, required: true }
})

// ✅ Fix: Prevent double hashing
userSchema.pre('save', async function (next) {
  if (!this.isModified('password') || this.password.startsWith('$2b$')) {
    return next() // Already hashed, skip hashing again
  }

  this.password = await bcrypt.hash(this.password, 10)
  next()
})

// ✅ Check if password is correct
userSchema.methods.isValidPassword = async function (password) {
  return await bcrypt.compare(password, this.password)
}

export default mongoose.model('User', userSchema)
