import yfinance as yf

def fetch_data(symbol, start, end):

    df = yf.download(symbol, start=start, end=end)

    df = df[['Close']]

    return df