const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '123456', 
  database: 'agencia_camilo'      
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Solo buscamos por email y password
  const query = 'SELECT * FROM usuarios WHERE email = ? AND password = ?';

  db.query(query, [email, password], (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Error en el servidor' });
    }

    if (result.length > 0) {
  
      res.json({ 
        message: 'success', 
        usuario: result[0].email 
      });
    } else {
      res.status(401).json({ message: 'error' });
    }
  });
});


app.post('/registrar-cliente', (req, res) => {
  console.log("Datos recibidos del formulario:", req.body);

  const { nombre, apellido, cedula, email, telefono, sexo, direccion, fecha_nacimiento, estado_civil, nacionalidad } = req.body;

  const query = 'INSERT INTO clientes (nombre, apellido, cedula, email, telefono, sexo, direccion, fecha_nacimiento, estado_civil, nacionalidad) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';

  db.query(query, [nombre, apellido, cedula, email, telefono, sexo, direccion, fecha_nacimiento, estado_civil, nacionalidad], (err, result) => {
    if (err) {
      console.error("ERROR AL INSERTAR:", err);
      return res.status(500).json(err);
    }
    res.json({ message: 'success' });
  });
});

app.listen(3000, () => console.log('Backend corriendo en puerto 3000'));