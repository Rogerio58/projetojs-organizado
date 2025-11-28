const express = require('express');
const router = express.Router();
const pool = require('../../db'); // sobe duas pastas até db.js

// GET - listar registros com paginação e filtro opcional por motorista
router.get('/', async (req, res) => {
  const motoristaId = req.query.motoristaId || req.query.motorista_id;
  const limit = parseInt(req.query.limit) || 20;   // número de registros por página
  const offset = parseInt(req.query.offset) || 0; // deslocamento inicial

  try {
    let result, countResult;

    if (motoristaId) {
      // busca registros filtrados
      result = await pool.query(
        `SELECT r.*, m.nome AS nome_motorista
         FROM registros r
         JOIN motorista m ON r.motorista_id = m.id
         WHERE r.motorista_id = $1
         ORDER BY r.id ASC
         LIMIT $2 OFFSET $3`,
        [motoristaId, limit, offset]
      );

      // conta total de registros para esse motorista
      countResult = await pool.query(
        `SELECT COUNT(*) FROM registros WHERE motorista_id = $1`,
        [motoristaId]
      );
    } else {
      // busca todos os registros
      result = await pool.query(
        `SELECT r.*, m.nome AS nome_motorista
         FROM registros r
         JOIN motorista m ON r.motorista_id = m.id
         ORDER BY r.id ASC
         LIMIT $1 OFFSET $2`,
        [limit, offset]
      );

      // conta total de registros
      countResult = await pool.query(`SELECT COUNT(*) FROM registros`);
    }

    const total = parseInt(countResult.rows[0].count);
    const totalPages = Math.ceil(total / limit);

    res.json({
      total,
      totalPages,
      limit,
      offset,
      registros: result.rows
    });
  } catch (err) {
    console.error('Erro ao buscar registros:', err.message);
    res.status(500).json({ erro: 'Erro ao buscar registros.' });
  }
});

module.exports = router;