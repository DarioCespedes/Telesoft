from tortoise import Tortoise, fields
from tortoise.models import Model
from tortoise.contrib.pydantic import pydantic_model_creator
from pydantic import BaseModel
from typing import Optional


#Products
class Product(Model):
    id=fields.IntField(pk=True)
    name= fields.CharField(max_length=30)
    descripcion= fields.CharField(max_length=100)
    unit_price= fields.DecimalField(max_digits=8, decimal_places=2, default=0.00)
    stock= fields.IntField()
    supplier= fields.ForeignKeyField("models.Supplier", related_name="products")
    category = fields.ForeignKeyField("models.Category", related_name="products")
    

# Sale
class Sale(Model):
    id = fields.IntField(pk=True)
    user = fields.ForeignKeyField("models.User", related_name="sales")
    total = fields.DecimalField(max_digits=8, decimal_places=2, default=0.00)
    fecha = fields.DatetimeField(auto_now_add=True)


# SaleDetail
class SaleDetail(Model):
    id = fields.IntField(pk=True)
    quantity = fields.IntField()
    unit_price = fields.DecimalField(max_digits=8, decimal_places=2, default=0.00)
    subtotal = fields.DecimalField(max_digits=8, decimal_places=2, default=0.00)

    sale = fields.ForeignKeyField("models.Sale", related_name="details")
    product = fields.ForeignKeyField("models.Product", related_name="sale_details")

#Suppliers
class Supplier(Model):
    id= fields.IntField(pk=True)
    contact_name = fields.CharField(max_length=100)
    company_name= fields.CharField(max_length=100)
    email=fields.CharField(max_length=100, unique=True)
    phone=fields.CharField(max_length=15, null=True)


class Role(Model):
    id = fields.IntField(pk=True)
    name = fields.CharField(max_length=50, unique=True)


class User(Model):
    id = fields.IntField(pk=True)
    name = fields.CharField(max_length=100)
    last_name = fields.CharField(max_length=100)
    email = fields.CharField(max_length=150, unique=True)
    password_hash = fields.CharField(min_length=6, max_length=72)
    role = fields.ForeignKeyField("models.Role", related_name="users")
    created_at = fields.DatetimeField(auto_now_add=True)




class Category(Model):
    id = fields.IntField(pk=True)
    nombre = fields.CharField(max_length=100)
    descripcion = fields.TextField(null=True)



#create pydantic models
product_pydantic = pydantic_model_creator(
    Product,
    name="Product",
    include=(
        "id",
        "name",
        "descripcion",
        "unit_price",
        "stock",
        "category",
        "supplier"
    )
)
class ProductIn(BaseModel):
    nombre: str
    descripcion: str
    unit_price: float
    stock: int
    category_id: int
    supplier_id: int

# 🔹 UPDATE (nuevo)
class ProductUpdate(BaseModel):
    nombre: Optional[str] = None
    descripcion: Optional[str] = None
    unit_price: Optional[float] = None
    stock: Optional[int] = None
    category_id: Optional[int] = None
    supplier_id: Optional[int] = None

supplier_pydantic = pydantic_model_creator(Supplier, name="Supplier")
supplier_pydanticIn= pydantic_model_creator(Supplier, name="SupplierIn", exclude_readonly=True)

CategoryOut = pydantic_model_creator(Category, name="Category")
CategoryIn= pydantic_model_creator(Category, name="CategoryIn", exclude_readonly=True)

category_pydantic = pydantic_model_creator(Category, name="Category")
supplier_pydantic = pydantic_model_creator(Supplier, name="Supplier")


role_pydantic = pydantic_model_creator(Role, name="Role")
role_pydanticIn = pydantic_model_creator(Role, name="RoleIn", exclude_readonly=True)


user_pydantic = pydantic_model_creator(User, name="User")
user_pydanticIn = pydantic_model_creator(User, name="UserIn", exclude_readonly=True)

