const router = require("express").Router();
const {getInstruments, addInstrument} = require("../controllers/instrumentController");
router.get("/", getInstruments);
router.post("/", addInstrument);

module.exports = router;
