const countries = require("../../../../packages/geo-data/countries.json");

function getCountries() {
  return countries;
}

module.exports = { getCountries };
