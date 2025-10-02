import torch
from torch import nn, optim
import numpy as np

def make_targets(X: np.ndarray):
    # TODO: thay bằng target thực (next return / classification)
    y = np.random.randn(len(X), 1).astype('float32') * 0.01
    return y

def train_loop(model, X: np.ndarray, epochs: int = 3):
    if len(X) == 0:
        return []
    y = make_targets(X)
    x = torch.tensor(X, dtype=torch.float32)
    y = torch.tensor(y, dtype=torch.float32)

    opt = optim.Adam(model.parameters(), lr=1e-3)
    loss_fn = nn.MSELoss()
    history = []
    for _ in range(epochs):
        model.train()
        opt.zero_grad()
        pred = model(x)
        loss = loss_fn(pred, y)
        loss.backward()
        opt.step()
        history.append(loss.item())
    return history
