import pandas as pd
import numpy as np
from ta.trend import EMAIndicator, MACD
from ta.momentum import RSIIndicator

def build_features(df: pd.DataFrame, lookback: int = 60) -> np.ndarray:
    close = df['close']
    ema12 = EMAIndicator(close, window=12).ema_indicator()
    ema26 = EMAIndicator(close, window=26).ema_indicator()
    rsi = RSIIndicator(close, window=14).rsi()
    macd = MACD(close).macd()

    feat = pd.DataFrame({
        'close': close,
        'ema12': ema12,
        'ema26': ema26,
        'rsi': rsi,
        'macd': macd
    }).fillna(method='bfill').fillna(method='ffill')

    X = []
    for i in range(len(feat) - lookback):
        X.append(feat.iloc[i:i+lookback].values)
    return np.array(X, dtype=float)
