from fastapi import APIRouter, HTTPException
from models import Category, CategoryOut, CategoryIn

router = APIRouter()


@router.post("/categories")
async def create_category(category: CategoryIn):
    category_obj = await Category.create(**category.dict())
    return await CategoryOut.from_tortoise_orm(category_obj)

@router.get("/categories")
async def get_categories():
    return await CategoryOut.from_queryset(Category.all())

@router.get("/categories/{id}")
async def get_category(id: int):
    category = await Category.get_or_none(id=id)
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")
    return await CategoryOut.from_tortoise_orm(category)

@router.delete("/categories/{id}")
async def delete_category(id: int):
    deleted = await Category.filter(id=id).delete()
    if not deleted:
        raise HTTPException(status_code=404, detail="Category not found")
    return {"message": "Category deleted"}


