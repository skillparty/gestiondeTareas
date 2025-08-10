import { body, param, query } from 'express-validator';

export const authValidators = {
  register: [
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
    body('name').isLength({ min: 1 })
  ],
  login: [
    body('email').isEmail(),
    body('password').notEmpty()
  ]
};

export const categoryValidators = {
  create: [body('name').isLength({ min: 1 }), body('color').optional().matches(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/), body('icon').optional().isLength({ max: 50 })],
  update: [param('id').isUUID(), body('name').optional().isLength({ min: 1 }), body('color').optional().matches(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/), body('icon').optional().isLength({ max: 50 })]
};

export const taskValidators = {
  create: [
    body('title').isLength({ min: 1 }),
    body('description').optional().isString(),
    body('status').optional().isIn(['pending', 'in_progress', 'completed', 'cancelled']),
    body('priority').optional().isIn(['low', 'medium', 'high', 'urgent']),
    body('due_date').optional().isISO8601().toDate(),
    body('category_id').optional().isUUID()
  ],
  update: [
    param('id').isUUID(),
    body('title').optional().isLength({ min: 1 }),
    body('description').optional().isString(),
    body('status').optional().isIn(['pending', 'in_progress', 'completed', 'cancelled']),
    body('priority').optional().isIn(['low', 'medium', 'high', 'urgent']),
    body('due_date').optional().isISO8601().toDate(),
    body('category_id').optional().isUUID()
  ],
  idParam: [param('id').isUUID()],
  list: [
    query('status').optional().isIn(['pending', 'in_progress', 'completed', 'cancelled']),
    query('priority').optional().isIn(['low', 'medium', 'high', 'urgent']),
    query('category').optional().isUUID(),
    query('search').optional().isString(),
    query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
    query('offset').optional().isInt({ min: 0 }).toInt(),
    query('sortBy').optional().isIn(['created_at', 'due_date', 'priority', 'title']),
    query('sortDir').optional().isIn(['asc', 'desc'])
  ]
};
