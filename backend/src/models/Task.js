import { query } from '../config/database.js';

export class Task {
  constructor (row) { Object.assign(this, row); }

  static async create ({ title, description, status = 'pending', priority = 'medium', due_date, user_id, category_id }) {
    const { rows } = await query(`INSERT INTO tasks (title, description, status, priority, due_date, user_id, category_id)
      VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`, [title, description, status, priority, due_date, user_id, category_id]);
    return new Task(rows[0]);
  }

  static async findById (id) {
    const { rows } = await query(`SELECT t.*, c.name as category_name, c.color as category_color, c.icon as category_icon,
      CASE WHEN t.due_date < CURRENT_TIMESTAMP AND t.status != 'completed' THEN true ELSE false END as is_overdue
      FROM tasks t LEFT JOIN categories c ON t.category_id = c.id WHERE t.id=$1`, [id]);
    return rows[0] ? new Task(rows[0]) : null;
  }

  static async belongsToUser (id, user_id) {
    const { rows } = await query('SELECT 1 FROM tasks WHERE id=$1 AND user_id=$2', [id, user_id]);
    return rows.length > 0;
  }

  static async list (user_id, filters = {}) {
    let sql = `SELECT t.*, c.name as category_name, c.color as category_color, c.icon as category_icon,
      CASE WHEN t.due_date < CURRENT_TIMESTAMP AND t.status != 'completed' THEN true ELSE false END as is_overdue
      FROM tasks t LEFT JOIN categories c ON t.category_id = c.id WHERE t.user_id = $1`;
    const params = [user_id]; let idx = 2;
    if (filters.status) { sql += ` AND t.status = $${idx}`; params.push(filters.status); idx++; }
    if (filters.priority) { sql += ` AND t.priority = $${idx}`; params.push(filters.priority); idx++; }
    if (filters.category) { sql += ` AND t.category_id = $${idx}`; params.push(filters.category); idx++; }
    if (filters.search) { sql += ` AND (t.title ILIKE $${idx} OR t.description ILIKE $${idx})`; params.push(`%${filters.search}%`); idx++; }
    const sortBy = filters.sortBy || 'created_at';
    const sortDir = (filters.sortDir || 'desc').toUpperCase() === 'ASC' ? 'ASC' : 'DESC';
    sql += ` ORDER BY t.${sortBy} ${sortDir}`;
    if (filters.limit) { sql += ` LIMIT $${idx}`; params.push(filters.limit); idx++; }
    if (filters.offset) { sql += ` OFFSET $${idx}`; params.push(filters.offset); idx++; }
    const { rows } = await query(sql, params);
    return rows.map(r => new Task(r));
  }

  static async update (id, user_id, data) {
    if (!(await Task.belongsToUser(id, user_id))) { const err = new Error('Not found'); err.status = 404; throw err; }
    const fields = []; const values = []; let idx = 1;
    for (const k of ['title', 'description', 'status', 'priority', 'due_date', 'category_id']) if (data[k] !== undefined) { fields.push(`${k}=$${idx}`); values.push(data[k]); idx++; }
    if (!fields.length) return Task.findById(id);
    values.push(id);
    const { rows } = await query(`UPDATE tasks SET ${fields.join(', ')}, updated_at=NOW() WHERE id=$${idx} RETURNING *`, values);
    return new Task(rows[0]);
  }

  static async remove (id, user_id) {
    if (!(await Task.belongsToUser(id, user_id))) { const err = new Error('Not found'); err.status = 404; throw err; }
    await query('DELETE FROM tasks WHERE id=$1', [id]);
  }

  static async stats (user_id) {
    const { rows } = await query(`SELECT 
      COUNT(*)::int as total,
      COUNT(*) FILTER (WHERE status='completed')::int as completed,
      COUNT(*) FILTER (WHERE status='pending')::int as pending,
      COUNT(*) FILTER (WHERE status='in_progress')::int as in_progress,
      COUNT(*) FILTER (WHERE due_date < CURRENT_TIMESTAMP AND status!='completed')::int as overdue,
      COUNT(*) FILTER (WHERE priority in ('high','urgent'))::int as high_priority
      FROM tasks WHERE user_id = $1`, [user_id]);
    return rows[0];
  }
}
