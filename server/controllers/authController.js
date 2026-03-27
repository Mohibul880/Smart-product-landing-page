const jwt = require('jsonwebtoken');

function login(req, res) {
  const { username, password } = req.body;

  const validUsername = process.env.ADMIN_USERNAME || 'admin';
  const validPassword = process.env.ADMIN_PASSWORD || '123456';

  if (username !== validUsername || password !== validPassword) {
    return res.status(401).json({ message: 'Invalid username or password' });
  }

  const token = jwt.sign(
    { username: validUsername, role: 'admin' },
    process.env.JWT_SECRET || 'change_this_secret_in_production',
    { expiresIn: '7d' }
  );

  res.json({
    message: 'Login successful',
    token,
    admin: { username: validUsername },
  });
}

module.exports = { login };
