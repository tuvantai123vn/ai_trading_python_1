import torch
import torch.nn as nn

class TinyLSTM(nn.Module):
  def __init__(self, input_size: int, hidden: int = 32):
    super().__init__()
    self.lstm = nn.LSTM(input_size, hidden, batch_first=True)
    self.fc = nn.Linear(hidden, 1)

  def forward(self, x):
    out, _ = self.lstm(x)
    last = out[:, -1, :]
    y = self.fc(last)
    return y
