const Profile = require("../models/profileModel");

function getProfiles(req, res) {
    const profiles = Profile.getAllProfiles();

    res.json(profiles);
}

function getProfile(req, res) {
    const id = Number(req.params.id);
    const profile = Profile.getProfileById(id);

    if (!profile) {
        return res.status(404).json({
            error: "Profile not found"
        });
    }

    res.json(profile);
}

function createProfile(req, res) {
    const newProfile = Profile.createProfile(req.body);

    res.status(201).json(newProfile);
}
function updateProfile(req, res) {
    const id = Number(req.params.id);
    const profile = Profile.updateProfile(id, req.body);

    if (!profile) {
        return res.status(404).json({
            error: "Profile not found"
        });
    }

    res.json(profile);
}

function deleteProfile(req, res) {
    const id = Number(req.params.id);
    const deleted = Profile.deleteProfile(id);

    if (!deleted) {
        return res.status(404).json({
            error: "Profile not found"
        });
    }

    res.json({
        message: "Profile successfully deleted"
    });
}

module.exports = {
    getProfiles,
    getProfile,
    createProfile,
    updateProfile,
    deleteProfile
};