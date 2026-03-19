const { v4: uuidv4 } = require('uuid');
const messages = require('../models/message.model');

exports.createMessage = (req, res) => {
  const { name, description } = req.body;

  const newMessage = {
    id: uuidv4(),
    name,
    description,
    createdAt: new Date()
  };

  messages.push(newMessage);

  res.status(201).json(newMessage);
};

exports.getMessages = (req, res) => {
  res.json(messages);
};