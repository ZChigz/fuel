from flask import Blueprint, request, jsonify

from models import db, FuelStock

stock_bp = Blueprint("stock_bp", __name__)

@stock_bp.route("/stock", methods=["POST"])
def add_stock():

    data = request.get_json()

    fuel_type = data.get("fuel_type")
    quantity = data.get("quantity")

    stock = FuelStock(
        fuel_type=fuel_type,
        quantity=quantity
    )

    db.session.add(stock)
    db.session.commit()

    return jsonify({
        "message": "Stock added successfully"
    }), 201

@stock_bp.route("/stock", methods=["GET"])
def get_stock():

    stocks = FuelStock.query.all()

    result = []

    for stock in stocks:

        result.append({
            "id": stock.id,
            "fuel_type": stock.fuel_type,
            "quantity": stock.quantity
        })

    return jsonify(result)

@stock_bp.route("/stock/<int:id>", methods=["PUT"])
def update_stock(id):

    stock = FuelStock.query.get_or_404(id)

    data = request.get_json()

    stock.quantity = data["quantity"]

    db.session.commit()

    return jsonify({
        "message": "Stock updated"
    })

@stock_bp.route("/delivery", methods=["POST"])
def record_delivery():

    data = request.get_json()

    fuel_type = data["fuel_type"]

    quantity = data["quantity"]

    stock = FuelStock.query.filter_by(
        fuel_type=fuel_type
    ).first()

    if not stock:

        return jsonify({
            "error": "Fuel type not found"
        }), 404

    stock.quantity += quantity

    db.session.commit()

    return jsonify({
        "message": "Delivery recorded",
        "new_stock": stock.quantity
    })