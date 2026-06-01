const mongoose = require('mongoose');

const businessSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    trim: true
  },
  descripcion: {
    type: String,
    required: true
  },
  direccion: {
    type: String,
    required: true
  },
  telefono: {
    type: String,
    required: true
  },
  categoria: {
    type: String,
    required: true,
    enum: ['alimentos', 'hardware', 'software', 'electronicos', 'celulares']
  },
  horario: {
    type: String,
    required: true
  },
  fotos: {
    type: [String],
    default: []
  },
  fecha: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model('Business', businessSchema);