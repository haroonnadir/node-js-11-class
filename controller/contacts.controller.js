import Contact from "../models/contacts.model.js";

/* GET ALL CONTACTS */
export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find();

    // 200 = OK (successful fetch)
    res.status(200).render("home", { contacts });
  } catch (err) {
    res.status(500).send("Error loading contacts");
  }
};

/* ADD CONTACT */
export const addContact = async (req, res) => {
  try {
    const newContact = await Contact.create(req.body);

    // 201 = Created (new resource created)
    res.status(201).redirect("");
  } catch (err) {
    res.status(500).send("Error adding contact");
  }
};

/* SHOW SINGLE CONTACT */
export const showContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    // 404 = Not Found
    if (!contact) {
      return res.status(404).send("Contact not found");
    }

    // 200 = OK
    res.status(200).render("show-contact", { contact });
  } catch (err) {
    res.status(500).send("Invalid contact ID");
  }
};

/* UPDATE CONTACT */
export const updateContact = async (req, res) => {
  try {
    const updatedContact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    // 404 = Not Found
    if (!updatedContact) {
      return res.status(404).send("Contact not found");
    }

    // 200 = OK
    res.status(200).redirect("/");
  } catch (err) {
    res.status(500).send("Error updating contact");
  }
};

/* DELETE CONTACT */
export const deleteContact = async (req, res) => {
  try {
    const deletedContact = await Contact.findByIdAndDelete(req.params.id);

    // 404 = Not Found
    if (!deletedContact) {
      return res.status(404).send("Contact not found");
    }

    // 200 = OK
    res.status(200).redirect("/");
  } catch (err) {
    res.status(500).send("Error deleting contact");
  }
};
