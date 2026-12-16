import Dashboard from "./pages/dashboard";
import StockManagement from "./pages/stockmanagement";
import Sales from "./pages/sales";
import SalesHistory from "./pages/saleshistory";

function App() {
  return (
    <div>

      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand">
            Zuva Fuel Station Management System
          </span>
        </div>
      </nav>

      <div className="container mt-4">

        <Dashboard />

        <div className="row mt-4">

          <div className="col-md-6">
            <StockManagement />
          </div>

          <div className="col-md-6">
            <Sales />
          </div>

        </div>

        <div className="mt-4">
          <SalesHistory />
        </div>

      </div>

    </div>
  );
}

export default App;