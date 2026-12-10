const router = require('express').Router();
const Tarif = require('./tarifler-model');

router.get('/:id', async (req, res, next) => {
  try {
    const tarif = await Tarif.idyeGoreTarifGetir(req.params.id);
    if (!tarif) {
      return res.status(404).json({ message: 'Tarif bulunamadı' });
    }
    res.json(tarif);
  } catch (err) {
    next(err);
  }
});

module.exports = router;