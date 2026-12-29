// Pon tus fotos en public/productos/ y asócialas por id_producto
const IMAGENES = {
   1: '/productos/camiseta_dep',
   2: '/productos/sudadera_Adidas',
   3: '/productos/botines',
   4: '/productos/gorra',
   5: '/productos/morral',
   6: '/productos/Camiseta_deportiva',
   7: '/productos/chaqueta',
   8: '/productos/pantaloneta',
   9: '/productos/medias',
   10: '/productos/camiseta3'

   
   

};
export const imagenDe = (id) => IMAGENES[id] || '/placeholder.svg';
