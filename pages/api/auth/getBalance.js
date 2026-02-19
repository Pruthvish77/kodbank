import mysql from 'mysql2/promise';
import jwt from 'jsonwebtoken';

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'kodbank',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

const JWT_SECRET = process.env.JWT_SECRET || 'kodbank_secret_key';

let db;

async function initDB() {
  try {
    db = await mysql.createConnection(dbConfig);
  } catch (error) {
    console.error('Database connection failed:', error);
  }
}

// Middleware to verify JWT token
const verifyToken = async (req) => {
  const token = req.cookies.token;
  
  if (!token) {
    throw new Error('No token provided');
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Check if token exists in database and is not expired
    const [tokenRows] = await db.execute(
      'SELECT * FROM UserToken WHERE token = ? AND expairy > NOW()',
      [token]
    );
    
    if (tokenRows.length === 0) {
      throw new Error('Invalid or expired token');
    }
    
    return decoded;
  } catch (error) {
    throw new Error('Invalid token');
  }
};

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  await initDB();

  try {
    // Verify token
    const user = await verifyToken(req);
    
    // Get user balance
    const [users] = await db.execute(
      'SELECT balance FROM KodUser WHERE username = ?',
      [user.username]
    );
    
    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const balance = users[0].balance;
    
    res.json({ 
      message: 'Balance retrieved successfully',
      balance: balance 
    });
  } catch (error) {
    console.error('Balance check error:', error);
    if (error.message === 'No token provided' || error.message === 'Invalid token') {
      return res.status(401).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to retrieve balance' });
  } finally {
    if (db) await db.end();
  }
}
