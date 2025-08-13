const db = require("../db");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');


const signup = async (req, res) => {
  const { email, password, mobile } = req.body;

  if (!email || !password || !mobile) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    // 2. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. SQL Query
    const query = "INSERT INTO users (email, password, mobile) VALUES (?, ?, ?)";

    // 4. Execute Query
    db.query(query, [email, hashedPassword, mobile], (err, results) => {
      if (err) {
        console.error(" Insert error:", err);
        return res.status(500).json({ error: "Database error" });
      }

      res.status(201).json({ message: " User registered successfully" });
    });
  } catch (error) {
    console.error("Server error:", error);
    res.status(500).json({ error: "Server error" });
  }
};




const loginUser = (req, res) => {
  const { email, password } = req.body;

  // 1. Check if email & password are provided
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  // 2. Find user by email
  const sql = 'SELECT * FROM users WHERE email = ?';
  db.query(sql, [email], async (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });

    if (result.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = result[0];

    // 3. Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // 4. Create JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || 'secret123', // store secret in env
      { expiresIn: '1h' }
    );

    // 5. Return user data and token
    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });
  });
};




const get =async(req,res)=>{
  res.send("hello World")
}


module.exports = { signup,loginUser,get};