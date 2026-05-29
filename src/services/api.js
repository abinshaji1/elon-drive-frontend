
const BASE_URL = import.meta.env.VITE_API_URL;


export const get = async (url) => {
    const res = await fetch(url);
    return res.json();
};

export const post = async (url, payload) => {
    const res = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });
    return res.json();
};

export const postFile = async (url, formData) => {
    const res = await fetch(url, {
        method: "POST",
        body: formData,
    });
    return res.json();
};

export const remove = async (url) => {
    const res = await fetch(url, {
        method: "DELETE",
    });
    return res.json();
};

export const getAllCars = () => get(`${BASE_URL}/cars/get-all-cars`);

export const fileUpload = (formData) =>
    postFile(`${BASE_URL}/cars/upload-image`, formData);

export const deleteCar = (id) => remove(`${BASE_URL}/cars/${id}`);