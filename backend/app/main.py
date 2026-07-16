from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import engine, Base, SessionLocal
from app.api import auth, dashboard, threats, fraud, scanner, graph, quantum, simulator, alerts
from app.seed.seed_data import seed_db
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create tables
Base.metadata.create_all(bind=engine)

# Seed database
db = SessionLocal()
try:
    seed_db(db)
except Exception as e:
    logger.error(f"Error seeding database: {e}")
finally:
    db.close()

app = FastAPI(
    title="TrustShield AI API",
    description="AI Cybersecurity Platform for Banking Fraud Correlation",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routers
app.include_router(auth.router)
app.include_router(dashboard.router)
app.include_router(threats.router)
app.include_router(fraud.router)
app.include_router(scanner.router)
app.include_router(graph.router)
app.include_router(quantum.router)
app.include_router(simulator.router)
app.include_router(alerts.router)

@app.get("/api/health")
def health():
    return {"status": "healthy", "service": "TrustShield AI Core"}

from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import os

frontend_dist_path = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../frontend/dist"))

if os.path.exists(frontend_dist_path):
    assets_path = os.path.join(frontend_dist_path, "assets")
    if os.path.exists(assets_path):
        app.mount("/assets", StaticFiles(directory=assets_path), name="assets")

    @app.get("/{catchall:path}")
    def serve_frontend(catchall: str):
        if catchall.startswith("api"):
            return {"detail": "Not Found"}
        
        file_path = os.path.join(frontend_dist_path, catchall)
        if os.path.isfile(file_path):
            return FileResponse(file_path)
            
        return FileResponse(os.path.join(frontend_dist_path, "index.html"))
else:
    logger.warning(f"Frontend dist directory not found at {frontend_dist_path}. Please build frontend first.")
