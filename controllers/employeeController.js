const Employee = require("../models/employeeModel");
const mongoose = require("mongoose");

/* CREATE EMPLOYEE */
exports.createEmployee = async (req, res) => {
  try {
    const employee = await Employee.create(req.body);

    res.status(201).json(employee);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


/* GET ALL EMPLOYEES */
exports.getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find();

    res.status(200).json(employees);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* GET EMPLOYEE BY ID */
exports.getEmployeeById = async (req, res) => {
  try {

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid Employee ID" });
    }

    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json(employee);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* UPDATE EMPLOYEE */
exports.updateEmployee = async (req, res) => {
  try {

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid Employee ID" });
    }

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json(employee);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* DELETE EMPLOYEE */
exports.deleteEmployee = async (req, res) => {
  try {

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid Employee ID" });
    }

    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({
      message: "Employee deleted successfully",
      employee
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* SEARCH EMPLOYEE */
exports.searchEmployee = async (req, res) => {
  try {

    const name = req.query.name;

    if (!name) {
      return res.status(400).json({ message: "Name query is required" });
    }

    const employees = await Employee.find({
      fullName: { $regex: name, $options: "i" }
    });

    res.status(200).json(employees);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};