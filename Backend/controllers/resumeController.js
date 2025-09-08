const pool = require('../db');
const { analyzeResumePDF } = require('../services/analysisService');

exports.uploadResume = async (req, res) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ error: 'No resume uploaded' });

    const analysis = await analyzeResumePDF(file.buffer);

    const {
      name, email, phone, linkedin_url, portfolio_url, summary, work_experience,
      education, technical_skills, soft_skills, projects, certifications,
      resume_rating, improvement_areas, upskill_suggestions
    } = analysis;

    const query = `
      INSERT INTO resumes (
        file_name, name, email, phone, linkedin_url, portfolio_url, summary,
        work_experience, education, technical_skills, soft_skills, projects,
        certifications, resume_rating, improvement_areas, upskill_suggestions
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9::jsonb, $10::jsonb, $11::jsonb, $12::jsonb,
        $13::jsonb, $14, $15, $16::jsonb
      ) RETURNING *;
    `;
    const values = [
      file.originalname, name, email, phone, linkedin_url, portfolio_url, summary,
      JSON.stringify(work_experience), JSON.stringify(education),
      JSON.stringify(technical_skills), JSON.stringify(soft_skills),
      JSON.stringify(projects), JSON.stringify(certifications),
      resume_rating, improvement_areas, JSON.stringify(upskill_suggestions)
    ];

    const { rows } = await pool.query(query, values);
    return res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Resume analysis failed' });
  }
};

exports.getAllResumes = async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM resumes ORDER BY uploaded_at DESC;');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch resumes' });
  }
};

exports.getResumeById = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await pool.query('SELECT * FROM resumes WHERE id = $1;', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Resume not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch resume' });
  }
};
