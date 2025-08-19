const express = require("express");
const PatientController = require("../controllers/PatientController");

const router = express.Router();

router.post("/patients", PatientController.create);
router.get("/patients", PatientController.getAll);
router.get("/patients/:id", PatientController.getById);
router.put("/patients/:id", PatientController.update);
router.delete("/patients/:id", PatientController.delete);

module.exports = router;
