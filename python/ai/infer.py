import torch
import numpy as np

def predict_signal(model, X: np.ndarray):
    if len(X) == 0:
        return "FLAT", 0.0
    x = torch.tensor(X[-1:], dtype=torch.float32)
    model.eval()
    with torch.no_grad():
        y = model(x).item()
    if y >= 0:
        return "LONG", min(0.6 + y*0.01, 0.99)
    else:
        return "SHORT", min(0.6 + abs(y)*0.01, 0.99)
