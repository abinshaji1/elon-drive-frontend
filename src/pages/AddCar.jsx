import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ImageUploader from "../components/ImageUploader";

function AddCar() {
    const navigate = useNavigate();

    useEffect(() => {
        const auth = localStorage.getItem("elon_drive_admin_auth");
        if (auth !== "true") {
            navigate("/login");
        }
    }, [navigate]);

    return (
       <ImageUploader />
    );
}
export default AddCar;