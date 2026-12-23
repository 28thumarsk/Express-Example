import { db } from "../src/prisma/db.js";

// GET all currencies
// example: GET /currencies
export const getCurrencies = async (req, res) => {
  // get every currency from the table
  const currencies = await db.orm.public.Currencies.all();

  // send back the currencies
  res.json(currencies);
};

// CREATE currency(s)
// example: POST /currencies   body: { "name": "Naira", "symbol": "NGN" }
// or many: POST /currencies   body: [ { "name": "Naira", "symbol": "NGN" }, { "name": "Yuan", "symbol": "CNY" } ]
export const createCurrencies = async (req, res) => {
  const data = req.body; // data gotten from request body

  // if nothing was sent in the body, stop
  if (!data) {
    return res.status(400).json({ error: "please send some data" });
  }

  // check if i got a list of currencies [ ] or just one currency { }
  if (Array.isArray(data)) {
    // it is a list, so check that every currency in the list has a name
    for (let i = 0; i < data.length; i++) {
      if (!data[i].name) {
        return res.status(400).json({ error: "every currency needs a name" });
      }
    }

    // save all the currencies in the table
    const newCurrencies = await db.orm.public.Currencies.createAll(data);

    // send back the new currencies (201 means created)
    return res.status(201).json(newCurrencies);
  }

  // it is just one currency, so check it has a name
  if (!data.name) {
    return res.status(400).json({ error: "currency needs a name" });
  }

  // save the currency in the table
  const newCurrency = await db.orm.public.Currencies.create(data);

  // send back the new currency (201 means created)
  res.status(201).json(newCurrency);
};

// UPDATE one currency
// example: PUT /currencies/2   body: { "symbol": "EUR" }
export const updateCurrencies = async (req, res) => {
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

  if (data.symbol) {
    changes.symbol = data.symbol;
  }

  // if the box is still empty, there is nothing to update
  if (Object.keys(changes).length === 0) {
    return res.status(400).json({ error: "send name or symbol" });
  }

  // find the currency with this id and update it
  const updatedCurrency = await db.orm.public.Currencies.where({ id: id }).update(changes);

  // check if the currency exists in the table
  // (if not, prisma gives back null)
  if (updatedCurrency === null) {
    return res.status(404).json({ error: "currency not found" });
  }

  // send back the updated currency
  res.json(updatedCurrency);
};
