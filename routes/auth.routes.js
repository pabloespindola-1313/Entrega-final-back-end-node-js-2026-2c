import { Router } from "express";
import jwt from "jsonwebtoken";

const router = Router();

router.post("/login", (req, res) => {
  const { usuario, password } = req.body;
  if (usuario !== "admin" || password !== "123456") {
    return res.status(401).json({
      mensaje: "Credenciales incorrectas",
    });
  }
  const token = jwt.sign({ usuario: usuario }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
  res.json({
    mensaje: "Login exitoso",
    usuario: usuario,
    token: token
  });
});

export default router;
