import { Product } from "../types/product";

const API_URL = "https://fakestoreapi.com/products";

//Obtener productos
export async function getProducts(): Promise<Product[]>{
    const res = await fetch(API_URL);

    if(!res.ok){
        throw new Error("Error al buscar productos");
    }

    return res.json();
}


export async function getProductById(id:string): Promise<Product> {
   const res = await fetch(`${API_URL}/`+id);

    if(!res.ok){
        throw new Error("Error al buscar el producto");
    }

    return res.json();    
}