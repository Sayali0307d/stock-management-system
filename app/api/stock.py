from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app import schemas, crud
from app.database import SessionLocal

router = APIRouter(
    prefix="/stock",
    tags=["Stock"]
)


# DB Dependency (moved here or you can keep separate file)
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/", response_model=schemas.StockResponse)
def create_stock(stock: schemas.StockCreate, db: Session = Depends(get_db)):
    result = crud.create_stock(db, stock)

    if result is None:
        raise HTTPException(status_code=400, detail="Product ID already exists!")

    return result


@router.get("/")
def read_stock(db: Session = Depends(get_db)):
    return crud.get_all_stock(db)


@router.delete("/{stock_id}")
def delete_stock(stock_id: int, db: Session = Depends(get_db)):
    return crud.delete_stock(db, stock_id)


@router.put("/{stock_id}", response_model=schemas.StockResponse)
def update_stock(stock_id: int, stock: schemas.StockCreate, db: Session = Depends(get_db)):
    return crud.update_stock(db, stock_id, stock)