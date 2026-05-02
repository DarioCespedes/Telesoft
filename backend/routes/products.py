from fastapi import APIRouter, HTTPException
from models import Product, product_pydantic, ProductIn, Category, Supplier, ProductUpdate
from pydantic import BaseModel
from typing import Optional

router = APIRouter()

def product_to_dict(p):
    return {
        "id": p.id,
        "name": p.name,
        "descripcion": p.descripcion,
        "unit_price": p.unit_price,
        "stock": p.stock,
        "category": {
            "id": p.category.id,
            "nombre": p.category.nombre
        } if p.category else None,
        "supplier": {
            "id": p.supplier.id,
            "company_name": p.supplier.company_name
        } if p.supplier else None,
    }

@router.post("/products")
async def create_product(product: ProductIn):
    
    # validar categoría
    category = await Category.get_or_none(id=product.category_id)
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")

    # validar proveedor
    supplier = await Supplier.get_or_none(id=product.supplier_id)
    if not supplier:
        raise HTTPException(status_code=404, detail="Supplier not found")

    # crear producto
    product_obj = await Product.create(
        name=product.nombre,
        descripcion=product.descripcion,
        unit_price=product.unit_price,
        stock=product.stock,
        category=category,
        supplier=supplier
    )
    return await product_pydantic.from_tortoise_orm(product_obj)

@router.get("/products")
async def get_products():
    products = await Product.all().prefetch_related("category", "supplier")
    return [product_to_dict(p) for p in products]

@router.delete("/products/{id}")
async def delete_product(id: int):
    product_obj = await Product.get_or_none(id=id)
    if not product_obj:
        raise HTTPException(status_code=404, detail="Product not found")
    await product_obj.delete()
    return {"message": "Product deleted successfully"}


@router.put("/products/{id}")
async def update_product(id: int, product: ProductUpdate):

    product_db = await Product.get_or_none(id=id)
    if not product_db:
        raise HTTPException(status_code=404, detail="Product not found")


    if product.nombre is not None:
        product_db.name = product.nombre

    if product.descripcion not in [None, ""]:
        product_db.descripcion = product.descripcion

    if product.unit_price is not None:
        product_db.unit_price = product.unit_price

    if product.stock is not None:
        product_db.stock = product.stock

    if product.category_id is not None:
        category = await Category.get_or_none(id=product.category_id)
        if not category:
            raise HTTPException(status_code=404, detail="Category not found")
        product_db.category = category

    if product.supplier_id is not None:
        supplier = await Supplier.get_or_none(id=product.supplier_id)
        if not supplier:
            raise HTTPException(status_code=404, detail="Supplier not found")
        product_db.supplier = supplier

    await product_db.save()
    #
    return await product_pydantic.from_tortoise_orm(product_db)

   
    
