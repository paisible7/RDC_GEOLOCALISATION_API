const express = require("express");
const router = express.Router();
const { getCountries } = require("../services/country.service");

router.get("/", (req, res) => {
  res.json(getCountries());
});

module.exports = router;
