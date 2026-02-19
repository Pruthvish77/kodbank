import mysql from 'mysql2/promise';
import { serialize } from 'cookie';

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'kodbank',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

let db;

async function initDB() {
  try {
    db = await mysql.createConnection(dbConfig);
  } catch (error) {
    console.error('Database connection failed:', error);
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  await initDB();

  try {
    const token = req.cookies.token;
    
    if (token) {
      // Remove token from database
      await db.execute('DELETE FROM UserToken WHERE token = ?', [token]);
    }
    
    // Clear cookie
    const cookie = serialize('token', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 0,
      path: '/'
    });
    
    res.setHeader('Set-Cookie', cookie);
    
    res.json({ message: 'Logout successful' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ error: 'Logout failed' });
  } finally {
    if (db) await db.end();
  }
}
