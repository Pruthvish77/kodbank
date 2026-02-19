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

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  await initDB();

  try {
    const token = req.cookies.token;
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      
      // Check if token exists in database and is not expired
      const [tokenRows] = await db.execute(
        'SELECT * FROM UserToken WHERE token = ? AND expairy > NOW()',
        [token]
      );
      
      if (tokenRows.length === 0) {
        return res.status(401).json({ error: 'Invalid or expired token' });
      }
      
      res.json({ 
        authenticated: true,
        user: { 
          uid: decoded.uid, 
          username: decoded.username, 
          role: decoded.role 
        }
      });
    } catch (error) {
      return res.status(401).json({ error: 'Invalid token' });
    }
  } catch (error) {
    console.error('Auth status check error:', error);
    res.status(500).json({ error: 'Failed to check auth status' });
  } finally {
    if (db) await db.end();
  }
}
