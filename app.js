const sequelize = require('./database');
const Producto = require('./producto');

async function main() {
  await sequelize.authenticate();
  console.log('Conexion a la base de datos realizada.');

  await sequelize.sync();
  console.log('Tabla sincronizada.');

  const p1 = await Producto.create({ nombre: 'Notebook', precio: 1200.50 });
  const p2 = await Producto.create({ nombre: 'Mouse', precio: 25.99 });
  console.log(`Producto creado: ${p1.nombre} - $${p1.precio}`);
  console.log(`Producto creado: ${p2.nombre} - $${p2.precio}`);

  const todos = await Producto.findAll();
  console.log('Todos los productos:');
  todos.forEach(p => console.log(`  ID ${p.id}: ${p.nombre} - $${p.precio}`));

  const uno = await Producto.findByPk(p1.id);
  console.log(`Producto encontrado por ID: ${uno.nombre}`);

  await Producto.update({ precio: 1150.00 }, { where: { id: p1.id } });
  console.log(`Producto ID ${p1.id} actualizado.`);

  await Producto.destroy({ where: { id: p2.id } });
  console.log(`Producto ID ${p2.id} eliminado.`);

  await sequelize.close();
}

main();