from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from tortoise.contrib.fastapi import register_tortoise

from routes.products import router as products_router
from routes.category import router as category_router
from routes.supplier import router as supplier_router
from routes.sales import router as sales_router
from routes import users
from routes import login

import os
os.environ["TZ"] = "UTC"


app = FastAPI()
register_tortoise(
    app,
    db_url="sqlite://db.sqlite3",  
    modules={"models": ["models"]},
    generate_schemas=True,
    add_exception_handlers=True,
    
)


# 🔥 AQUÍ VA CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 🔹 registrar rutas
app.include_router(products_router)
app.include_router(category_router)
app.include_router(supplier_router)
app.include_router(sales_router)
app.include_router(users.router)
app.include_router(login.router)