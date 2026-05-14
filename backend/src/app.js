require('dotenv').config();

const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({

  user: process.env.DB_USER,

  host: process.env.DB_HOST,

  database: process.env.DB_NAME,

  password: process.env.DB_PASSWORD,

  port: process.env.DB_PORT
});


// GET
app.get('/usuarios', async (req, res) => {

  const result = await pool.query(
    'SELECT * FROM usuarios ORDER BY id'
  );

  res.json(result.rows);
});


// POST
app.post('/usuarios', async (req, res) => {

  const { nome, email } = req.body;

  const result = await pool.query(

    'INSERT INTO usuarios (nome, email) VALUES ($1, $2) RETURNING *',

    [nome, email]
  );

  res.json(result.rows[0]);
});


// PUT
app.put('/usuarios/:id', async (req, res) => {

  const id = req.params.id;

  const { nome, email } = req.body;

  const result = await pool.query(

    'UPDATE usuarios SET nome=$1, email=$2 WHERE id=$3 RETURNING *',

    [nome, email, id]
  );

  res.json(result.rows[0]);
});


// DELETE
app.delete('/usuarios/:id', async (req, res) => {

  const id = req.params.id;

  await pool.query(
    'DELETE FROM usuarios WHERE id=$1',
    [id]
  );

  res.json({
    mensagem: 'Usuario removido'
  });
});


app.listen(3000, () => {

  console.log('API rodando na porta 3000 🚀');
});
