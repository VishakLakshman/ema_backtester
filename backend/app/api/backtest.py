from fastapi import APIRouter
from app.services.data_service import fetch_data
from app.services.ema_strategy import ema_backtest

router = APIRouter(prefix="/backtest")

@router.post("/")
def run_backtest(request: dict):

    symbol = request["symbol"]
    fast = request["fast"]
    slow = request["slow"]
    start = request["start"]
    end = request["end"]

    data = fetch_data(symbol, start, end)

    equity, df = ema_backtest(data, fast, slow)

    return {
        "equity_curve": equity.tolist(),
        "trades": df.to_dict()
    }