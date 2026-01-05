const express = require("express");
const app = express();

app.use(express.json());

app.use("/api/v1/countries", require("./routes/country.routes"));

module.exports = app;
