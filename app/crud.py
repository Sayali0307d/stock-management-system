from sqlalchemy.orm import Session
from app import models, schemas


from sqlalchemy.exc import IntegrityError

def create_stock(db: Session, stock: schemas.StockCreate):
    db_stock = models.Stock(
        product_id=stock.product_id,
        material=stock.material,
        quantity=stock.quantity,
        supplier=stock.supplier
    )

    try:
        db.add(db_stock)
        db.commit()
        db.refresh(db_stock)
        return db_stock

    except IntegrityError:
        db.rollback()
        return None

def get_all_stock(db: Session):
    return db.query(models.Stock).all()

def delete_stock(db: Session, stock_id: int):
    stock = db.query(models.Stock).filter(models.Stock.id == stock_id).first()
    if stock:
        db.delete(stock)
        db.commit()
    return stock


def update_stock(db: Session, stock_id: int, updated_data):
    stock = db.query(models.Stock).filter(models.Stock.id == stock_id).first()
    if stock:
        stock.product_id = updated_data.product_id
        stock.material = updated_data.material
        stock.quantity = updated_data.quantity
        stock.supplier = updated_data.supplier

        db.commit()
        db.refresh(stock)

    return stock