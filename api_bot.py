# api_bot.py
import time
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from iqoptionapi.stable_api import IQ_Option
import uvicorn

app = FastAPI()

# Permite que o Dashboard acesse o Python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class LoginSchema(BaseModel):
    email: str
    password: str

class TradeSchema(BaseModel):
    asset: str
    direction: str
    amount: float

class BotState:
    def __init__(self):
        self.api = None
        self.is_connected = False

state = BotState()

@app.post("/login")
def login(data: LoginSchema):
    state.api = IQ_Option(data.email, data.password)
    check, reason = state.api.connect()
    if check:
        state.is_connected = True
        state.api.change_balance("PRACTICE") # Altere para "REAL" quando quiser operar real
        return {"status": "success", "balance": state.api.get_balance()}
    else:
        raise HTTPException(status_code=400, detail=str(reason))

@app.get("/get_data/{asset}")
def get_data(asset: str):
    if not state.is_connected:
        return {"error": "Not connected"}
    
    # Pega velas de 15 segundos da corretora
    velas = state.api.get_candles(asset, 15, 60, time.time())
    
    # Formata para o Dashboard
    formatted = []
    for v in velas:
        formatted.append({
            "time": v['from'],
            "open": v['open'],
            "close": v['close'],
            "high": v['max'],
            "low": v['min']
        })
    
    return {
        "candles": formatted, 
        "balance": state.api.get_balance(),
        "server_time": time.time()
    }

@app.post("/execute")
def execute(trade: TradeSchema):
    if not state.is_connected:
        return {"error": "Not connected"}
    
    # Executa a compra real/practice de 1 minuto
    status, id_order = state.api.buy(trade.amount, trade.asset, trade.direction, 1)
    return {"status": status, "id": id_order}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)