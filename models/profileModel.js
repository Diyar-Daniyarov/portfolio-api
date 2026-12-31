const pool = require("../config/db");

async function getAllProfiles(title) {
    const result = await pool.query(
        "SELECT * FROM profiles WHERE STRPOS(LOWER(professional_title), LOWER($1)) > 0 OR $1 = '' ORDER BY id",
        [title || ""]
    );

    return result.rows;
}

async function getProfileById(id) {
    const result = await pool.query("SELECT * FROM profiles WHERE id = $1", [id]);
    return result.rows[0];
}

async function createProfile(data) {
    const result = await pool.query(
        `INSERT INTO profiles (name, email, professional_title, bio)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [data.name, data.email, data.professional_title, data.bio ?? null]
    );

    return result.rows[0];
}

async function updateProfile(id, data) {
    const result = await pool.query(
        `UPDATE profiles
         SET name = $1, email = $2, professional_title = $3, bio = $4
         WHERE id = $5
         RETURNING *`,
        [data.name, data.email, data.professional_title, data.bio ?? null, id]
    );

    return result.rows[0];
}

async function deleteProfile(id) {
    const result = await pool.query("DELETE FROM profiles WHERE id = $1", [id]);
    return result.rowCount > 0;
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};
