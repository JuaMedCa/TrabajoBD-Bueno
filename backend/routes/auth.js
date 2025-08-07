const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'clave_secreta';

// Registro
router.post('/registro', async (req, res) => {
  try {
    const { nombre, correo, contraseña, rol } = req.body;
    const usuario = new Usuario({ nombre, correo, contraseña, rol });
    await usuario.save();
    res.json({ msg: 'Usuario registrado correctamente' });
  } catch (err) {
    res.status(500).json({ error: 'Error en el registro' });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { correo, contraseña } = req.body;
  const usuario = await Usuario.findOne({ correo });

  if (!usuario || !(await bcrypt.compare(contraseña, usuario.contraseña))) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }

  const token = jwt.sign(
    { id: usuario._id, rol: usuario.rol },
    JWT_SECRET,
    { expiresIn: '1h' }
  );

  // ✅ También enviamos el nombre en la respuesta
  res.json({
    token,
    rol: usuario.rol,
    nombre: usuario.nombre
  });
});

module.exports = router;
