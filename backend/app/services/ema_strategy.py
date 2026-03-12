import pandas as pd

def ema_backtest(data, fast, slow):

    data['ema_fast'] = data['Close'].ewm(span=fast).mean()
    data['ema_slow'] = data['Close'].ewm(span=slow).mean()

    data['signal'] = 0
    data.loc[data['ema_fast'] > data['ema_slow'], 'signal'] = 1
    data.loc[data['ema_fast'] < data['ema_slow'], 'signal'] = -1

    data['position'] = data['signal'].shift()

    data['returns'] = data['Close'].pct_change()

    data['strategy_returns'] = data['returns'] * data['position']

    equity_curve = (1 + data['strategy_returns']).cumprod()

    return equity_curve, data