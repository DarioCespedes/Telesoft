from fastapi import APIRouter, HTTPException
from models import User, Role
from tortoise.contrib.pydantic import pydantic_model_creator
from pydantic import BaseModel

router = APIRouter()

# =========================
# 🔹 SCHEMAS ENTRADA
# =========================

class RoleIn(BaseModel):
    name: str


class UserIn(BaseModel):
    name: str
    last_name: str
    email: str
    password: str
    role_id: int


# =========================
# 🔹 SCHEMAS SALIDA
# =========================

Role_Pydantic = pydantic_model_creator(Role, name="Role")

User_Pydantic = pydantic_model_creator(
    User,
    name="User",
    exclude=("password_hash",)  # 🔴 seguridad
)

# =========================
# 🚀 ROLES
# =========================

@router.post("/roles")
async def create_role(role: RoleIn):
    exist = await Role.get_or_none(name=role.name)
    if exist:
        raise HTTPException(status_code=400, detail="El rol ya existe")

    role_obj = await Role.create(name=role.name)

    return await Role_Pydantic.from_tortoise_orm(role_obj)


@router.get("/roles")
async def get_roles():
    return await Role_Pydantic.from_queryset(Role.all())


# =========================
# 🚀 USERS
# =========================

@router.post("/users")
async def create_user(user: UserIn):

    # 🔴 validar rol
    role = await Role.get_or_none(id=user.role_id)
    if not role:
        raise HTTPException(status_code=404, detail="Rol no existe")

    # 🔴 validar email
    exist = await User.get_or_none(email=user.email)
    if exist:
        raise HTTPException(status_code=400, detail="Email ya registrado")

    # 🔹 crear usuario
    user_obj = await User.create(
        name=user.name,
        last_name=user.last_name,
        email=user.email,
        password_hash=user.password,  # 🔴 mapeo correcto
        role=role
    )

    return await User_Pydantic.from_tortoise_orm(user_obj)


@router.get("/users")
async def get_users():
    return await User_Pydantic.from_queryset(
        User.all().prefetch_related("role")
    )


# =========================
# 🚀 DELETE
# =========================

@router.delete("/users/{id}")
async def delete_user(id: int):
    user = await User.get_or_none(id=id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    await user.delete()
    return {"message": "User deleted"}


# =========================
# 🚀 UPDATE
# =========================

@router.put("/users/{id}")
async def update_user(id: int, data: UserIn):
    user = await User.get_or_none(id=id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    role = await Role.get_or_none(id=data.role_id)
    if not role:
        raise HTTPException(status_code=404, detail="Rol no existe")

    user.name = data.name
    user.last_name = data.last_name
    user.email = data.email
    user.password_hash = data.password
    user.role = role

    await user.save()

    return await User_Pydantic.from_tortoise_orm(user)