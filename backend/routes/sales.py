from fastapi import APIRouter, HTTPException
from models import Sale, SaleDetail, Product, User
from pydantic import BaseModel
from typing import List

router = APIRouter()

# 🔹 MODELOS DE ENTRADA

class SaleItem(BaseModel):
    product_id: int
    quantity: int

class SaleIn(BaseModel):
    user_id: int
    items: List[SaleItem]


@router.get("/sales")
async def get_sales():

    sales = await Sale.all()\
        .prefetch_related(
            "user",
            "details__product"
        )

    result = []

    for sale in sales:

        details = []

        for d in await sale.details.all():

            await d.fetch_related("product")

            details.append({
                "id": d.id,
                "quantity": d.quantity,
                "unit_price": float(d.unit_price),
                "subtotal": float(d.subtotal),
                "product": {
                    "id": d.product.id,
                    "name": d.product.name
                }
            })

        result.append({
            "id": sale.id,
            "fecha": sale.fecha,
            "total": float(sale.total),
            "user": {
                "id": sale.user.id,
                "name": sale.user.name
            },
            "details": details
        })

    return result


@router.post("/sales")
async def create_sale(data: SaleIn):

    if not data.items:
        raise HTTPException(status_code=400, detail="No hay productos")

    # 🔴 VALIDAR USUARIO
    user = await User.get_or_none(id=data.user_id)
    if not user:
        raise HTTPException(status_code=404, detail="Usuario no existe")

    total = 0

    # 🔹 CREAR VENTA
    sale = await Sale.create(user=user)

    for item in data.items:

        product = await Product.get_or_none(id=item.product_id)

        if not product:
            raise HTTPException(
                status_code=404,
                detail=f"Producto {item.product_id} no existe"
            )

        quantity = item.quantity

        # 🔴 VALIDAR STOCK
        if product.stock < quantity:
            raise HTTPException(
                status_code=400,
                detail=f"Stock insuficiente para {product.name}"
            )

        # 🔹 calcular subtotal
        subtotal = float(product.unit_price) * quantity
        total += subtotal

        # 🔹 crear detalle
        await SaleDetail.create(
            sale=sale,
            product=product,
            quantity=quantity,
            unit_price=product.unit_price,
            subtotal=subtotal
        )

        # 🔥 DESCONTAR STOCK
        product.stock -= quantity
        await product.save()

    # 🔹 guardar total
    sale.total = total
    await sale.save()

    return {
        "message": "Venta realizada",
        "total": total
    }