const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();
const noteModel = require("./models/note.model");

app.use(express.json());
app.use(cors());
app.use(express.static("./public"))




// Post API

app.post("/api/notes",async(req,res)=>{
    const {title,description} = req.body;
    const note = await noteModel.create({
        title,description
    })
    res.status(201).json({
        message: "Note Created successfully.",
        note
    })
})

// Get API

app.get("/api/notes",async(req,res)=>{
    const note = await noteModel.find();
    res.status(200).json({
        message: "Fetched all notes",
        note
    })
})

// Delete API

app.delete("/api/notes/:id",async(req,res)=>{
    const idx = req.params.id;
    const deletedNote = await noteModel.findByIdAndDelete(idx);
    res.status(200).json({
        message: "Note Deleted Successfully",
        deletedNote
    })
})

// Patch API

app.patch("/api/notes/:id",async(req,res)=>{
    const id = req.params.id;
    const {description} = req.body;
    const updatedNote = await noteModel.findByIdAndUpdate(id,{
        description: description
    });
    res.status(200).json({
        message: "Note updated successfully.",
        updatedNote
    })
})

app.use("*name",(req,res)=>{
    res.sendFile(path.join(__dirname,"..","/public/index.html"));
})

module.exports = app;