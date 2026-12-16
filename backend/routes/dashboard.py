from flask import Blueprint, jsonify

from models import FuelStock, Sale

dashboard_bp = Blueprint(
    "dashboard_bp",
    __name__
)
@dashboard_bp.route(
    "/dashboard",
    methods=["GET"]
)
def dashboard():
    fuel_stock = FuelStock.query.all()

    total_stock = sum(
        stock.quantity
        for stock in fuel_stock
    )

    sales = Sale.query.all()

    total_sales = sum(
        sale.total
        for sale in sales
    )
    transaction_count = len(
        sales
    )
    low_stock = []

    for stock in fuel_stock:

        if stock.quantity < 100:

            low_stock.append(
                {
                    "fuel_type":
                    stock.fuel_type,

                    "quantity":
                    stock.quantity
                }
            )
        return jsonify({

        "total_stock":
        total_stock,

        "total_sales":
        total_sales,

        "transaction_count":
        transaction_count,

        "low_stock":
        low_stock

    })