from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


class FuelStock(db.Model):
    __tablename__ = "fuel_stock"

    id = db.Column(db.Integer, primary_key=True)

    fuel_type = db.Column(
        db.String(20),
        nullable=False
    )

    quantity = db.Column(
        db.Float,
        nullable=False,
        default=0
    )


class Sale(db.Model):
    __tablename__ = "sales"

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    fuel_type = db.Column(
        db.String(20),
        nullable=False
    )

    quantity = db.Column(
        db.Float,
        nullable=False
    )

    price_per_litre = db.Column(
        db.Float,
        nullable=False
    )

    total = db.Column(
        db.Float,
        nullable=False
    )

    sale_date = db.Column(
        db.DateTime
    )