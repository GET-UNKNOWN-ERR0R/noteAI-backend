const router = require("express").Router();
const auth = require("../middleware/authmiddleware");
const { getNotes, createNote, updateNote, deleteNote, togglePin } = require("../controllers/notesController");

router.get("/", auth, getNotes);
router.post("/", auth, createNote);
router.put("/:id", auth, updateNote);
router.delete("/:id", auth, deleteNote);
router.put("/pin/:id", auth, togglePin);

module.exports = router;