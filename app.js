import express from "express";

// Import the route files. 
import usersRoutes from "./routes/users.js";
import currenciesRoutes from "./routes/currencies.js";
import countriesRoutes from "./routes/countries.js";

const app = express();

// IMPORTANT: this lets Express read JSON that Postman sends in the request body.
// Without this line, req.body would be undefined.
app.use(express.json());

// Connect each group of routes to a URL prefix.
// e.g. everything inside routes/users.js starts with /users
app.use("/users", usersRoutes);
app.use("/currencies", currenciesRoutes);
app.use("/countries", countriesRoutes);

// Error handler: if anything goes wrong in a controller (for example, saving a
// duplicate email), Express sends the error here, and we reply with JSON
// instead of crashing or sending an HTML error page.
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: err.message });
});

app.listen(3000, () => console.log("http://localhost:3000"));
