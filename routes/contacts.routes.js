import express from "express";
import {
  getContacts,
  addContact,
  showContact,
  updateContact,
  deleteContact,
} from "../controller/contacts.controller.js";

const router = express.Router();

/* HOME */
router.get("/", getContacts);

/* ADD CONTACT */
router.get("/add-contact", (req, res) => {
  res.render("add-contact");
});
router.post("/add-contact", addContact);

/* SHOW CONTACT */
router.get("/show-contact/:id", showContact);

/* UPDATE CONTACT */
router.get("/update-contact/:id", async (req, res) => {
  const Contact = (await import("../models/contacts.model.js")).default;
  const contact = await Contact.findById(req.params.id);
  res.render("update-contact", { contact });
});
router.post("/update-contact/:id", updateContact);

/* DELETE CONTACT */
router.get("/delete-contact/:id", deleteContact);

export default router;
