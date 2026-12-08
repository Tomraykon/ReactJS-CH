import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import { getProducts } from "../../Mock/asyncMock";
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
    const { id } = useParams();

    const validCategory = !id || categories[id];

    useEffect(() => {
        setLoading(true);

        if (!validCategory) {
            setProducts([]);
            setLoading(false);
            return;
        }

        getProducts().then((data) => {
            if (id) {
                // Category Page
                const filteredProducts = data.filter(
                    (product) => product.category === id
                );

                setProducts(filteredProducts);

            } else {
                // Home Page - Featured Games
                const featuredGames = data
                    .filter((product) => product.category === "games")
                    .slice(-4);

                setProducts(featuredGames);
            }

            setLoading(false);
        });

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