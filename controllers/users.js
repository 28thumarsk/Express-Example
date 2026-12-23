import { db } from "../src/prisma/db.js";

// GET all users
// example: GET /users
export const getUsers = async (req, res) => {
  // get every user from the table
  const users = await db.orm.public.User.all();

  // send back the users
  res.json(users);
};

// CREATE user(s)
// one: POST /users  
// or many: POST /users
export const createUsers = async (req, res) => {
  const data = req.body; // data gotten from request body

  // if nothing was sent in the body, stop
  if (!data) {
    return res.status(400).json({ error: "please send some data" });
  }

  // check if i got a list of users [ ] or just one user { }
  if (Array.isArray(data)) {
    // it is a list, so check that every user in the list has an email
    for (let i = 0; i < data.length; i++) {
      if (!data[i].email) {
        return res.status(400).json({ error: "every user needs an email" });
      }
    }

    // save all the users in the table
    const newUsers = await db.orm.public.User.createAll(data);

    // send back the new users (201 means created)
    return res.status(201).json(newUsers);
  }

  // it is just one user, so check it has an email
  if (!data.email) {
    return res.status(400).json({ error: "user needs an email" });
  }

  // save the user in the table
  const newUser = await db.orm.public.User.create(data);

  // send back the new user (201 means created)
  res.status(201).json(newUser);
};

// UPDATE one user
// example: PUT /users/6   body: { "name": "Johnny" }
export const updateUsers = async (req, res) => {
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

  if (data.email) {
    changes.email = data.email;
  }

  if (data.name) {
    changes.name = data.name;
  }

  if (data.username) {
    changes.username = data.username;
  }

  // if the box is still empty, there is nothing to update
  if (Object.keys(changes).length === 0) {
    return res.status(400).json({ error: "send email, name or username" });
  }

  // find the user with this id and update them
  const updatedUser = await db.orm.public.User.where({ id: id }).update(changes);

  // check if the user exists in the table
  // (if not, prisma gives back null)
  if (updatedUser === null) {
    return res.status(404).json({ error: "user not found" });
  }

  // send back the updated user
  res.json(updatedUser);
};
