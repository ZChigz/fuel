from flask import Blueprint, request, jsonify

from models import db, FuelStock, Sale

from datetime import datetime

sales_bp = Blueprint(
    "sales_bp",
    __name__
)

@sales_bp.route(
    "/sales",
    methods=["POST"]
)
def record_sale():

    data = request.get_json()

    fuel_type = data.get("fuel_type")

    quantity = float(
        data.get("quantity")
    )

    price = float(
        data.get("price_per_litre")
    )
    if quantity <= 0:

        return jsonify({
            "error":
            "Quantity must be greater than zero"
        }), 400
    stock = FuelStock.query.filter_by(
        fuel_type=fuel_type
    ).first()

    if not stock:

        return jsonify({
            "error":
            "Fuel type not found"
        }), 404
    if stock.quantity < quantity:

        return jsonify({
            "error":
            "Insufficient stock"
        }), 400
    total = quantity * price
    stock.quantity -= quantity
    sale = Sale(

        fuel_type=fuel_type,

        quantity=quantity,

        price_per_litre=price,

        total=total,

        sale_date=datetime.now()

    )
    db.session.add(sale)

    db.session.commit()
    return jsonify({

        "message":
        "Sale recorded successfully",

        "fuel_type":
        fuel_type,

        "quantity":
        quantity,

        "price_per_litre":
        price,

        "total":
        total,

        "remaining_stock":
        stock.quantity

    }), 201

@sales_bp.route(
    "/sales",
    methods=["GET"]
)
def get_sales():

    sales = Sale.query.order_by(
        Sale.sale_date.desc()
    ).all()

    results = []

    for sale in sales:

        results.append({

            "id": sale.id,

            "fuel_type":
            sale.fuel_type,

            "quantity":
            sale.quantity,

            "price_per_litre":
            sale.price_per_litre,

            "total":
            sale.total,

            "date":
            sale.sale_date

        })

    return jsonify(results)