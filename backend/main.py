from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="SAATHI Prototype API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "saathi-api",
        "notice": "Prototype API only; emergency dispatch is not connected."
    }

@app.get("/api/demo-status")
def demo_status():
    return {
        "guardian_call": "prototype",
        "emergency_dispatch": "not_connected",
        "contact_notifications": "simulated",
        "location_sharing": "local_consent_demo"
    }
