import Dashboard from "./pages/dashboard";
import StockManagement from "./pages/stockmanagement";
import Sales from "./pages/sales";
import SalesHistory from "./pages/saleshistory";

function App() {

    return (

        <div>

            <h1>
                Fuel Station
                Management System
            </h1>

            <Dashboard />

            <hr />

            <StockManagement />

            <hr />

            <Sales />

            <hr />

            <SalesHistory />

        </div>

    );
}

export default App;