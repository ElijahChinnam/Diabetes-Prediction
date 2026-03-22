from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from Services.service import predict as predict

app = FastAPI()

origins = [
    "https://localhost:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/")
def root():
    return {"Hello" : "World"}

@app.get("/predictDiabetes")
def predictDiabetes(glucose: float, bmi: float, age: float, pregnancies: float) -> str:
    return predict(glucose, bmi, age, pregnancies)