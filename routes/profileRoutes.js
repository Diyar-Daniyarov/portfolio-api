const express = require("express");
const controller = require("../controllers/profileController");
const validateProfile = require("../middleware/validateProfile");


const router = express.Router();

router.param("id", (req, res, next, id) => {
    if (!/^\d+$/.test(id) || Number(id) < 1 || Number(id) > 2147483647) {
        return res.status(400).json({ error: "ID must be a positive integer within the supported range." });
    }

    next();
});

router.get("/", controller.getProfiles);
router.get("/:id", controller.getProfile);
router.post("/", validateProfile, controller.createProfile);
router.put("/:id", validateProfile, controller.updateProfile);
router.delete("/:id", controller.deleteProfile);

module.exports = router;
