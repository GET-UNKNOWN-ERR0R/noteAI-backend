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

noteSchema.index({ user: 1, isPinned: -1, updatedAt: -1 });

module.exports = mongoose.model("Note", noteSchema);