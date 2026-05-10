const express = require("express");

const router = express.Router();

const Task = require("../models/Tasks");


// =========================
// ADD TASK
// =========================
router.post("/", async (req, res) => {

    try {

        const { text, date, time } = req.body;

        const newTask = new Task({
            text,
            date,
            time,
            completed: false
        });

        const savedTask = await newTask.save();

        res.status(201).json(savedTask);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// =========================
// UPDATE TASK STATUS
// =========================
router.put("/:id", async (req, res) => {

    try {

        const task = await Task.findById(req.params.id);

        task.completed = !task.completed;

        const updatedTask = await task.save();

        res.json(updatedTask);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// =========================
// DELETE TASK
// =========================
router.delete("/:id", async (req, res) => {

    try {

        await Task.findByIdAndDelete(req.params.id);

        res.json({
            message: "Task Deleted"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;