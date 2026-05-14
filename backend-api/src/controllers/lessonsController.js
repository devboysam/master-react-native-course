const { query, execute } = require('../config/db');

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function parseNumber(value) {
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

async function getLessonById(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ success: false, message: 'Invalid lesson id' });
    }

    const rows = await query('SELECT * FROM lessons WHERE id = ?', [id]);
    if (!rows.length) {
      return res.status(404).json({ success: false, message: 'Lesson not found' });
    }

    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function createLesson(req, res, next) {
  try {
    const {
      module_id,
      title,
      description,
      content,
      read_time,
      lesson_order
    } = req.body || {};

    const moduleId = parseId(module_id);
    if (!moduleId) {
      return res.status(400).json({ success: false, message: 'module_id is required' });
    }

    if (!title || String(title).trim().length === 0) {
      return res.status(400).json({ success: false, message: 'Lesson title is required' });
    }

    const moduleRows = await query('SELECT id FROM modules WHERE id = ?', [moduleId]);
    if (!moduleRows.length) {
      return res.status(400).json({ success: false, message: 'module_id is invalid' });
    }

    const readValue = read_time === undefined ? 5 : parseNumber(read_time);
    if (readValue === null) {
      return res.status(400).json({ success: false, message: 'read_time must be a number' });
    }

    const orderValue = lesson_order === undefined ? 0 : parseNumber(lesson_order);
    if (orderValue === null) {
      return res.status(400).json({ success: false, message: 'lesson_order must be a number' });
    }

    const result = await execute(
      'INSERT INTO lessons (module_id, title, description, content, read_time, lesson_order) VALUES (?, ?, ?, ?, ?, ?)',
      [
        moduleId,
        title,
        description || null,
        content || null,
        readValue,
        orderValue
      ]
    );

    const rows = await query('SELECT * FROM lessons WHERE id = ?', [result.insertId]);
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function updateLesson(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ success: false, message: 'Invalid lesson id' });
    }

    const existing = await query('SELECT * FROM lessons WHERE id = ?', [id]);
    if (!existing.length) {
      return res.status(404).json({ success: false, message: 'Lesson not found' });
    }

    const {
      module_id,
      title,
      description,
      content,
      read_time,
      lesson_order
    } = req.body || {};

    const fields = [];
    const params = [];

    if (module_id !== undefined) {
      const moduleId = parseId(module_id);
      if (!moduleId) {
        return res.status(400).json({ success: false, message: 'module_id must be a number' });
      }
      const moduleRows = await query('SELECT id FROM modules WHERE id = ?', [moduleId]);
      if (!moduleRows.length) {
        return res.status(400).json({ success: false, message: 'module_id is invalid' });
      }
      fields.push('module_id = ?');
      params.push(moduleId);
    }

    if (title !== undefined) {
      if (!title || String(title).trim().length === 0) {
        return res.status(400).json({ success: false, message: 'Lesson title is required' });
      }
      fields.push('title = ?');
      params.push(title);
    }

    if (description !== undefined) {
      fields.push('description = ?');
      params.push(description || null);
    }

    if (content !== undefined) {
      fields.push('content = ?');
      params.push(content || null);
    }

    if (read_time !== undefined) {
      const readValue = parseNumber(read_time);
      if (readValue === null) {
        return res.status(400).json({ success: false, message: 'read_time must be a number' });
      }
      fields.push('read_time = ?');
      params.push(readValue);
    }

    if (lesson_order !== undefined) {
      const orderValue = parseNumber(lesson_order);
      if (orderValue === null) {
        return res.status(400).json({ success: false, message: 'lesson_order must be a number' });
      }
      fields.push('lesson_order = ?');
      params.push(orderValue);
    }

    if (!fields.length) {
      return res.status(400).json({ success: false, message: 'No lesson fields provided' });
    }

    params.push(id);
    await execute(`UPDATE lessons SET ${fields.join(', ')} WHERE id = ?`, params);

    const rows = await query('SELECT * FROM lessons WHERE id = ?', [id]);
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function deleteLesson(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ success: false, message: 'Invalid lesson id' });
    }

    const result = await execute('DELETE FROM lessons WHERE id = ?', [id]);
    if (!result.affectedRows) {
      return res.status(404).json({ success: false, message: 'Lesson not found' });
    }

    res.json({ success: true, message: 'Lesson deleted' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getLessonById,
  createLesson,
  updateLesson,
  deleteLesson
};
