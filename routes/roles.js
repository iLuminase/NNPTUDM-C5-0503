var express = require("express");
var router = express.Router();
let { dataRole, dataUser } = require("../utils/data2");

// GET all roles
router.get("/", function (req, res, next) {
  res.send(dataRole);
});

// GET role by ID
router.get("/:id", function (req, res, next) {
  let id = req.params.id;
  let result = dataRole.filter((e) => e.id == id);
  if (result.length) {
    res.send(result[0]);
  } else {
    res.status(404).send({ message: "ROLE NOT FOUND" });
  }
});

// GET users by role ID
router.get("/:id/users", function (req, res, next) {
  let id = req.params.id;
  let roleExists = dataRole.filter((e) => e.id == id);
  if (roleExists.length) {
    let result = dataUser.filter((u) => u.role.id == id);
    res.send(result);
  } else {
    res.status(404).send({ message: "ROLE NOT FOUND" });
  }
});

// CREATE role
router.post("/", function (req, res) {
  let maxId = Math.max(...dataRole.map((r) => parseInt(r.id.substring(1))));
  let newRole = {
    id: "r" + (maxId + 1),
    name: req.body.name,
    description: req.body.description,
    creationAt: new Date(Date.now()).toISOString(),
    updatedAt: new Date(Date.now()).toISOString(),
  };
  dataRole.push(newRole);
  res.send(newRole);
});

// UPDATE role
router.put("/:id", function (req, res) {
  let id = req.params.id;
  let result = dataRole.filter((e) => e.id == id);
  if (result.length) {
    result = result[0];
    if (req.body.name) result.name = req.body.name;
    if (req.body.description) result.description = req.body.description;
    result.updatedAt = new Date(Date.now()).toISOString();
    res.send(result);
  } else {
    res.status(404).send({ message: "ROLE NOT FOUND" });
  }
});

// DELETE role
router.delete("/:id", function (req, res) {
  let id = req.params.id;
  let index = dataRole.findIndex((e) => e.id == id);
  if (index !== -1) {
    let deleted = dataRole.splice(index, 1);
    res.send(deleted[0]);
  } else {
    res.status(404).send({ message: "ROLE NOT FOUND" });
  }
});

module.exports = router;
