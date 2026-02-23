const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        title: String,
        description: String,
        isPinned: { type: Boolean, default: false }

    },

    { timestamps: true }
);

module.exports = mongoose.model("Note", noteSchema);