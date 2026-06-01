const Review = require('../models/review');

const getReviews = async (req, res) => {
  try {
    const resenas = await Review.find()
      .populate('usuario_id', 'username fotoPerfil')
      .populate('negocio_id', 'nombre');

    res.status(200).json(resenas);
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error });
  }
};

const getReviewById = async (req, res) => {
  try {
    const resena = await Review.findById(req.params.id)
      .populate('usuario_id', 'username fotoPerfil')
      .populate('negocio_id', 'nombre');

    if (!resena) {
      return res.status(404).json({ message: 'Reseña no encontrada' });
    }

    res.status(200).json(resena);
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error });
  }
};

const postReview = async (req, res) => {
  try {
    const { descripcion, calificacion, negocio_id, fotos } = req.body;

    const nuevaResena = new Review({
      descripcion,
      calificacion,
      negocio_id,
      usuario_id: req.user.id,
      fotos: fotos || []
    });

    await nuevaResena.save();

    res.status(201).json({ message: 'Reseña creada exitosamente', resena: nuevaResena });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error });
  }
};

const putReview = async (req, res) => {
  try {
    const resena = await Review.findById(req.params.id);

    if (!resena) {
      return res.status(404).json({ message: 'Reseña no encontrada' });
    }

    if (resena.usuario_id.toString() !== req.user.id) {
      return res.status(403).json({ message: 'No tienes permiso para editar esta reseña' });
    }

    const { descripcion, calificacion, fotos } = req.body;

    resena.descripcion = descripcion || resena.descripcion;
    resena.calificacion = calificacion || resena.calificacion;
    resena.fotos = fotos || resena.fotos;

    await resena.save();

    res.status(200).json({ message: 'Reseña actualizada exitosamente', resena });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error });
  }
};

const deleteReview = async (req, res) => {
  try {
    const resena = await Review.findById(req.params.id);

    if (!resena) {
      return res.status(404).json({ message: 'Reseña no encontrada' });
    }

    if (resena.usuario_id.toString() !== req.user.id) {
      return res.status(403).json({ message: 'No tienes permiso para eliminar esta reseña' });
    }

    await resena.deleteOne();

    res.status(200).json({ message: 'Reseña eliminada exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error });
  }
};

module.exports = { getReviews, getReviewById, postReview, putReview, deleteReview };