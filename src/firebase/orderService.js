
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

import { db } from "./config";

export const createOrder = async (orderData) => {
    const ordersRef = collection(db, "orders");

    const order = {
        ...orderData,
        createdAt: serverTimestamp(),
    };

    const docRef = await addDoc(ordersRef, order);

    return docRef.id;
};
