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

<h2 className="mb-4">
Dashboard
</h2>

<div className="row">

<div className="col-md-3">
<div className="card text-white bg-primary mb-3">
<div className="card-body">
<h5>Total Stock</h5>
<h3>{dashboard.total_stock || 0}</h3>
</div>
</div>
</div>

<div className="col-md-3">
<div className="card text-white bg-success mb-3">
<div className="card-body">
<h5>Total Sales</h5>
<h3>${dashboard.total_sales || 0}</h3>
</div>
</div>
</div>

<div className="col-md-3">
<div className="card text-white bg-warning mb-3">
<div className="card-body">
<h5>Transactions</h5>
<h3>{dashboard.transaction_count || 0}</h3>
</div>
</div>
</div>

<div className="col-md-3">
<div className="card text-white bg-danger mb-3">
<div className="card-body">
<h5>Low Stock Alerts</h5>
<h3>{dashboard.low_stock?.length || 0}</h3>
</div>
</div>
</div>

</div>

</div>

)}

export default Dashboard;
