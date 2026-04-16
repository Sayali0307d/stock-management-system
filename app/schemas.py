from pydantic import BaseModel

class StockCreate(BaseModel):
    product_id: str
    material: str
    quantity: int
    supplier: str


class StockResponse(StockCreate):
    id: int

    class Config:
        from_attributes = True