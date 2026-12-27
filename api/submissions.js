const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: false } : undefined,
  max: 3,
  idleTimeoutMillis: 20000,
  connectionTimeoutMillis: 5000
});

const styles = ["visual", "auditori", "kinestetik"];

function getResultStyle(answers) {
  const scores = { visual: 0, auditori: 0, kinestetik: 0 };
  answers.forEach(style => {
    scores[style]++;
  });

  return styles.reduce((winner, style) => (
    scores[style] > scores[winner] ? style : winner
  ), styles[0]);
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Metode tidak diizinkan." });
  }

  const body = req.body;
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const answers = body?.answers;

  if (
    body?.consent !== true ||
    name.length < 1 ||
    name.length > 100 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !Array.isArray(answers) ||
    answers.length !== 8 ||
    answers.some(answer => !styles.includes(answer))
  ) {
    return res.status(400).json({ error: "Data kuis tidak valid." });
  }

  const style = getResultStyle(answers);
  if (body.style !== style) {
    return res.status(400).json({ error: "Hasil kuis tidak sesuai dengan jawaban." });
  }

  if (!process.env.DATABASE_URL) {
    return res.status(503).json({ error: "Database belum dikonfigurasi." });
  }

  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS quiz_submissions (
        id BIGSERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(254) NOT NULL,
        result_style VARCHAR(20) NOT NULL CHECK (result_style IN ('visual', 'auditori', 'kinestetik')),
        answers JSONB NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    await pool.query(
      `INSERT INTO quiz_submissions (name, email, result_style, answers)
       VALUES ($1, $2, $3, $4::jsonb)`,
      [name, email, style, JSON.stringify(answers)]
    );

    return res.status(201).json({ ok: true });
  } catch (error) {
    console.error("Unable to save quiz submission:", error);
    return res.status(500).json({ error: "Hasil kuis gagal disimpan." });
  }
};
