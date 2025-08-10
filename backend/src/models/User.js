import bcrypt from 'bcryptjs';
import { query } from '../config/database.js';

export class User {
  constructor (row) {
    Object.assign(this, row);
  }

  static async create ({ email, password, name, avatar_url = null }) {
    const rounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '12');
    const hash = await bcrypt.hash(password, rounds);
    try {
      const { rows } = await query(`INSERT INTO users (email, password_hash, name, avatar_url)
        VALUES ($1,$2,$3,$4)
        RETURNING id, email, name, avatar_url, email_verified, created_at, updated_at`,
      [email, hash, name, avatar_url]);
      return new User(rows[0]);
    } catch (e) {
      if (e.code === '23505') { const err = new Error('Email already exists'); err.status = 409; throw err; }
      throw e;
    }
  }

  static async findByEmail (email) {
    const { rows } = await query('SELECT * FROM users WHERE email = $1', [email]);
    return rows[0] ? new User(rows[0]) : null;
  }

  static async findById (id) {
    const { rows } = await query('SELECT id, email, name, avatar_url, email_verified, created_at, updated_at FROM users WHERE id = $1', [id]);
    return rows[0] ? new User(rows[0]) : null;
  }

  async comparePassword (plain) { return bcrypt.compare(plain, this.password_hash); }

  toJSON () { const { password_hash, ...data } = this; return data; }
}
