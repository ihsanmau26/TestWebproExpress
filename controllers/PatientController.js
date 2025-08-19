const Patient = require("../models/Patient");

class PatientController {
  static async create(req, res) {
    try {
      const { nama, umur, alamat, tanggalmasuk } = req.body;
      if (!nama) {
        return res.status(400).json({ error: "Nama is required" });
      }
      const patient = await Patient.create(nama, umur, alamat, tanggalmasuk);
      res.status(201).json(patient);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Server error" });
    }
  }

  static async getAll(req, res) {
    try {
      const patients = await Patient.findAll();
      res.json(patients);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Server error" });
    }
  }

  static async getById(req, res) {
    try {
      const patient = await Patient.findById(req.params.id);
      if (!patient) {
        return res.status(404).json({ error: "Patient not found" });
      }
      res.json(patient);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Server error" });
    }
  }

  static async update(req, res) {
    try {
      const { nama, umur, alamat, tanggalmasuk } = req.body;
      if (!nama) {
        return res.status(400).json({ error: "Nama is required" });
      }
      const patient = await Patient.update(
        req.params.id,
        nama,
        umur,
        alamat,
        tanggalmasuk
      );
      if (!patient) {
        return res.status(404).json({ error: "Patient not found" });
      }
      res.json(patient);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Server error" });
    }
  }

  static async delete(req, res) {
    try {
      const patient = await Patient.findById(req.params.id);
      if (!patient) {
        return res.status(404).json({ error: "Patient not found" });
      }

      await Patient.delete(req.params.id);

      res.json({
        message: "Patient deleted successfully",
        deletedData: patient,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Server error" });
    }
  }
}

module.exports = PatientController;
