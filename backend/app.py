from flask import Flask
from flask_cors import CORS
from routes.stock import stock_bp
from routes.sales import sales_bp
from routes.dashboard import dashboard_bp
import os

from models import db

app = Flask(__name__)

CORS(app)

app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv(
    "DATABASE_URL",
    "postgresql://postgres:1234@localhost:5432/fuel_management"
)

app.config[
    "SQLALCHEMY_TRACK_MODIFICATIONS"
] = False

db.init_app(app)

with app.app_context():
    db.create_all()

app.register_blueprint(stock_bp)
app.register_blueprint(sales_bp)
app.register_blueprint(dashboard_bp)



@app.route("/")
def home():
    return {
        "message": "Fuel Management API Running"
    }


if __name__ == "__main__":
    app.run(
    host="0.0.0.0",
    port=5000,
    debug=True
)