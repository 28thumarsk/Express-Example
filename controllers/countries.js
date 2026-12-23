import { db } from "../src/prisma/db.js";

// GET all countries
// example: GET /countries
export const getCountries = async (req, res) => {
  // get every country from the table
  const countries = await db.orm.public.Countries.all();

  // send back the countries
  res.json(countries);
};

// CREATE country(s)
// example: POST /countries   body: { "name": "Ghana", "code": "GH", "currencySymbol": "GHS" }
// or many: POST /countries   body: [ { ... }, { ... } ]
export const createCountries = async (req, res) => {
  const data = req.body; // data gotten from request body

  // if nothing was sent in the body, stop
  if (!data) {
    return res.status(400).json({ error: "please send some data" });
  }

  // put the countries into a list
  // (if only one country was sent, i put it in a list by itself)
  let list = [];
  if (Array.isArray(data)) {
    list = data;
  } else {
    list.push(data);
  }

  // this list will hold the countries that are ready to save
  const countriesToSave = [];

  // go through each country one by one
  for (let i = 0; i < list.length; i++) {
    const country = list[i];

    // check the country has a name and a currencySymbol
    if (!country.name || !country.currencySymbol) {
      return res.status(400).json({ error: "every country needs a name and a currencySymbol" });
    }

    // find the currency using its symbol, because i need its id
    // (the countries table saves currencyId, not the symbol)
    const currency = await db.orm.public.Currencies.where({ symbol: country.currencySymbol }).first();

    // if that currency is not in the table, stop
    if (currency === null) {
      return res.status(404).json({ error: "currency not found, create it first" });
    }

    // add the country to the ready list, with the currency id
    countriesToSave.push({
      name: country.name,
      code: country.code,
      currencyId: currency.id,
    });
  }

  // save all the countries in the table
  const newCountries = await db.orm.public.Countries.createAll(countriesToSave);

  // send back the new countries (201 means created)
  res.status(201).json(newCountries);
};

// UPDATE one country
// example: PUT /countries/3   body: { "name": "Ghana", "currencySymbol": "GHS" }
export const updateCountries = async (req, res) => {
  // get the id from the url and change it from text to a number
  const id = parseInt(req.params.id);

  // if the id is not a number, stop
  if (isNaN(id)) {
    return res.status(400).json({ error: "id must be a number" });
  }

  const data = req.body; // data gotten from request body

  // if nothing was sent in the body, stop
  if (!data) {
    return res.status(400).json({ error: "please send some data" });
  }

  // put only the things i want to change inside this box
  const changes = {};

  if (data.name) {
    changes.name = data.name;
  }

  if (data.code) {
    changes.code = data.code;
  }

  // if a new currency symbol was sent, i need to find its id first
  // (the countries table saves currencyId, not the symbol)
  if (data.currencySymbol) {
    const currency = await db.orm.public.Currencies.where({ symbol: data.currencySymbol }).first();

    // if that currency is not in the table, stop
    if (currency === null) {
      return res.status(404).json({ error: "currency not found, create it first" });
    }

    changes.currencyId = currency.id;
  }

  // if the box is still empty, there is nothing to update
  if (Object.keys(changes).length === 0) {
    return res.status(400).json({ error: "send name, code or currencySymbol" });
  }

  // find the country with this id and update it
  const updatedCountry = await db.orm.public.Countries.where({ id: id }).update(changes);

  // check if the country exists in the table
  // (if not, prisma gives back null)
  if (updatedCountry === null) {
    return res.status(404).json({ error: "country not found" });
  }

  // send back the updated country
  res.json(updatedCountry);
};
