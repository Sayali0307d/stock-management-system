from sqlalchemy import Column, Integer, String
from app.database import Base

class Stock(Base):
    __tablename__ = "stock"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(String, unique=True, index=True)
    material = Column(String, index=True)
    quantity = Column(Integer)
    supplier = Column(String)