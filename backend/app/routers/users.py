from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from .. import models, schemas, auth_utils
from ..database import get_db

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)

@router.get("/me", response_model=schemas.UserResponse)
def get_my_profile(current_user: models.User = Depends(auth_utils.get_current_user)):
    return current_user

# Simple endpoint for admin to view all users
@router.get("/", response_model=list[schemas.UserResponse])
def get_all_users(
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(auth_utils.require_role(["Admin"]))
):
    return db.query(models.User).all()
