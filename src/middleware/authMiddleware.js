export const isAuthenticated = (req, res, next) => {
  if (!req.session.user) {
    return res.status(403).send('Forbidden: You must be logged in')
  }
  next()
}
