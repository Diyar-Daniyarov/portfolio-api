function validateProfile(req, res, next) {
    const { name, email, professional_title, bio } = req.body || {};
    const fields = [name, email, professional_title];

    for (const field of fields) {
        if (typeof field !== "string" || field.trim() === "") {
            return res.status(400).json({
                error: "Name, email and professional title are required."
            });
        }
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return res.status(400).json({ error: "Enter a valid email address." });
    }

    if (name.trim().length > 100 || email.trim().length > 150 || professional_title.trim().length > 100) {
        return res.status(400).json({
            error: "Name and title must be at most 100 characters and email at most 150."
        });
    }

    if (bio !== undefined && bio !== null && typeof bio !== "string") {
        return res.status(400).json({ error: "Bio must be a string or null." });
    }

    req.body = {
        name: name.trim(),
        email: email.trim(),
        professional_title: professional_title.trim(),
        bio
    };

    next();
}

module.exports = validateProfile;
