exports.seed = async function (knex) {
  await knex('icindekiler_adimlar').truncate();
  await knex('icindekiler').truncate();
  await knex('adimlar').truncate();
  await knex('tarifler').truncate();

  await knex('tarifler').insert([
    { tarif_adi: 'Spagetti Bolonez' },
  ]);

  await knex('adimlar').insert([
    {
      adim_sirasi: 1,
      adim_talimati: 'Büyük bir tencereyi orta ateşe koyun',
      tarif_id: 1,
    },
    {
      adim_sirasi: 2,
      adim_talimati: '1 yemek kaşığı zeytinyağı ekleyin',
      tarif_id: 1,
    },
  ]);

  await knex('icindekiler').insert([
    { icindekiler_adi: 'zeytinyağı' },
  ]);

  await knex('icindekiler_adimlar').insert([
    { adim_id: 2, icindekiler_id: 1, miktar: 0.014 },
  ]);
};