from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from models import User


router = APIRouter()

# 🔹 Schema entrada
class LoginIn(BaseModel):
    email: str
    password: str


@router.post("/login")
async def login(data: LoginIn):

    user = await User.get_or_none(email=data.email).prefetch_related("role")

    if not user:
        raise HTTPException(status_code=400, detail="Credenciales incorrectas")

    # 🔴 VALIDACIÓN SIMPLE (SIN HASH POR AHORA)
    if data.password != user.password_hash:
        raise HTTPException(status_code=400, detail="Credenciales incorrectas")

    return {
        "user": {
            "id": user.id,
            "name": user.name,
            "role": user.role.name
        }
    }

