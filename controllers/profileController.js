const Profile = require("../models/profileModel");

async function getProfiles(req, res) {
    const { title } = req.query;

    if (title !== undefined && typeof title !== "string") {
        return res.status(400).json({ error: "Title filter must be a string." });
    }

    const profiles = await Profile.getAllProfiles(title?.trim());

    res.json(profiles);
}

async function getProfile(req, res) {
    const id = Number(req.params.id);
    const profile = await Profile.getProfileById(id);

    if (!profile) {
        return res.status(404).json({
            error: "Profile not found"
        });
    }

    res.json(profile);
}

async function createProfile(req, res) {
    const newProfile = await Profile.createProfile(req.body);

    res.status(201).json(newProfile);
}
async function updateProfile(req, res) {
    const id = Number(req.params.id);
    const profile = await Profile.updateProfile(id, req.body);

    if (!profile) {
        return res.status(404).json({
            error: "Profile not found"
        });
    }

    res.json(profile);
}

async function deleteProfile(req, res) {
    const id = Number(req.params.id);
    const deleted = await Profile.deleteProfile(id);

    if (!deleted) {
        return res.status(404).json({
            error: "Profile not found"
        });
    }

    res.status(204).end();
}

module.exports = {
    getProfiles,
    getProfile,
    createProfile,
    updateProfile,
    deleteProfile
};
