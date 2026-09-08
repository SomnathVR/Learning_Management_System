import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from .database import engine, Base
from .routers import auth, users, courses, enrollments, dashboard

# Create database tables (simple approach for beginners, no Alembic migrations)
Base.metadata.create_all(bind=engine)

# Create uploads directory if it doesn't exist
os.makedirs("uploads", exist_ok=True)

import traceback
from fastapi.responses import JSONResponse
from fastapi import Request

from fastapi.exceptions import RequestValidationError, ResponseValidationError

app = FastAPI(title="Simple LMS API")

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    with open("error_log.txt", "w") as f:
        f.write(traceback.format_exc())
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal Server Error. Check error_log.txt"},
        headers={"Access-Control-Allow-Origin": "*"}
    )

@app.exception_handler(ResponseValidationError)
async def validation_exception_handler(request: Request, exc: ResponseValidationError):
    with open("error_log.txt", "w") as f:
        f.write(str(exc.errors()))
    return JSONResponse(
        status_code=500,
        content={"detail": f"Response Validation Error: {exc.errors()}"},
        headers={"Access-Control-Allow-Origin": "*"}
    )

# Serve uploaded files
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# Configure CORS so the React frontend can communicate with the backend
app.add_middleware(
    CORSMiddleware,
   allow_origins=[
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://15.207.117.55:5173",
], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(courses.router)
app.include_router(enrollments.router)
app.include_router(dashboard.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Simple LMS API"}
