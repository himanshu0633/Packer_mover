const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

router.post("/", async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.status(200).send("Your details have been submitted successfully!");
  } catch (err) {
    console.error(err);
    res.status(500).send("Failed to submit form.");
  }
});

module.exports = router;
