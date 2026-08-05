from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

# --- User Schemas ---
class UserCreate(BaseModel):
    name: str
    email: str
    password: str
    role: str # Student, Instructor, Admin

class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    role: str

    class Config:
        from_attributes = True

# --- Course Schemas ---
class CourseCreate(BaseModel):
    title: str
    description: str

class CourseUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None

class CourseResponse(BaseModel):
    id: int
    title: str
    description: str
    instructor_id: int
    video_path: Optional[str] = None
    pdf_path: Optional[str] = None
    ppt_path: Optional[str] = None

    class Config:
        from_attributes = True

class CourseWithInstructor(CourseResponse):
    instructor: UserResponse

    class Config:
        from_attributes = True

# --- Enrollment Schemas ---
class EnrollmentCreate(BaseModel):
    course_id: int

class EnrollmentResponse(BaseModel):
    id: int
    student_id: int
    course_id: int
    enrolled_at: datetime
    course: CourseResponse

    class Config:
        from_attributes = True

# --- Auth Schemas ---
class Token(BaseModel):
    access_token: str
    token_type: str
    role: str

class TokenData(BaseModel):
    email: Optional[str] = None

# --- Dashboard Schemas ---
class DashboardCounts(BaseModel):
    total_students: int
    total_instructors: int
    total_courses: int
    total_enrollments: int
