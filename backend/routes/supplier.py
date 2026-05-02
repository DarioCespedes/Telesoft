from fastapi import APIRouter, HTTPException
from models import Supplier
from tortoise.contrib.pydantic import pydantic_model_creator
from pydantic import BaseModel
from typing import Optional

router = APIRouter()

# 🔹 Schema entrada
class SupplierIn(BaseModel):
    contact_name: str
    company_name: str
    email: str
    phone: Optional[str] = None

# 🔹 Schema salida
Supplier_Pydantic = pydantic_model_creator(Supplier, name="Supplier")

# 🔹 CREATE
@router.post("/suppliers")
async def create_supplier(supplier: SupplierIn):
    supplier_obj = await Supplier.create(
        contact_name=supplier.contact_name,
        company_name=supplier.company_name,
        email=supplier.email,
        phone=supplier.phone
    )

    return await Supplier_Pydantic.from_tortoise_orm(supplier_obj)

# 🔹 GET
@router.get("/suppliers")
async def get_suppliers():
    return await Supplier_Pydantic.from_queryset(Supplier.all())

# 🔹 DELETE
@router.delete("/suppliers/{id}")
async def delete_supplier(id: int):
    supplier = await Supplier.get_or_none(id=id)
    if not supplier:
        raise HTTPException(status_code=404, detail="Supplier not found")

    await supplier.delete()
    return {"message": "Supplier deleted"}

# 🔹 UPDATE
@router.put("/suppliers/{id}")
async def update_supplier(id: int, data: SupplierIn):
    supplier = await Supplier.get_or_none(id=id)
    if not supplier:
        raise HTTPException(status_code=404, detail="Supplier not found")

    supplier.contact_name = data.contact_name
    supplier.company_name = data.company_name
    supplier.email = data.email
    supplier.phone = data.phone

    await supplier.save()

    return await Supplier_Pydantic.from_tortoise_orm(supplier)