var express = require("express");
var router = express.Router();
let { dataUser, dataRole } = require("../utils/data2");

// GET all users
router.get("/", function (req, res, next) {
  res.send(dataUser);
});

// GET user by username
router.get("/:username", function (req, res, next) {
  let username = req.params.username;
  let result = dataUser.filter((e) => e.username == username);
  if (result.length) {
    res.send(result[0]);
  } else {
    res.status(404).send({ message: "USER NOT FOUND" });
  }
});

// GET users by role
router.get("/role/:roleId", function (req, res, next) {
  let roleId = req.params.roleId;
  let result = dataUser.filter((e) => e.role.id == roleId);
  res.send(result);
});

// CREATE user
router.post("/", function (req, res) {
  // Validate role exists - accept both roleId and role.id
  let roleId = req.body.roleId || (req.body.role && req.body.role.id);
  if (!roleId) {
    res.status(400).send({ message: "roleId is required" });
    return;
  }

  let getRole = dataRole.find((r) => r.id == roleId);
  if (!getRole) {
    res.status(404).send({ message: "ROLE NOT FOUND" });
    return;
  }

  let newUser = {
    username: req.body.username,
    password: req.body.password,
    email: req.body.email,
    fullName: req.body.fullName,
    avatarUrl: req.body.avatarUrl || "https://i.sstatic.net/l60Hf.png",
    status: req.body.status !== undefined ? req.body.status : true,
    loginCount: req.body.loginCount || 0,
    role: getRole,
    creationAt: new Date(Date.now()).toISOString(),
    updatedAt: new Date(Date.now()).toISOString(),
  };
  dataUser.push(newUser);
  res.send(newUser);
});

// UPDATE user
router.put("/:username", function (req, res) {
  let username = req.params.username;
  let result = dataUser.filter((e) => e.username == username);
  if (result.length) {
    result = result[0];

    // Nếu update role, validate role exists - accept both roleId and role.id
    let roleId = req.body.roleId || (req.body.role && req.body.role.id);
    if (roleId) {
      let getRole = dataRole.find((r) => r.id == roleId);
      if (!getRole) {
        res.status(404).send({ message: "ROLE NOT FOUND" });
        return;
      }
      result.role = getRole;
    }

    // Update fields
    if (req.body.password) result.password = req.body.password;
    if (req.body.email) result.email = req.body.email;
    if (req.body.fullName) result.fullName = req.body.fullName;
    if (req.body.avatarUrl) result.avatarUrl = req.body.avatarUrl;
    if (req.body.status !== undefined) result.status = req.body.status;
    if (req.body.loginCount !== undefined)
      result.loginCount = req.body.loginCount;

    result.updatedAt = new Date(Date.now()).toISOString();
    res.send(result);
  } else {
    res.status(404).send({ message: "USER NOT FOUND" });
  }
});

// DELETE user
router.delete("/:username", function (req, res) {
  let username = req.params.username;
  let index = dataUser.findIndex((e) => e.username == username);
  if (index !== -1) {
    let deleted = dataUser.splice(index, 1);
    res.send(deleted[0]);
  } else {
    res.status(404).send({ message: "USER NOT FOUND" });
  }
});

module.exports = router;
