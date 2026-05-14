const { query, execute } = require('../config/db');

const HEX_COLOR_RE = /^#[0-9A-Fa-f]{6}$/;

function isValidHexColor(value) {
  return HEX_COLOR_RE.test(value);
}

function isValidUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch (err) {
    return false;
  }
}

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function parseNumber(value) {
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

function normalizePrerequisites(value) {
  if (Array.isArray(value)) {
    return value.join(', ');
  }
  if (value === undefined || value === null) {
    return null;
  }
  return String(value);
}

async function getModules(req, res, next) {
  try {
    const rows = await query('SELECT * FROM modules ORDER BY order_index ASC, id ASC');
    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
}

async function getModuleById(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ success: false, message: 'Invalid module id' });
    }

    const rows = await query('SELECT * FROM modules WHERE id = ?', [id]);
    if (!rows.length) {
      return res.status(404).json({ success: false, message: 'Module not found' });
    }

    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function getModuleLessons(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ success: false, message: 'Invalid module id' });
    }

    const moduleRows = await query('SELECT id FROM modules WHERE id = ?', [id]);
    if (!moduleRows.length) {
      return res.status(404).json({ success: false, message: 'Module not found' });
    }

    const lessons = await query(
      'SELECT * FROM lessons WHERE module_id = ? ORDER BY lesson_order ASC, id ASC',
      [id]
    );

    res.json({ success: true, data: lessons });
  } catch (err) {
    next(err);
  }
}

async function createModule(req, res, next) {
  try {
    const {
      title,
      description,
      prerequisites,
      icon,
      image_url,
      background_color,
      order_index
    } = req.body || {};

    if (!title || String(title).trim().length === 0) {
      return res.status(400).json({ success: false, message: 'Module title is required' });
    }

    if (background_color && !isValidHexColor(background_color)) {
      return res.status(400).json({ success: false, message: 'background_color must be a 6-digit hex value' });
    }

    if (image_url && !isValidUrl(image_url)) {
      return res.status(400).json({ success: false, message: 'image_url must be a valid http or https URL' });
    }

    const orderValue = order_index === undefined ? 0 : parseNumber(order_index);
    if (orderValue === null) {
      return res.status(400).json({ success: false, message: 'order_index must be a number' });
    }

    const result = await execute(
      'INSERT INTO modules (title, description, prerequisites, icon, image_url, background_color, order_index) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [
        title,
        description || null,
        normalizePrerequisites(prerequisites),
        icon || 'book',
        image_url || null,
        background_color || '#EAF2FF',
        orderValue
      ]
    );

    const rows = await query('SELECT * FROM modules WHERE id = ?', [result.insertId]);
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function updateModule(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ success: false, message: 'Invalid module id' });
    }

    const existing = await query('SELECT * FROM modules WHERE id = ?', [id]);
    if (!existing.length) {
      return res.status(404).json({ success: false, message: 'Module not found' });
    }

    const {
      title,
      description,
      prerequisites,
      icon,
      image_url,
      background_color,
      order_index
    } = req.body || {};

    const fields = [];
    const params = [];

    if (title !== undefined) {
      if (!title || String(title).trim().length === 0) {
        return res.status(400).json({ success: false, message: 'Module title is required' });
      }
      fields.push('title = ?');
      params.push(title);
    }

    if (description !== undefined) {
      fields.push('description = ?');
      params.push(description || null);
    }

    if (prerequisites !== undefined) {
      fields.push('prerequisites = ?');
      params.push(normalizePrerequisites(prerequisites));
    }

    if (icon !== undefined) {
      fields.push('icon = ?');
      params.push(icon || 'book');
    }

    if (image_url !== undefined) {
      if (image_url && !isValidUrl(image_url)) {
        return res.status(400).json({ success: false, message: 'image_url must be a valid http or https URL' });
      }
      fields.push('image_url = ?');
      params.push(image_url || null);
    }

    if (background_color !== undefined) {
      if (background_color && !isValidHexColor(background_color)) {
        return res.status(400).json({ success: false, message: 'background_color must be a 6-digit hex value' });
      }
      fields.push('background_color = ?');
      params.push(background_color || '#EAF2FF');
    }

    if (order_index !== undefined) {
      const orderValue = parseNumber(order_index);
      if (orderValue === null) {
        return res.status(400).json({ success: false, message: 'order_index must be a number' });
      }
      fields.push('order_index = ?');
      params.push(orderValue);
    }

    if (!fields.length) {
      return res.status(400).json({ success: false, message: 'No module fields provided' });
    }

    params.push(id);
    await execute(`UPDATE modules SET ${fields.join(', ')} WHERE id = ?`, params);

    const rows = await query('SELECT * FROM modules WHERE id = ?', [id]);
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function deleteModule(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ success: false, message: 'Invalid module id' });
    }

    const result = await execute('DELETE FROM modules WHERE id = ?', [id]);
    if (!result.affectedRows) {
      return res.status(404).json({ success: false, message: 'Module not found' });
    }

    res.json({ success: true, message: 'Module deleted' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getModules,
  getModuleById,
  getModuleLessons,
  createModule,
  updateModule,
  deleteModule
};
