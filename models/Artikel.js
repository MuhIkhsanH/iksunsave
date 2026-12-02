const mongoose = require('mongoose');

const artikelSchema = new mongoose.Schema({
    Judul: { type: String, default: 'Tanpa Judul', trim: true },
    Isi: { type: String, default: '' },
    Date: { type: Date, default: Date.now }
});

artikelSchema.index({ Date: -1 });

module.exports = mongoose.model('Artikel', artikelSchema, 'express');