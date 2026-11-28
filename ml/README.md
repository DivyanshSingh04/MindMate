# 🎙️ Voice Emotion Classifier (Speech Emotion Recognition)

This module trains a deep learning model using TensorFlow, Librosa, and scikit-learn on the **RAVDESS** and/or **CREMA-D** datasets to classify emotions directly from speech audio.

## 📁 Expected Dataset Structure

Place your audio datasets in:
```text
datasets/
├── RAVDESS/
│   ├── Actor_01/
│   │   └── 03-01-01-01-01-01-01.wav
│   └── ...
└── CREMA-D/
    ├── 1001_DFA_HAP_XX.wav
    └── ...
```

## 🚀 Setup & Training

1. Install requirements:
   ```bash
   pip install -r requirements.txt
   ```

2. Run training:
   ```bash
   python train_voice_emotion.py --dataset datasets --epochs 60
   ```

3. Exported outputs (saved in `models/voice_emotion/`):
   - `model.keras` (Trained Keras neural network)
   - `scaler_mean.npy` & `scaler_scale.npy` (Standardization parameters)
   - `labels.json` (Emotion classes mapping)
