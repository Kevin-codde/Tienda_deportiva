const express = require("express")
const router = express.Router();

//importar funciones de seguridad
const {verificarToken} = require('../middlewares/auth.middleware');
const {isAdmin} = require('../middlewares/rol.middleware');




const {
    getProductos,
    postProductos,
    delProductos,
    updProductos
} = require('../controllers/productos.controller');

//RUTA PUBLICA
router.get("/",getProductos);

//RUTA PROTEGIDA
router.post("/crear",verificarToken,isAdmin,postProductos);

//RUTA PROTEGIDA
router.delete("/eliminar/:id_producto",verificarToken,isAdmin,delProductos)

//RUTA PROTEGIDA
router.put("/actualizar/:id_producto",verificarToken,isAdmin,updProductos)

module.exports = router;
