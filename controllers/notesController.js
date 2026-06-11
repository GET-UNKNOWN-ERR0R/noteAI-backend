const Note = require("../models/Note");

exports.getNotes = async (req, res) => {
    const notes = await Note.find({ user: req.user.id })
        .select("title description isPinned updatedAt createdAt")
        .sort({ isPinned: -1, updatedAt: -1 });

    res.json(notes);
};

exports.createNote = async (req, res) => {
    try {
        const note = await Note.create({
            title: req.body.title,
            description: req.body.description,
            user: req.user.id,
        });
        res.json(note);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateNote = async (req, res) => {
    try {
        const note = await Note.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            {
                title: req.body.title,
                description: req.body.description,
            },
            { returnDocument: "after" }
        );

        if (!note) return res.status(404).json({ message: "Note not found" });

        res.json(note);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteNote = async (req, res) => {
    try {
        const note = await Note.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id,
        });

        if (!note) return res.status(404).json({ message: "Note not found" });

        res.json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.togglePin = async (req, res) => {
    try {
        const note = await Note.findOne({ _id: req.params.id, user: req.user.id });
        if (!note) return res.status(404).json({ message: "Note not found" });

        note.isPinned = !note.isPinned;
        await note.save();
        res.json(note);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
