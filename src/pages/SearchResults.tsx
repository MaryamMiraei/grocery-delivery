import { useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getRelativeProduct } from "../api/request";
import ProductCard from "../components/common/ProductCard";



const SearchResults = () => {
  const [searchParams] = useSearchParams();

  const search = searchParams.get("q")?.trim() || "";

  const {
    data: products = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["products", "search", search],
    queryFn: () => getRelativeProduct({ search }),
    enabled: Boolean(search),
  });

  return (
    <main className="min-h-screen bg-[#FAF8F3] px-4 py-8 sm:px-8">
      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#173A29]">
          Results for "{search}"
        </h1>

        {!isLoading && !isError && (
          <p className="mt-2 text-sm text-gray-500">
            {products.length} items found
          </p>
        )}
      </div>

      {/* Loading */}
      {isLoading && <p className="text-gray-500">Searching products...</p>}

      {/* Error */}
      {isError && (
        <p className="text-red-500">Something went wrong. Please try again.</p>
      )}

      {/* Empty State */}
      {!isLoading && !isError && products.length === 0 && (
        <div className="py-16 text-center">
          <h2 className="text-xl font-semibold text-gray-700">
            No products found
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Try searching with another keyword.
          </p>
        </div>
      )}

      {/* Products */}
      {!isLoading && !isError && products.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
};

export default SearchResults;
