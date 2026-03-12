from fastapi import FastAPI
from app.api import backtest, websocket

app = FastAPI(title="EMA Backtester")

app.include_router(backtest.router)
app.include_router(websocket.router)