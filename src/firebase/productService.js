import {
  collection,
  getDocs,
  query,
  where,
  doc,
  getDoc,
} from "firebase/firestore";

import { db } from "./config";

// Get all products or filter by category
export const getProducts = async (categoryId = null) => {
  try {
    const productsRef = collection(db, "products");

    const productsQuery = categoryId
      ? query(productsRef, where("category", "==", categoryId))
      : productsRef;

    const querySnapshot = await getDocs(productsQuery);

    return querySnapshot.docs.map((document) => ({
      id: document.id,
      ...document.data(),
    }));
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

// Get a single product by ID
export const getProductById = async (productId) => {
  try {
    const productRef = doc(db, "products", String(productId));
    const productSnapshot = await getDoc(productRef);

    if (!productSnapshot.exists()) {
      throw new Error("Product not found");
    }

    return {
      id: productSnapshot.id,
      ...productSnapshot.data(),
    };
  } catch (error) {
    console.error("Error fetching product:", error);
    throw error;
  }
};