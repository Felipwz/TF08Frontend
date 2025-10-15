import axios from "axios";
import catchError from "../services/catchError";
import { ProductModel } from "../app.types";

export type ProductCreateData = {
    name: string;
    price_times_thousand: number;
};

export default async function productCreateApi(productData: ProductCreateData) {
    try {
        const { data } = await axios.post<ProductModel>(`http://localhost:8080/api/products`, productData);
        return data;
    } catch (error) {
        return catchError(error);
    }
}