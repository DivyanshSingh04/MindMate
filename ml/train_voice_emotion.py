"""Train a TensorFlow voice-emotion classifier from RAVDESS and/or CREMA-D.

Expected layout:
  datasets/RAVDESS/Actor_01/03-01-01-01-01-01-01.wav
  datasets/CREMA-D/1001_DFA_HAP_XX.wav

The script extracts MFCC, chroma, mel-spectrogram, contrast, and tonal
features, trains a dense classifier, and exports the model and label map.
"""

import argparse
import json
from pathlib import Path

import librosa
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
import tensorflow as tf

RAVDESS_LABELS = {
    "01": "neutral",
    "03": "happy",
    "04": "sad",
    "05": "angry",
    "06": "fear",
}

CREMA_LABELS = {
    "HAP": "happy",
    "SAD": "sad",
    "ANG": "angry",
    "FEA": "fear",
    "NEU": "neutral",
}


def extract_features(path):
    audio, sample_rate = librosa.load(path, sr=16000, duration=5.0)
    mfcc = librosa.feature.mfcc(y=audio, sr=sample_rate, n_mfcc=40)
    chroma = librosa.feature.chroma_stft(y=audio, sr=sample_rate)
    mel = librosa.feature.melspectrogram(y=audio, sr=sample_rate)
    contrast = librosa.feature.spectral_contrast(S=librosa.power_to_db(mel), sr=sample_rate)

    groups = [mfcc, chroma, contrast]
    feature = np.concatenate([
        np.mean(group, axis=1)
        for group in groups
    ] + [
        np.std(group, axis=1)
        for group in groups
    ])
    return feature


def collect_samples(dataset_root):
    dataset_root = Path(dataset_root)
    samples = []

    ravdess_root = dataset_root / "RAVDESS"
    if ravdess_root.exists():
        for path in ravdess_root.rglob("*.wav"):
            emotion_code = path.stem.split("-")[2] if len(path.stem.split("-")) > 2 else ""
            emotion = RAVDESS_LABELS.get(emotion_code)
            if emotion:
                samples.append((path, emotion))

    crema_root = dataset_root / "CREMA-D"
    if crema_root.exists():
        for path in crema_root.rglob("*.wav"):
            emotion_code = path.stem.split("_")[2] if len(path.stem.split("_")) > 2 else ""
            emotion = CREMA_LABELS.get(emotion_code)
            if emotion:
                samples.append((path, emotion))

    if not samples:
        raise ValueError(
            "No supported audio samples found. Download RAVDESS and CREMA-D "
            "and place them in datasets/RAVDESS and datasets/CREMA-D."
        )
    return samples


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--dataset", default="datasets")
    parser.add_argument("--output", default="models/voice_emotion")
    parser.add_argument("--epochs", type=int, default=60)
    args = parser.parse_args()

    samples = collect_samples(args.dataset)
    features = []
    labels = []
    for index, (path, emotion) in enumerate(samples, start=1):
        if index % 100 == 0:
            print(f"Processing {index}/{len(samples)}")
        features.append(extract_features(path))
        labels.append(emotion)

    x = np.asarray(features, dtype=np.float32)
    encoder = LabelEncoder()
    integer_labels = encoder.fit_transform(labels)
    y = tf.keras.utils.to_categorical(integer_labels)

    train_x, test_x, train_y, test_y = train_test_split(
        x, y, test_size=0.20, random_state=42, stratify=integer_labels
    )
    scaler = StandardScaler()
    train_x = scaler.fit_transform(train_x).astype(np.float32)
    test_x = scaler.transform(test_x).astype(np.float32)

    model = tf.keras.Sequential([
        tf.keras.layers.Input(shape=(train_x.shape[1],)),
        tf.keras.layers.Dense(256, activation="relu"),
        tf.keras.layers.BatchNormalization(),
        tf.keras.layers.Dropout(0.35),
        tf.keras.layers.Dense(128, activation="relu"),
        tf.keras.layers.Dropout(0.25),
        tf.keras.layers.Dense(y.shape[1], activation="softmax"),
    ])
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=1e-3),
        loss="categorical_crossentropy",
        metrics=["accuracy"],
    )
    model.fit(
        train_x,
        train_y,
        validation_split=0.15,
        epochs=args.epochs,
        batch_size=32,
        callbacks=[
            tf.keras.callbacks.EarlyStopping(
                monitor="val_accuracy", patience=8, restore_best_weights=True
            )
        ],
        verbose=2,
    )

    loss, accuracy = model.evaluate(test_x, test_y, verbose=0)
    print(f"Test accuracy: {accuracy:.3f}")

    output = Path(args.output)
    output.mkdir(parents=True, exist_ok=True)
    model.save(output / "model.keras")
    np.save(output / "scaler_mean.npy", scaler.mean_)
    np.save(output / "scaler_scale.npy", scaler.scale_)
    (output / "labels.json").write_text(
        json.dumps({"labels": encoder.classes_.tolist()}, indent=2),
        encoding="utf-8",
    )
    print(f"Saved trained model to {output}")


if __name__ == "__main__":
    main()
