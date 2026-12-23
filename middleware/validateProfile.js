function validateProfile(req, res, next) {
    const { name, email, title, biography } = req.body || {};

    const fields = [name, email, title, biography];

    for (const field of fields) {
        if (typeof field !== "string" || field.trim() === "") {
            return res.status(400).json({
                error: "All fields must be non-empty strings"
            });
        }
    }

    next();
}

module.exports = validateProfile;