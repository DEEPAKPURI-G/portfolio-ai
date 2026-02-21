from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from services.chat_service import generate_reply

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/chat")
async def chat(message: dict):
    reply = generate_reply(message["message"])
    return {"reply": reply}