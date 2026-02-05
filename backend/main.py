from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.routers import sde, user, roadmap, questions, skillgap, interview

app = FastAPI(title="Interview AI API", version="1.0.0")

# Configure CORS
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Include Routers
app.include_router(sde.router)
app.include_router(user.router)
app.include_router(roadmap.router)
app.include_router(questions.router)
app.include_router(skillgap.router)
app.include_router(interview.router)

@app.get("/")
async def root():
    return {"message": "Welcome to Interview AI API"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
