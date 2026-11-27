// ============================================================
// DAM2 - ACCESO A DATOS
// PRÁCTICA MONGODB - TIENDA ONLINE
// ============================================================
// Nombre: Pablo Sánchez Garzón
// Fecha:
//
// Escribe debajo de cada enunciado la consulta correspondiente.
// Utiliza la chuleta de MongoDB como referencia.
// ============================================================

// BLOQUE 1. EXPLORACIÓN DE LA BASE DE DATOS
// ============================================================

// 1. Muestra todas las bases de datos disponibles.

show dbs

// 2. Selecciona la base de datos `tienda`. 

use tienda

// 3. Lista todas sus colecciones.

show collections

// 4. Averigua cuántos documentos tiene cada colección.

db.getCollectionNames().forEach(c => {
print(c + ": " + db.getCollection(c).countDocuments())
})

// 5. Muestra todos los productos registrados.

db.productos.find()

// 6. Obtén un único producto.

db.productos.findOne()

// 7. Descubre qué categorías de productos existen.

db.productos.distinct("categoria")

// 8. Muestra únicamente el nombre y el precio de todos los
// productos, sin mostrar su _id.

db.productos.find(
{},
{nombre: 1, precio: 1, _id: 0}
)

// BLOQUE 2. CONSULTAS Y FILTROS
// ============================================================

// 9. Busca todos los productos de informática.

db.productos.find({categoria: "CAT01"})

// 10. Encuentra los productos cuyo precio sea superior a 100 €.

db.productos.find({precio: {$gt: 100}})

// 11. Busca los productos que cuestan entre 50 € y 500 €,
// ambos incluidos.

db.productos.find({
    precio: {$gte: 50, $lte: 500}
})

// 12. Localiza los productos que no tienen stock.

db.productos.find({stock: 0})

// 13. Encuentra los productos con stock superior a 10 unidades
// y precio inferior a 100 €.

db.productos.find({
    stock: {$gt: 10},
    precio: {$lt: 100}
})

// 14. Busca productos pertenecientes a las categorías
// `audio` o `movil`.

db.productos.find({
    categoria: {$in: ["audio", "movil"]}
})

// 15. Encuentra los productos que no pertenecen
// a la categoría `informatica`.

db.productos.find({
    categoria: {$ne: "informatica"}
})

// 16. Busca productos que cuesten menos de 30 € o tengan
// más de 50 unidades en stock.

db.productos.find({
    $or: [
        {precio: {$lt: 30}},
        {stock: {$gt: 50}}
    ]
})

// 17. Encuentra productos cuyo precio no sea superior a 100 €.

db.productos.find({precio: {$lte: 100}})

// 18. Localiza todos los productos cuyo nombre contenga
// la palabra `móvil`, sin distinguir mayúsculas de minúsculas.

db.productos.find({nombre: {$regex: "móvil", $options: "i"}})

// BLOQUE 3. CAMPOS, TIPOS Y ORDENACIÓN
// ============================================================

// 19. Encuentra los productos que tienen el campo `descuento`.

db.productos.find({descuento: {$exists: true}})

// 20. Busca los productos que no tienen descuento definido.

db.productos.find({descuento: {$exists: false}})

// 21. Comprueba qué productos tienen el precio almacenado
// como número.

db.productos.find({precio: {$type: "double"}})

// 22. Encuentra los productos cuyo precio de venta
// sea superior a su coste.

db.productos.find({$expr: {$gt: ["$precio", "$coste"]}})

// 23. Ordena los productos del más barato al más caro.

db.productos.find().sort({precio: 1})

// 24. Obtén los tres productos más caros.

db.productos.find().sort({precio: -1}).limit(3)

// 25. Muestra los tres productos más baratos que tengan stock.

db.productos.find({stock: {$gt: 0}}).sort({precio: 1}).limit(3)

// 26. Implementa una paginación que muestre tres productos
// por página, ordenados por _id.
// Obtén las páginas 1, 2 y 3.+

db.productos.find().sort({_id: 1}).skip(0).limit(3)
db.productos.find().sort({_id: 1}).skip(3).limit(3)
db.productos.find().sort({_id: 1}).skip(6).limit(3)

// BLOQUE 4. INSERCIÓN Y ACTUALIZACIÓN
// ============================================================
// IMPORTANTE: trabaja sobre una colección de prácticas.

