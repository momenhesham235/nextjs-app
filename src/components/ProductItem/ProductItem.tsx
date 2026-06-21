import Image from "next/image";
import type { Product } from "@/types/product.type";

interface ProductItemProps {
  product: Product;
}

const ProductItem = ({ product }: ProductItemProps) => {
  return (
    <div key={product.id} className="bg-white rounded-lg shadow-md p-4">
      <Image
        src={product.images[0]}
        alt={product.title}
        width={400}
        height={300}
        className="w-full h-48 object-cover rounded-md mb-4"
      />
      <h2 className="text-xl font-semibold mb-2">{product.title}</h2>
      <p className="text-gray-600 mb-2">{product.description}</p>
      <p className="text-gray-800 font-bold mb-2">${product.price}</p>
      <p
        className={`text-sm font-medium ${
          product.availabilityStatus === "In Stock"
            ? "text-green-600"
            : "text-red-600"
        }`}
      >
        {product.availabilityStatus}
      </p>
    </div>
  );
};

export default ProductItem;
