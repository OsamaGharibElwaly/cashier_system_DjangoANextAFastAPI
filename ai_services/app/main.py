from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Cashier AI Service",
    description="AI Microservice for Cashier Management System",
    version="1.0.0"
)

# Allow communication with Django and Next.js
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",  # Next.js
        "http://localhost:8000",  # Django
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "service": "AI Service",
        "status": "running"
    }

@app.get("/health")
def health_check():
    return {
        "status":"healthy"
    }