// 27. Inserta un producto nuevo con código, nombre, categoría,
// precio, coste, stock y etiquetas.

db.productos.insertOne({ codigo: "P999", nombre: "Mariconeitor", categoria: "CAT01", precio: 100, coste: 50, stock: 10, etiquetas: ["prueba"]})

// 28. Inserta cinco productos adicionales en una única operación.

db.productos.insertMany([
    { codigo: "P100", nombre: "Producto 1", categoria: "CAT01", precio: 50, coste: 25, stock: 20, etiquetas: ["prueba"] },
    { codigo: "P101", nombre: "Producto 2", categoria: "CAT01", precio: 60, coste: 30, stock: 15, etiquetas: ["prueba"] },
    { codigo: "P102", nombre: "Producto 3", categoria: "CAT02", precio: 70, coste: 35, stock: 10, etiquetas: ["prueba"] },
    { codigo: "P103", nombre: "Producto 4", categoria: "CAT02", precio: 80, coste: 40, stock: 5, etiquetas: ["prueba"] },
    { codigo: "P104", nombre: "Producto 5", categoria: "CAT03", precio: 90, coste: 45, stock: 8, etiquetas: ["prueba"] }
])

// 29. Cambia el precio de uno de los productos insertados.

db.productos.updateOne({codigo: "P999"}, {$set: {precio: 120}})

// 30. Incrementa en 20 unidades su stock.

db.productos.updateOne({codigo: "P999"}, {$inc: {stock: 20}})

// 31. Reduce el precio de todos los productos de una categoría
// multiplicándolo por 0.9.

db.productos.updateMany({categoria: "CAT01"}, {$mul: {precio: 0.9}})

// 32. Añade un campo `activo` con valor true
// a todos los productos.

db.productos.updateMany({}, {$set: {activo: true}})

// 33. Cambia el nombre del campo `activo` por `disponible`.

db.productos.updateMany({}, {$rename: {activo: "disponible"}})

// 34. Elimina el campo `disponible` de un producto.

db.productos.updateOne({codigo: "P999"}, {$unset: {disponible: ""}})

// 35. Realiza una operación upsert sobre un producto
// con código `P999`.
// Si existe, actualízalo; si no, insértalo.

db.productos.updateOne(
    {codigo: "P999"},
    {$set: {nombre: "Producto 999", categoria: "CAT01", precio: 100, coste: 50, stock: 10, etiquetas: ["prueba"]}},
    {upsert: true}
)

// 36. Sustituye completamente uno de los documentos de prueba,
// conservando su _id.

db.productos.replaceOne(
    {codigo: "P999"},
    {codigo: "P999", nombre: "Producto 999", categoria: "CAT01", precio: 100, coste: 50, stock: 10, etiquetas: ["prueba"]}
)

// BLOQUE 5. ELIMINACIÓN
// ============================================================

// 37. Elimina un producto concreto utilizando su código.

db.productos.deleteOne({codigo: "P999"})

// 38. Elimina todos los productos de prueba cuyo stock sea cero.

db.productos.deleteMany({stock: 0})

// 39. Crea una colección temporal, inserta varios documentos
// y vacíala sin eliminar la colección.

db.temp.insertMany([
    {nombre: "Temp 1", valor: 1},
    {nombre: "Temp 2", valor: 2},
    {nombre: "Temp 3", valor: 3}
])

// 40. Elimina completamente la colección temporal.

db.temp.deleteMany({})

// BLOQUE 6. ARRAYS Y DOCUMENTOS ANIDADOS
// ============================================================

// 41. Busca todos los productos que tengan la etiqueta `gaming`.

db.productos.find({ etiquetas: "gaming"})

// 42. Encuentra productos que tengan simultáneamente
// las etiquetas `gaming` y `oficina`.

db.productos.find({ etiquetas: { $all: ["gaming", "oficina"] } })

// 43. Busca productos que tengan exactamente dos etiquetas.

db.productos.find({ etiquetas: { $size: 2 } })

// 44. Añade una etiqueta `destacado` a un producto.

db.productos.updateOne({codigo: "P001", etiquetas: {$ne: "destacado"}}, {$push: {etiquetas: "destacado"}})

// 45. Intenta añadir de nuevo `destacado`, evitando duplicados.

