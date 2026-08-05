from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from .. import models, schemas, auth_utils
from ..database import get_db

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)

@router.get("/counts", response_model=schemas.DashboardCounts)
def get_dashboard_counts(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth_utils.get_current_user)
):
    try:
        total_students = db.query(models.User).filter(models.User.role == "Student").count()
        total_instructors = db.query(models.User).filter(models.User.role == "Instructor").count()
        total_courses = db.query(models.Course).count()
        total_enrollments = db.query(models.Enrollment).count()
        
        return schemas.DashboardCounts(
            total_students=total_students,
            total_instructors=total_instructors,
            total_courses=total_courses,
            total_enrollments=total_enrollments
        )
    except Exception as e:
        import traceback
        with open("error_log.txt", "w") as f:
            f.write(traceback.format_exc())
        from fastapi.responses import JSONResponse
        return JSONResponse(status_code=500, content={"detail": str(e)}, headers={"Access-Control-Allow-Origin": "*"})
