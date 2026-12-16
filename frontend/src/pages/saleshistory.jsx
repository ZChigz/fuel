import { useEffect, useState }
from "react";

import axios from "axios";

function SalesHistory() {

    const [sales, setSales] =
        useState([]);

    useEffect(() => {

        axios.get(
            "http://localhost:5000/sales"
        )
        .then((response) => {
            setSales(response.data);
        });

    }, []);

    return (

        <div>

            <h2>
                Sales History
            </h2>

            <table border="1">

                <thead>

                    <tr>

                        <th>Date</th>

                        <th>
                            Fuel Type
                        </th>

                        <th>
                            Quantity
                        </th>

                        <th>
                            Total
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {
                        sales.map(
                            (sale) => (
                                <tr
                                    key={
                                      sale.id
                                    }
                                >

                                    <td>
                                        {
                                          sale.date
                                        }
                                    </td>

                                    <td>
                                        {
                                          sale.fuel_type
                                        }
                                    </td>

                                    <td>
                                        {
                                          sale.quantity
                                        }
                                    </td>

                                    <td>
                                        {
                                          sale.total
                                        }
                                    </td>

                                </tr>
                            )
                        )
                    }

                </tbody>

            </table>

        </div>

    );
}

export default SalesHistory;