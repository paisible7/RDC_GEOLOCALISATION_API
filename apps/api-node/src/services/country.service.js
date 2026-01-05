const countries = require("../../../../packages/geo-data/countries.json");

function getCountries() {

    // pour plus tard 
    /*
    const {rows} = await pool.query('SELECT id, name, code FROM country');
    return rows;
    */
  return countries;
}

module.exports = { getCountries };
