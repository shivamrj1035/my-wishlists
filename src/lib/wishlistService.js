import { db } from "./firebase";
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  onSnapshot, 
  doc, 
  updateDoc, 
  deleteDoc,
  serverTimestamp 
} from "firebase/firestore";

export const createWishlist = async (userId, title, visibility = 'private') => {
  return await addDoc(collection(db, "wishlists"), {
    userId,
    title,
    visibility, // 'private', 'shared', 'public'
    sharedWith: [],
    createdAt: serverTimestamp()
  });
};

export const subscribeToWishlists = (userId, callback) => {
  const q = query(collection(db, "wishlists"), where("userId", "==", userId));
  return onSnapshot(q, (snapshot) => {
    const lists = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(lists);
  });
};

export const addWishItem = async (listId, item) => {
  return await addDoc(collection(db, `wishlists/${listId}/items`), {
    ...item,
    isCompleted: false,
    createdAt: serverTimestamp()
  });
};

export const subscribeToItems = (listId, callback) => {
  const q = query(collection(db, `wishlists/${listId}/items`));
  return onSnapshot(q, (snapshot) => {
    const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(items);
  });
};

export const toggleItemStatus = async (listId, itemId, currentStatus) => {
  const itemRef = doc(db, `wishlists/${listId}/items`, itemId);
  return await updateDoc(itemRef, {
    isCompleted: !currentStatus
  });
};

export const updateWishlistVisibility = async (listId, visibility) => {
  const listRef = doc(db, "wishlists", listId);
  return await updateDoc(listRef, { visibility });
};
