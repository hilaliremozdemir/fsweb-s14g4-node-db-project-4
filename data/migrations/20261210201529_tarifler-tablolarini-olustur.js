exports.up = function (knex) {
  return knex.schema
    .createTable('tarifler', (tbl) => {
      tbl.increments('tarif_id');
      tbl.string('tarif_adi', 128).notNullable().unique();
      tbl.timestamp('kayit_tarihi').defaultTo(knex.fn.now());
    })
    .createTable('adimlar', (tbl) => {
      tbl.increments('adim_id');
      tbl.integer('adim_sirasi').unsigned().notNullable();
      tbl.string('adim_talimati', 256).notNullable();
      tbl
        .integer('tarif_id')
        .unsigned()
        .notNullable()
        .references('tarif_id')
        .inTable('tarifler')
        .onDelete('CASCADE')
        .onUpdate('CASCADE');
    })
    .createTable('icindekiler', (tbl) => {
      tbl.increments('icindekiler_id');
      tbl.string('icindekiler_adi', 128).notNullable().unique();
    })
    .createTable('icindekiler_adimlar', (tbl) => {
      tbl.increments('icindekiler_adimlar_id');
      tbl.float('miktar').notNullable();
      tbl
        .integer('adim_id')
        .unsigned()
        .notNullable()
        .references('adim_id')
        .inTable('adimlar')
        .onDelete('CASCADE')
        .onUpdate('CASCADE');
      tbl
        .integer('icindekiler_id')
        .unsigned()
        .notNullable()
        .references('icindekiler_id')
        .inTable('icindekiler')
        .onDelete('CASCADE')
        .onUpdate('CASCADE');
    });
};

exports.down = function (knex) {
  return knex.schema
    .dropTableIfExists('icindekiler_adimlar')
    .dropTableIfExists('icindekiler')
    .dropTableIfExists('adimlar')
    .dropTableIfExists('tarifler');
};