import AddToCart from "@/components/AddToCart/AddToCart";
import StarIcon from "@/components/Icons/StarIcon";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { productI } from "@/interfaces/product";
import { formatCurrency } from "@/Helpers/formatPrice";
import Image from "next/image";
import Link from "next/link";

export default async function Products() {
  const response = await fetch("https://ecommerce.routemisr.com/api/v1/products", {
    cache: "force-cache",
  });
  const { data: products }: { data: productI[] } = await response.json();

  return (
    <div className="flex flex-wrap">
      {products.map((product) => (
        <div className="p-2 w-full md:w-1/2 lg:w-1/4" key={product.id}>
          <Card className="gap-4">
            <Link href={`/products/${product.id}`}>
              <CardHeader>
                <Image
                  className="w-full h-75 object-cover"
                  src={product.imageCover}
                  alt={product.title}
                  width={200}
                  height={200}
                />
              </CardHeader>

              <CardContent>
                <span className="text-gray-500 text-xs">{product.brand.name}</span>
                <h2 className="line-clamp-1 font-bold">{product.title}</h2>
                <span className="text-gray-500 text-xs">{product.category.name}</span>

                <div className="flex -ms-1">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <span className="text-gray-500 text-sm ms-2">
                    ({product.ratingsQuantity})
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold">
                    {formatCurrency(product.price)}
                  </span>
                </div>
              </CardContent>
            </Link>

            {/* AddToCart يجيب التوكن بنفسه جوه */}
            <AddToCart productId={product.id} />
          </Card>
        </div>
      ))}
    </div>
  );
}
