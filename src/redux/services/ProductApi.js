import { productApi } from "../../services/BaseUrl";

const baseurl = `/api/auth/v2`;

//  get all categories only
export const handlegetcategories = async () => {
    try {
        const resposne = await productApi.get(`${baseurl}/allcategories`);
        return resposne;
    }
    catch (error) {
        console.log(error.message);
    }
}

// get products based on the category
export const getproductsbycategory = async (id, page = 1, limit = 10) => {
    try {
        const response = await productApi.get(`${baseurl}/category/${id}`, {
            params: { page, limit },
        });
        return response;
    }
    catch (error) {
        console.log(error.message);
    }
}

// get single product FiInfo
export const handlegetsingleproduct = (id) => productApi.get(`${baseurl}/product/${id}`);

// get search by product name 
export const getproductsbysearch = async (search) => {
    const response = await productApi.get(`${baseurl}/allproducts`, {
        params: { search, limit: 10 },
    });
    return response;
}

// get all products 
export const handlegetallproducts = async (page = 1, limit = 10) => {
    const response = await productApi.get(`${baseurl}/allproducts`, {
        params: { page, limit },
    });
    return response;
}

// update feedback
export const updatefeedback = async ({ id, data }) => {
    try {
        const resposne = await productApi.put(`${baseurl}/feedback/${id}`, data);
        return resposne;
    }
    catch (error) {
        console.error(error.message);
    }
}

// delete feedback
export const deletefeedback = async (id) => {
    try {
        const resposne = await productApi.delete(`${baseurl}/feedback/${id}`);
        return resposne;
    }
    catch (error) {
        console.error(error.message);
    }
}