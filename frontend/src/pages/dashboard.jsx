import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

    const [dashboard, setDashboard] = useState({});

    useEffect(() => {

        axios
            .get("http://localhost:5000/dashboard")
            .then((response) => {
                setDashboard(response.data);
            });

    }, []);

    return (

        <div>

            <h2>Dashboard</h2>

            <p>
                Total Stock:
                {dashboard.total_stock}
            </p>

            <p>
                Total Sales:
                ${dashboard.total_sales}
            </p>

            <p>
                Transactions:
                {dashboard.transaction_count}
            </p>

            <p>
                Low Stock:
                {
                    dashboard.low_stock?.length
                }
            </p>

        </div>

    );
}

export default Dashboard;