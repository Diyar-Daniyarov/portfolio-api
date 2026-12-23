const profiles = [
    {
        id: 1,
        name: 'Diyar',
        email: 'diyar@example.com',
        title: 'Software Engineer',
        biography: 'Astana IT University student.'
    }
];

let nextId = 2;

function getAllProfiles() {
    return profiles;
}

function getProfileById(id) {
    return profiles.find(profile => profile.id === id);
}

function createProfile(data) {
    const newProfile = {
        id: nextId++,
        name: data.name,
        email: data.email,
        title: data.title,
        biography: data.biography
    };

    profiles.push(newProfile);

    return newProfile;
}

function updateProfile(id, data) {
    const profile = getProfileById(id);

    if (!profile) {
        return null;
    }

    profile.name = data.name;
    profile.email = data.email;
    profile.title = data.title;
    profile.biography = data.biography;

    return profile;
}

function deleteProfile(id) {
    const index = profiles.findIndex(
        profile => profile.id === id
    );

    if (index === -1) {
        return false;
    }

    profiles.splice(index, 1);

    return true;
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};