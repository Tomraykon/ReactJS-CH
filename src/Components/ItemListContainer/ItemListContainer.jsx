
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import { getProducts } from "../../firebase/productService";
import ItemList from "../ItemList/ItemList";
import "./ItemListContainer.css";

const categories = {
    games: "Our Games",
    consoles: "Consoles",
    accessories: "Accessories",
    peripherals: "Peripherals"
};

function ItemListContainer() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const { id } = useParams();

    const validCategory = !id || categories[id];

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            setError(null);

            if (!validCategory) {
                setProducts([]);
                setLoading(false);
                return;
            }

            try {
                let data;

                if (id) {
                    // Category Page - Filter products from Firestore
                    data = await getProducts(id);
                    setProducts(data);
                } else {
                    // Home Page - Featured Games
                    data = await getProducts();

                    const featuredGames = data
                        .filter((product) => product.category === "games")
                        .slice(-4);

                    setProducts(featuredGames);
                }
            } catch (error) {
                console.error("Error loading products:", error);
                setError("Unable to load products. Please try again.");
                setProducts([]);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [id, validCategory]);

    if (!validCategory) {
        return (
            <section className="item-list-container category-page">
                <h2 className="item-list-title">Category not found</h2>
                <p>Sorry, this category does not exist.</p>
            </section>
        );
    }

    if (loading) {
        return (
            <section className={`item-list-container ${id ? "category-page" : "home-page"}`}>
                <h2 className="item-list-title loading-message">
                    Loading products...
                </h2>
            </section>
        );
    }

    if (error) {
        return (
            <section className={`item-list-container ${id ? "category-page" : "home-page"}`}>
                <h2 className="item-list-title">Something went wrong</h2>
                <p>{error}</p>
            </section>
        );
    }

    return (
        <section className={`item-list-container ${id ? "category-page" : "home-page"}`}>

            <h2 className="item-list-title">
                {id ? categories[id] : "Featured Games"}
            </h2>

            <ItemList products={products} />

        </section>
    );
}

export default ItemListContainer;