// const router = require("express").Router();
// const auth = require("../middleware/authmiddleware");
// const { summarize } = require("../controllers/aiController");

// router.post("/summarize", auth, summarize);





// module.exports = router;


const router = require("express").Router();
const auth = require("../middleware/authmiddleware");

const {
    summarize,
    generateTitle,
    fixGrammar,
    translate
} = require("../controllers/aiController");

router.post("/summarize", auth, summarize);
router.post("/generate-title", auth, generateTitle);
router.post("/grammar", auth, fixGrammar);
router.post("/translate", auth, translate);

module.exports = router;