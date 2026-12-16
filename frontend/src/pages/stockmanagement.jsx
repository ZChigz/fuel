import { useState } from "react";
import axios from "axios";

function StockManagement() {

    const [fuelType, setFuelType] = useState("");

    const [quantity, setQuantity] = useState("");

    const handleSubmit = async () => {

        await axios.post(
            "http://localhost:5000/stock",
            {
                fuel_type: fuelType,
                quantity: Number(quantity)
            }
        );

        alert("Stock Added");
    };

    return (

        <div>

            <h2>Add Fuel Stock</h2>

            <input
                placeholder="Fuel Type"
                onChange={(e) =>
                    setFuelType(e.target.value)
                }
            />

            <input
                placeholder="Quantity"
                type="number"
                onChange={(e) =>
                    setQuantity(e.target.value)
                }
            />

            <button onClick={handleSubmit}>
                Add
            </button>

        </div>

    );
}

export default StockManagement;