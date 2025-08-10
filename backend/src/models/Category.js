import { query } from '../config/database.js';

export class Category {
  constructor (row) { Object.assign(this, row); }

  static async create ({ name, color = '#3B82F6', icon = 'folder', user_id }) {
    try {
      const { rows } = await query(`INSERT INTO categories (name, color, icon, user_id)
        VALUES ($1,$2,$3,$4) RETURNING *`, [name, color, icon, user_id]);
      return new Category(rows[0]);
    } catch (e) {
      if (e.code === '23505') { const err = new Error('Category name already exists'); err.status = 409; throw err; }
      throw e;
    }
  }

  static async list (user_id) {
    const { rows } = await query('SELECT * FROM categories WHERE user_id = $1 ORDER BY created_at ASC', [user_id]);
    return rows.map(r => new Category(r));
  }

  static async findById (id) {
    const { rows } = await query('SELECT * FROM categories WHERE id = $1', [id]);
    return rows[0] ? new Category(rows[0]) : null;
  }

  static async belongsToUser (id, user_id) {
    const { rows } = await query('SELECT 1 FROM categories WHERE id=$1 AND user_id=$2', [id, user_id]);
    return rows.length > 0;
  }

  static async update (id, user_id, data) {
    if (!(await Category.belongsToUser(id, user_id))) { const err = new Error('Not found'); err.status = 404; throw err; }
    const fields = []; const values = []; let idx = 1;
    for (const k of ['name', 'color', 'icon']) if (data[k] !== undefined) { fields.push(`${k} = $${idx}`); values.push(data[k]); idx++; }
    if (!fields.length) return Category.findById(id);
    values.push(id);
    const { rows } = await query(`UPDATE categories SET ${fields.join(', ')}, updated_at = NOW() WHERE id=$${idx} RETURNING *`, values);
    return new Category(rows[0]);
  }

  static async remove (id, user_id) {
    if (!(await Category.belongsToUser(id, user_id))) { const err = new Error('Not found'); err.status = 404; throw err; }
    await query('DELETE FROM categories WHERE id=$1', [id]);
  }
}
