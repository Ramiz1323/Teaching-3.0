const express = require("express") // 1. initialize
const app = express(); // 2. server/app create
const port = process.env.PORT;

app.use(express.json()); //Middleware

//health
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Hello from express server",
        port
    })
})

const notes = [
    { id: 1, note: "This is Note 1" },
    { id: 2, note: "This is Note 2" }
]

//Create Notes
app.post('/notes', (req, res) => {
    const { note } = req.body;

    const newNote = {
        id: notes.length > 0 ? notes[notes.length - 1].id + 1 : 1,
        note: note.trim()
    }

    notes.push(newNote);

    res.status(201).json({
        success: true,
        notes
    })
})

//Find the Note - /notes/find/:id
app.get('/notes/find/:id', (req, res) => {
    const noteId = parseInt(req.params.id);
    const foundNote = notes.find(item => item.id === noteId);
    if (!foundNote) {
        return res.status(404).json({ error: "Note not found" });
    }

    res.status(200).json({
        foundNote
    })
})

//Complete list of notes
app.get('/notes', (req, res)=>{
    res.status(200).json(notes);
})

module.exports = app;