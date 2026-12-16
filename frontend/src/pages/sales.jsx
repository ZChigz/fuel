import { useState } from "react";
import axios from "axios";

function Sales() {

    const [fuelType, setFuelType] =
        useState("");

    const [quantity, setQuantity] =
        useState("");

    const [price, setPrice] =
        useState("");

    const handleSubmit = async () => {

        await axios.post(
            "http://localhost:5000/sales",
            {
                fuel_type: fuelType,
                quantity: Number(quantity),
                price_per_litre:
                    Number(price)
            }
        );

        alert("Sale Recorded");
    };

    return (

        <div>

            <h2>Record Sale</h2>

            <input
                placeholder="Fuel Type"
                onChange={(e) =>
                    setFuelType(e.target.value)
                }
            />

            <input
                type="number"
                placeholder="Quantity"
                onChange={(e) =>
                    setQuantity(e.target.value)
                }
            />

            <input
                type="number"
                placeholder="Price"
                onChange={(e) =>
                    setPrice(e.target.value)
                }
            />

            <button onClick={handleSubmit}>
                Record
            </button>

        </div>
    );
}

export default Sales;