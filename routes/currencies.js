import { Router } from "express";
import { getCurrencies, createCurrencies, updateCurrencies } from "../controllers/currencies.js";

// a router holds all the routes for currencies
const router = Router();

// "/" here means "/currencies" because app.js puts this file at /currencies

router.get("/", getCurrencies); // GET /currencies → get all currencies

router.post("/", createCurrencies); // POST /currencies → create currency(s)

router.put("/:id", updateCurrencies); // PUT /currencies/2 → update the currency with id 2

export default router;
