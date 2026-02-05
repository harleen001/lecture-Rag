import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from groq import Groq
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = FastAPI(title="AI Teacher API")

# UPDATE THIS IN main.py
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Groq client
# Make sure GROQ_API_KEY is in your .env file!
api_key = os.getenv("GROQ_API_KEY")
if not api_key:
    print("❌ ERROR: GROQ_API_KEY not found in environment variables!")
client = Groq(api_key=api_key)

class UserQuery(BaseModel):
    question: str

@app.get("/")
async def root():
    return {"status": "Teacher is in the classroom!"}

@app.post("/ask-teacher")
async def ask_teacher(query: UserQuery):
    try:
        completion = client.chat.completions.create(
            model="llama-3.1-8b-instant", 
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are a kind, patient elementary school teacher. "
                        "Explain complex topics using simple analogies, emojis, "
                        "and encouraging language. Use words a 7-year-old would understand."
                    )
                },
                {
                    "role": "user",
                    "content": query.question
                }
            ],
            temperature=0.7,
        )
        
        return {"teacher_response": completion.choices[0].message.content}
    
    except Exception as e:
        print(f"Error: {e}") 
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    # Use 127.0.0.1 to avoid local DNS "localhost" confusion
    uvicorn.run(app, host="127.0.0.1", port=8000)