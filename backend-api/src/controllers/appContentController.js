const { query, execute } = require('../config/db');

async function getAppContent(req, res, next) {
  try {
    const rows = await query('SELECT * FROM app_content WHERE id = 1');
    if (!rows.length) {
      return res.status(404).json({ success: false, message: 'App content not found' });
    }

    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function updateAppContent(req, res, next) {
  try {
    const {
      welcome_title,
      welcome_description,
      motivation_text,
      motivation_quote
    } = req.body || {};

    if (!welcome_title || !welcome_description || !motivation_text || !motivation_quote) {
      return res.status(400).json({
        success: false,
        message: 'welcome_title, welcome_description, motivation_text, and motivation_quote are required'
      });
    }

    await execute(
      'INSERT INTO app_content (id, welcome_title, welcome_description, motivation_text, motivation_quote) VALUES (1, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE welcome_title = VALUES(welcome_title), welcome_description = VALUES(welcome_description), motivation_text = VALUES(motivation_text), motivation_quote = VALUES(motivation_quote)',
      [welcome_title, welcome_description, motivation_text, motivation_quote]
    );

    const rows = await query('SELECT * FROM app_content WHERE id = 1');
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAppContent,
  updateAppContent
};
