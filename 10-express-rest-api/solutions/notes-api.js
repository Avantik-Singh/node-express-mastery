const express = require('express');

function createApp() {
  const app = express();
  app.use(express.json());

  let notes = [];
  let nextId = 1;

  const findNote = (id) => notes.find((n) => n.id === id);

  app.get('/notes', (req, res) => {
    res.json(notes);
  });

  app.get('/notes/:id', (req, res) => {
    const note = findNote(Number(req.params.id));
    if (!note) return res.status(404).json({ error: 'Note not found' });
    res.json(note);
  });

  app.post('/notes', (req, res) => {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'text is required' });
    const note = { id: nextId++, text };
    notes.push(note);
    res.status(201).json(note);
  });

  app.put('/notes/:id', (req, res) => {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'text is required' });
    const note = findNote(Number(req.params.id));
    if (!note) return res.status(404).json({ error: 'Note not found' });
    note.text = text;
    res.json(note);
  });

  app.delete('/notes/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!findNote(id)) return res.status(404).json({ error: 'Note not found' });
    notes = notes.filter((n) => n.id !== id);
    res.status(204).end();
  });

  return app;
}

module.exports = { createApp };
