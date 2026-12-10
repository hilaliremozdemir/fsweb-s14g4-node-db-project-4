const db = require('../../data/db-config');

async function idyeGoreTarifGetir(tarif_id) {
  const rows = await db('tarifler as t')
    .leftJoin('adimlar as a', 't.tarif_id', 'a.tarif_id')
    .leftJoin('icindekiler_adimlar as ia', 'a.adim_id', 'ia.adim_id')
    .leftJoin('icindekiler as i', 'ia.icindekiler_id', 'i.icindekiler_id')
    .select(
      't.tarif_id',
      't.tarif_adi',
      't.kayit_tarihi',
      'a.adim_id',
      'a.adim_sirasi',
      'a.adim_talimati',
      'i.icindekiler_id',
      'i.icindekiler_adi',
      'ia.miktar'
    )
    .where('t.tarif_id', tarif_id)
    .orderBy('a.adim_sirasi', 'asc');

  if (rows.length === 0) {
    return null;
  }

  const tarif = {
    tarif_id: rows[0].tarif_id,
    tarif_adi: rows[0].tarif_adi,
    kayit_tarihi: rows[0].kayit_tarihi,
    adimlar: [],
  };

  for (const row of rows) {
    if (!row.adim_id) continue;

    let adim = tarif.adimlar.find((a) => a.adim_id === row.adim_id);
    if (!adim) {
      adim = {
        adim_id: row.adim_id,
        adim_sirasi: row.adim_sirasi,
        adim_talimati: row.adim_talimati,
        icindekiler: [],
      };
      tarif.adimlar.push(adim);
    }

    if (row.icindekiler_id) {
      adim.icindekiler.push({
        icindekiler_id: row.icindekiler_id,
        icindekiler_adi: row.icindekiler_adi,
        miktar: row.miktar,
      });
    }
  }

  return tarif;
}

module.exports = {
  idyeGoreTarifGetir,
};