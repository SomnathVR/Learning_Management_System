import os
import shutil
from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File, Form
from sqlalchemy.orm import Session
from typing import List
from .. import models, schemas, auth_utils
from ..database import get_db

router = APIRouter(
    prefix="/courses",
    tags=["Courses"]
)

@router.get("/", response_model=List[schemas.CourseWithInstructor])
def get_all_courses(db: Session = Depends(get_db)):
    return db.query(models.Course).all()

@router.get("/{course_id}", response_model=schemas.CourseWithInstructor)
def get_course(course_id: int, db: Session = Depends(get_db)):
    course = db.query(models.Course).filter(models.Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    return course

@router.post("/", response_model=schemas.CourseResponse, status_code=status.HTTP_201_CREATED)
def create_course(
    course: schemas.CourseCreate, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth_utils.require_role(["Instructor", "Admin"]))
):
    new_course = models.Course(
        title=course.title,
        description=course.description,
        instructor_id=current_user.id
    )
    db.add(new_course)
    db.commit()
    db.refresh(new_course)
    return new_course

@router.put("/{course_id}", response_model=schemas.CourseResponse)
def update_course(
    course_id: int, 
    updated_course: schemas.CourseUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth_utils.require_role(["Instructor", "Admin"]))
):
    course_query = db.query(models.Course).filter(models.Course.id == course_id)
    course = course_query.first()
    
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
        
    if course.instructor_id != current_user.id and current_user.role != "Admin":
         raise HTTPException(status_code=403, detail="Not authorized to update this course")

    update_data = updated_course.model_dump(exclude_unset=True)
    course_query.update(update_data, synchronize_session=False)
    db.commit()
    
    return course_query.first()

@router.delete("/{course_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_course(
    course_id: int, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth_utils.require_role(["Instructor", "Admin"]))
):
    course = db.query(models.Course).filter(models.Course.id == course_id).first()
    
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
        
    if course.instructor_id != current_user.id and current_user.role != "Admin":
         raise HTTPException(status_code=403, detail="Not authorized to delete this course")

    db.delete(course)
    db.commit()
    return {"detail": "Course deleted"}

ALLOWED_EXTENSIONS = {
    "video": [".mp4"],
    "pdf": [".pdf"],
    "ppt": [".ppt", ".pptx"]
}

@router.post("/{course_id}/upload")
def upload_course_file(
    course_id: int,
    file_type: str = Form(...),
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth_utils.require_role(["Instructor", "Admin"]))
):
    if file_type not in ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail="Invalid file type category. Use video, pdf, or ppt.")
        
    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in ALLOWED_EXTENSIONS[file_type]:
        raise HTTPException(status_code=400, detail=f"Invalid file extension. Allowed: {ALLOWED_EXTENSIONS[file_type]}")

    course = db.query(models.Course).filter(models.Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
        
    if course.instructor_id != current_user.id and current_user.role != "Admin":
         raise HTTPException(status_code=403, detail="Not authorized to update this course")

    # Save file
    file_path = f"uploads/course_{course_id}_{file_type}{ext}"
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    # Update DB
    if file_type == "video":
        course.video_path = file_path
    elif file_type == "pdf":
        course.pdf_path = file_path
    elif file_type == "ppt":
        course.ppt_path = file_path
        
    db.commit()
    return {"detail": f"{file_type} uploaded successfully", "path": file_path}

@router.delete("/{course_id}/upload/{file_type}")
def delete_course_file(
    course_id: int,
    file_type: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth_utils.require_role(["Instructor", "Admin"]))
):
    if file_type not in ["video", "pdf", "ppt"]:
        raise HTTPException(status_code=400, detail="Invalid file type category.")
        
    course = db.query(models.Course).filter(models.Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
        
    if course.instructor_id != current_user.id and current_user.role != "Admin":
         raise HTTPException(status_code=403, detail="Not authorized to update this course")
         
    path_to_delete = None
    if file_type == "video" and course.video_path:
        path_to_delete = course.video_path
        course.video_path = None
    elif file_type == "pdf" and course.pdf_path:
        path_to_delete = course.pdf_path
        course.pdf_path = None
    elif file_type == "ppt" and course.ppt_path:
        path_to_delete = course.ppt_path
        course.ppt_path = None
        
    if path_to_delete and os.path.exists(path_to_delete):
        os.remove(path_to_delete)
        
    db.commit()
    return {"detail": f"{file_type} deleted successfully"}
