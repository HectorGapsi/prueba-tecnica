import { ProductGrid } from "./components/ProductGrid";
import { getProducts } from "./service/product";

export default async function Home(){

    const products = await getProducts();

    return(
        <main className="min-h-screen bg-gray-100 px-4 py-8 sm:px8">
            <div className="mx-auto max-w-7x1">
                <ProductGrid products={products} />
            </div>
        </main>
    );
}