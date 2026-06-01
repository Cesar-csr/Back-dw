const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  descripcion: {
    type: String,
    required: true,
    trim: true
  },
  calificacion: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  usuario_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  negocio_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Business',
    required: true
  },
  fotos: {
    type: [String],
    default: []
  }
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);