db.productos.updateOne({codigo: "P001", etiquetas: {$ne: "destacado"}}, {$push: {etiquetas: "destacado"}})

// 46. Elimina la etiqueta `destacado`.

db.productos.updateOne({codigo: "P001"}, {$pull: {etiquetas: "destacado"}})

// 47. Añade varias etiquetas en una única operación.

db.productos.updateOne({codigo: "P001"}, {$push: {etiquetas: {$each: ["nuevo", "oferta", "popular"]}}})

// 48. Añade al producto P001 dos valoraciones,
// cada una con usuario y nota.

db.productos.updateOne({codigo: "P001"},
{$push: {valoraciones: {$each: [{usuario: "ana", nota: 5}, {usuario: "juan", nota: 4}]}}}
)

// 49. Busca productos con alguna valoración
// de nota igual o superior a 4.

db.productos.find({"valoraciones.nota": {$gte: 4}})

// 50. Busca productos que tengan una valoración realizada
// por `ana` con nota superior o igual a 4.
// Ambas condiciones deben cumplirse en la misma valoración.

db.productos.find({valoraciones: {$elemMatch: {usuario: "ana", nota: {$gte: 4}}}})

// 51. Modifica la nota de una valoración concreta
// dentro del array.

db.productos.updateOne(
    {codigo: "P001", "valoraciones.usuario": "ana"},
    {$set: {"valoraciones.$.nota": 5}}
)

// 52. Incrementa en una unidad las notas de todas
// las valoraciones de un producto de prueba,
// sin superar el valor máximo permitido.

db.productos.updateOne(
    {codigo: "P001"},
    {$inc: {"valoraciones.$[].nota": 1}},
)

// Bloque 7. Agregaciones (8 ejercicios)
// ============================================================

// 53. Calcula el número de productos, el precio medio y el stock total de cada categoría.
// 54. Obtén el precio máximo y mínimo de cada categoría.
// 55. Calcula el margen de beneficio de cada producto (precio - coste).
// 56. Calcula el valor total del inventario por categoría (precio × stock).
// 57. Ordena las categorías según su precio medio, de mayor a menor.
// 58. Obtén una lista de los nombres de los productos agrupados por categoría.
// 59. Descubre qué etiquetas son las más utilizadas.
// 60. Genera un informe que incluya, en una única consulta:
// - El número total de productos.
// - Las estadísticas de productos por categoría.
// - La cantidad de productos en los intervalos de precio 0–50 €, 50–200 € y 200 € o más.

// Bloque 8. Relaciones entre colecciones (4 ejercicios)
// ============================================================

// 61. Muestra cada pedido junto con los datos del cliente que lo realizó.
// 62. Obtén todos los pedidos de Ana, mostrando también la información del cliente.
// 63. Muestra cada línea de pedido junto con el nombre del producto, su precio, la cantidad solicitada y el importe total de esa línea (precio × cantidad).
// 64. Obtén los cinco clientes que más dinero han gastado en pedidos no cancelados, mostrando su nombre y el importe total gastado.

// Bloque 9. Índices y rendimiento (3 ejercicios)
// ============================================================

// 65. Consulta los índices existentes en productos. Ejecuta una búsqueda por categoría y examina su plan de ejecución utilizando explain("executionStats").
// 66. Crea un índice compuesto sobre categoria y precio. Ejecuta una consulta que filtre por categoría y ordene por precio. Compara el plan de ejecución antes y después de crear el índice.
// 67. Crea un índice único sobre codigo e intenta insertar un producto con un código duplicado. Explica qué ocurre.

// Bloque 10. Validación de documentos (3 ejercicios)
// ============================================================

// 68. Crea una colección usuarios con las siguientes reglas de validación:
// - nombre: obligatorio y de tipo texto.
// - email: obligatorio y de tipo texto.
// - edad: número entre 0 y 120.
// - rol: únicamente puede ser alumno o profesor.
// 69. Comprueba las reglas de validación:
// - Intenta insertar un usuario sin email.
// - Intenta insertar un usuario con edad fuera del intervalo permitido.
// - Intenta insertar un usuario con un rol no permitido.
// - Inserta un usuario válido.
// - Comprueba qué operaciones se han realizado correctamente y cuáles han fallado.
// 70. Modifica la validación mediante collMod para añadir el campo obligatorio activo de tipo booleano. Comprueba que la nueva restricción funciona.