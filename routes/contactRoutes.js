const express = require("express");
const router = express.Router();
const { body } = require("express-validator");

const { submitContact, getContacts } = require("../controllers/contactController");

router.post(
  "/contact",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email required"),
    body("phone")
      .isLength({ min: 10, max: 10 })
      .withMessage("Phone must be exactly 10 digits"),
    body("message").notEmpty().withMessage("Message is required"),
  ],
  submitContact
);

router.get("/contact", getContacts);

module.exports = router;
