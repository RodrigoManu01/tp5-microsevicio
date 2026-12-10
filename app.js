const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

// "Base de datos" local simulada
const libros = [
  { id: 1, titulo: 'Cien años de soledad', stock: 5 },
  { id: 2, titulo: 'El Aleph', stock: 0 },
  { id: 3, titulo: 'Rayuela', stock: 2 },
];

// GET /api/libros/:id -> 200 si existe y tiene stock, 404 en otro caso
app.get('/api/libros/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const libro = libros.find((l) => l.id === id);

  if (libro && libro.stock > 0) {
    return res.status(200).json(libro);
  }
  res.status(404).json({ mensaje: 'El libro no existe o no tiene stock' });
});

app.listen(PORT, () => {
  console.log(`Microservicio de catálogo escuchando en http://localhost:${PORT}`);
});
