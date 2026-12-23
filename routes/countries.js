import { Router } from "express";
import { getCountries, createCountries, updateCountries } from "../controllers/countries.js";

// a router holds all the routes for countries
const router = Router();

// "/" here means "/countries" because app.js puts this file at /countries

router.get("/", getCountries); // GET /countries → get all countries

router.post("/", createCountries); // POST /countries → create country(s)

router.put("/:id", updateCountries); // PUT /countries/3 → update the country with id 3

export default router;
