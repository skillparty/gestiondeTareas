export function buildUpdateQuery (table, idField, idValue, data, allowed) {
  const fields = [];
  const values = [];
  let idx = 1;
  for (const key of Object.keys(data)) {
    if (allowed.includes(key) && data[key] !== undefined) {
      fields.push(`${key} = $${idx}`);
      values.push(data[key]);
      idx++;
    }
  }
  if (!fields.length) return null;
  values.push(idValue);
  const sql = `UPDATE ${table} SET ${fields.join(', ')}, updated_at = NOW() WHERE ${idField} = $${idx} RETURNING *`;
  return { sql, values };
}
