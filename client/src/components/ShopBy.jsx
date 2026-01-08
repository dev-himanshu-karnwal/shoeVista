import axios from "axios";
import { useEffect, useState } from "react";
import HorSlider from "./HorSlider";
import { topBrandsData } from "./GenInfo";

// Convert Top Brands data to products format
const bestSellersProducts = topBrandsData.map((brand, index) => ({
  _id: `bs${index + 1}`,
  img: brand.src,
  title: `${brand.name} Premium Shoes`,
  brand: brand.name,
  category: index % 2 === 0 ? "men" : "women",
  sellPrice: 8999 + (index * 500),
  mrp: `₹${(8999 + (index * 500) + 2000).toLocaleString('en-IN')}`,
  discount: 20 + index,
  rating: 4.5,
}));

const ShopBy = ({ filter, title }) => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        // If filter is bestSellers, use hardcoded products from Top Brands
        if (filter === "bestSellers") {
          if (isMounted) {
            setProducts(bestSellersProducts);
            setLoading(false);
          }
        } else {
          // Use the existing filter endpoint for other filters like topRated
          const res = await axios.get(
            `${import.meta.env.VITE_BASE_URL}/api/filter/${filter}`
          );
          if (isMounted) {
            setProducts(res.data);
            setLoading(false);
          }
        }
      } catch (err) {
        if (isMounted) {
          console.error(`Error while fetching products: ${err.message}`);
          setError(err);
          setLoading(false);
        }
      }
    };
    fetchData();
    return () => {
      isMounted = false;
    };
  }, [filter]);

  return (
    <>
      <div className="mt-10 mb-2 text-2xl">{title}</div>
      <div className="overflow-x-auto overflow-y-hidden md:max-w-full scroll-container mb-10 mx-auto relative scroll-container">
        {loading && <p>Loading...</p>}
        {error && <p>Error while fetching: {error.message}</p>}

        <div className="flex flex-nowrap space-x-4">
          {/* Ensure products is always an array */}
          {(Array.isArray(products) ? products : []).map((elem) => (
            <HorSlider
              product={elem}
              key={elem._id || elem.id} // fallback if _id is missing
              className="inline-block"
              home={true}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default ShopBy;
