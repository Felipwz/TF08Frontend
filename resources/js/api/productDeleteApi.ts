import axios from "axios";
import catchError from "../services/catchError";

export default async function productDeleteApi(productId: number) {
    try {
        const { data } = await axios.delete(`http://localhost:8080/api/products/${productId}`);
        return { success: true, data };
    } catch (error) {
        return catchError(error);
    }
}