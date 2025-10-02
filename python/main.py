from fastapi import FastAPI
from pydantic import BaseModel
import requests, os
import pandas as pd
import numpy as np
from ai.model import TinyLSTM
from ai.features import build_features
from ai.infer import predict_signal
from ai.train import train_loop
import torch

app = FastAPI()
BINANCE_BASE = "https://testnet.binancefuture.com"  # không cần .env

class PredictIn(BaseModel):
    symbol: str = "BTCUSDT"
    interval: str = "1m"

class TrainIn(BaseModel):
    symbol: str = "BTCUSDT"
    interval: str = "1m"
    epochs: int = 3

def fetch_klines(symbol="BTCUSDT", interval="1m", limit=500):
    url = f"{BINANCE_BASE}/fapi/v1/klines?symbol={symbol}&interval={interval}&limit={limit}"
    r = requests.get(url, timeout=15)
    r.raise_for_status()
    data = r.json()
    cols = ["open_time","open","high","low","close","volume","close_time",
            "qav","num_trades","taker_base","taker_quote","ignore"]
    df = pd.DataFrame(data, columns=cols)
    for c in ["open","high","low","close","volume"]:
        df[c] = df[c].astype(float)
    df["open_time"] = pd.to_datetime(df["open_time"], unit="ms")
    return df

MODEL_PATH = "tiny_lstm.pt"

@app.post("/predict")
def predict(p: PredictIn):
    df = fetch_klines(p.symbol, p.interval, 500)
    X = build_features(df)
    model = TinyLSTM(input_size=X.shape[1])
    if os.path.exists(MODEL_PATH):
        model.load_state_dict(torch.load(MODEL_PATH, map_location="cpu"))
    sig, conf = predict_signal(model, X)
    return {
        "symbol": p.symbol,
        "signal": sig,
        "confidence": float(conf),
        "features": {"interval": p.interval, "n": int(len(df))},
        "source": "ai"
    }

@app.post("/train")
def train(t: TrainIn):
    df = fetch_klines(t.symbol, t.interval, 1000)
    X = build_features(df)
    model = TinyLSTM(input_size=X.shape[1])
    hist = train_loop(model, X, epochs=t.epochs)
    torch.save(model.state_dict(), MODEL_PATH)
    return {"ok": True, "epochs": t.epochs, "final_loss": hist[-1] if hist else None}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
