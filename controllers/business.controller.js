const Business = require('../models/business');
const Review = require('../models/review');

const getAll = async (req, res) => {
  try {
    const negocios = await Business.find();

    const negociosConDatos = await Promise.all(
      negocios.map(async (negocio) => {
        const resenas = await Review.aggregate([
          { $match: { negocio_id: negocio._id } },
          {
            $group: {
              _id: null,
              calificacionPromedio: { $avg: '$calificacion' },
              cantidadResenas: { $sum: 1 }
            }
          }
        ]);

        return {
          ...negocio.toObject(),
          calificacion: resenas[0] ? parseFloat(resenas[0].calificacionPromedio.toFixed(1)) : 0,
          cantidadResenas: resenas[0] ? resenas[0].cantidadResenas : 0
        };
      })
    );

    res.status(200).json(negociosConDatos);
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error });
  }
};

const getById = async (req, res) => {
  try {
    const negocio = await Business.findById(req.params.id);

    if (!negocio) {
      return res.status(404).json({ message: 'Negocio no encontrado' });
    }

    const resenas = await Review.aggregate([
      { $match: { negocio_id: negocio._id } },
      {
        $group: {
          _id: null,
          calificacionPromedio: { $avg: '$calificacion' },
          cantidadResenas: { $sum: 1 }
        }
      }
    ]);

    const resenasList = await Review.find({ negocio_id: req.params.id })
      .populate('usuario_id', 'username fotoPerfil');

    res.status(200).json({
      ...negocio.toObject(),
      calificacion: resenas[0] ? parseFloat(resenas[0].calificacionPromedio.toFixed(1)) : 0,
      cantidadResenas: resenas[0] ? resenas[0].cantidadResenas : 0,
      resenas: resenasList
    });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error });
  }
};

module.exports = { getAll, getById };