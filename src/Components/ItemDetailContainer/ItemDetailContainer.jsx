
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

import { getProductById } from "../../firebase/productService";
import ItemDetail from "../ItemDetail/ItemDetail";
import "./ItemDetailContainer.css";

function ItemDetailContainer() {
    const { productId } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            setError(null);
            setProduct(null);

            try {
                const response = await getProductById(productId);
                setProduct(response);
            } catch (error) {
                console.error("Error loading product:", error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [productId]);

    if (loading) {
        return (
            <p className="ItemDetailContainer-Message">
                Loading product...
            </p>
        );
    }

    if (error) {
        return (
            <p className="ItemDetailContainer-Message">
                {error}
            </p>
        );
    }

    return (
        <div className="ItemDetailContainer">
            <ItemDetail product={product} />
        </div>
    );
}

export default ItemDetailContainer;