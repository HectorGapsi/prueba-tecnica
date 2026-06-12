import Image from "next/image";
import Link from "next/link";
import { Product } from "../types/product";

interface Props {
    product: Product;
}

export function ProductCard({ product }: Props) {
    return (
        <Link
            href={`/products/${product.id}`}
            className="rounded-xl bg-white p-4 shadow-sm transition hover:shadow-md"
        >
            <div className="relative mb-4 h-48 w-full">
                <Image className="object-contain" src={product.image} alt={product.title} fill />
            </div>

            <p className="mb-1 text-sm text-gray-500 capitalize">
                {product.category}
            </p>

            <p className="text-base font-semibold text-gray-900 line-clamp-2">
                {product.title}
            </p>

            <div className="mt-3 flex items-center justify-between">
                <span className="font-bold text-gray-800">${product.price}</span>
            
                <span className="text-sm text-yellow-400">{product.rating.rate}</span>
            </div>

        </Link>
    );

}