const pool = require('../config/db');

//get que toma solo los productos

const getProductos = async  (req,res)=>{

    try{
        var [rows] = await pool.query(
            'SELECT * FROM Productos WHERE stock_producto > 0'
        )
        res.json(rows);
    }catch(err){
        res.status(500).json({error: "Error al obtener productos"})
    }
}


const postProductos = async (req,res)=>{
    try{
        var {
           
            nombre_producto,
            descripcion_producto,
            precio_producto,
            id_usuario,
            stock_producto,
            talla_producto} = req.body;
        
        if(!nombre_producto || !descripcion_producto || !precio_producto){
            return res.status(400).json({error: "faltan campos"})
        }

           console.log(req.body);

            const [result] = 
            await pool.query(`INSERT INTO Productos(
            nombre_producto,
            descripcion_producto,
            precio_producto,
            id_usuario,
            stock_producto,
            talla_producto) VALUES (?,?,?,?,?,?)`,

            [nombre_producto,descripcion_producto,precio_producto,id_usuario,stock_producto,talla_producto]
        )

        console.log(req.body);

        res.json({message: "Producto registrado exitosamente!!"},{id: result.insertId});


    }

    catch(err){
        console.log("error encontrado: ",err);
        res.status(500).json({error: "No se pudo publicar el producto"})
    }
}

//Agregar una funcion para eliminar un producto y/o actualizar los datos de un producto
const delProductos = async (req,res)=>{
    try{
        const{
            id_producto
        } = req.params

        if(!id_producto){
            return res.status(400).json({error: "ID del producto no proporcionado"})
        }

        const qry = 'DELETE FROM Productos WHERE id_producto = ?'

        await pool.query(qry,[id_producto])

         return res.json({
            message: "Producto eliminado exitosamente!!",
            id: id_producto
        });


    }catch(err){
        // Capturamos la restricción de llave foránea de MySQL
        if (err.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({ 
                error: "No se puede eliminar el producto porque ya tiene ventas registradas." 
            });
        }
        return res.status(500).json({error: "Error al eliminar producto",err})
    }


}

const updProductos = async (req,res)=>{
    try{

        const { id_producto } = req.params;

        let {
            nombre_producto,
            descripcion_producto,
            precio_producto,
            stock_producto,
            talla_producto
        } = req.body

       const [rows] = await pool.query('SELECT * FROM Productos WHERE id_producto = ?',[id_producto]);
       
       if(rows.length === 0){ return res.status(404).json({err:"Producto no encontrado"})}

       const actualProducto = rows[0];


        nombre_producto = nombre_producto ?? actualProducto.nombre_producto
        descripcion_producto = descripcion_producto ?? actualProducto.descripcion_producto
        precio_producto = precio_producto ?? actualProducto.precio_producto
        stock_producto = stock_producto ?? actualProducto.stock_producto
        talla_producto = talla_producto ?? actualProducto.talla_producto     
        
        // Sintaxis SQL correcta usando SET
        const qry = `
            UPDATE Productos 
            SET nombre_producto = ?, 
                descripcion_producto = ?, 
                precio_producto = ?, 
                stock_producto = ?, 
                talla_producto = ? 
            WHERE id_producto = ?
        `;

        // Pasamos las 6 variables en el orden exacto de los signos de interrogación
        await pool.query(qry, [
            nombre_producto,
            descripcion_producto,
            precio_producto,
            stock_producto,
            talla_producto,
            id_producto // Corresponde al último signo de interrogación del WHERE
        ]);


         return res.json({message: "Producto actualizado exitosamente!!"});


    }catch(err){
            console.error("Error al actualizar producto:", err);
            return res.status(500).json({ error: "Error interno del servidor" });
        }
        
}



module.exports = {
    getProductos,
    postProductos,
    delProductos,
    updProductos
}