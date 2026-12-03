import { db } from "../config/firebase.js";

export const getAllProducts = async () => {
  const snapshot = await db.collection("products").get();

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const getProductById = async (id) => {
  const doc = await db.collection("products").doc(id).get();

  if (!doc.exists) {
    return null;
  }

  return {
    id: doc.id,
    ...doc.data(),
  };
};

export const saveProduct = async (product) => {
  await db.collection("products").add(product);
  return docRef.id;
};

export const deleteProduct = async (id)=> {
  const docRef = db.collection("products").doc(id)
  const doc = await docRef.get()
  
  if (!doc.exists) {
    return false
  }

  await docRef.delete()
  return true
}
