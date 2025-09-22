const Contact = require('../models/Contact');

exports.getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.getAll();
    res.json({ success: true, data: contacts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getContactById = async (req, res) => {
  try {
    const { id } = req.params;
    const contact = await Contact.getById(id);
    
    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }
    
    res.json({ success: true, data: contact });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createContact = async (req, res) => {
  try {
    const contact = req.body;
    const contactId = await Contact.create(contact);
    
    // Here you can add email notification or WhatsApp integration
    console.log('New contact created:', contact);
    
    res.status(201).json({ 
      success: true, 
      message: 'Contact form submitted successfully', 
      id: contactId 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateContactStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const affectedRows = await Contact.updateStatus(id, status);
    
    if (affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }
    
    res.json({ success: true, message: 'Contact status updated' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};