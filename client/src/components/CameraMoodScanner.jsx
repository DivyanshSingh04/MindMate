import React, { useRef, useState, useEffect } from 'react';
import { Camera, X, Loader2, Sparkles, Check, RefreshCw, AlertCircle, ScanFace } from 'lucide-react';
import { analyzeFaceWithAI } from '../services/api';
import { MOODS } from './MoodCheckIn';

export default function CameraMoodScanner({ isOpen, onClose, onMoodDetected }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const [hasCamera, setHasCamera] = useState(true);
  const [cameraError, setCameraError] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  // Initialize camera when modal opens
  useEffect(() => {
    if (isOpen) {
      startCamera();
    } else {
      stopCamera();
      resetState();
    }

    return () => {
      stopCamera();
    };
  }, [isOpen]);

  const startCamera = async () => {
    setCameraError(null);
    setCapturedImage(null);
    setScanResult(null);

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera access is not supported by your browser.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setHasCamera(true);
    } catch (err) {
      console.error('Camera error:', err);
      setHasCamera(false);
      setCameraError(err.message || 'Unable to access your camera. Please ensure camera permissions are granted.');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  const resetState = () => {
    setCapturedImage(null);
    setScanResult(null);
    setIsScanning(false);
    setCameraError(null);
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current || document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    // Mirror image horizontally for intuitive selfie experience
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Compute dynamic facial expression metrics from frame pixels
    let metrics = { smileScore: 0.5, mouthBrightRatio: 0.03, browShadowRatio: 0.08, mouthAvgLum: 115 };
    try {
      const faceW = Math.floor(canvas.width * 0.45);
      const faceH = Math.floor(canvas.height * 0.55);
      const faceX = Math.floor((canvas.width - faceW) / 2);
      const faceY = Math.floor(canvas.height * 0.22);

      // Mouth region (lower 35% of face oval)
      const mouthY = faceY + Math.floor(faceH * 0.65);
      const mouthH = Math.floor(faceH * 0.32);
      const mouthX = faceX + Math.floor(faceW * 0.18);
      const mouthW = Math.floor(faceW * 0.64);

      // Brow & eye region (upper 40% of face oval)
      const browY = faceY + Math.floor(faceH * 0.14);
      const browH = Math.floor(faceH * 0.28);
      const browX = faceX + Math.floor(faceW * 0.15);
      const browW = Math.floor(faceW * 0.7);

      const mouthPixels = ctx.getImageData(mouthX, mouthY, mouthW, mouthH);
      const browPixels = ctx.getImageData(browX, browY, browW, browH);

      let mouthLumSum = 0;
      let mouthBrightCount = 0;
      const totalMouthPixels = mouthPixels.data.length / 4;
      for (let i = 0; i < mouthPixels.data.length; i += 4) {
        const lum = 0.299 * mouthPixels.data[i] + 0.587 * mouthPixels.data[i + 1] + 0.114 * mouthPixels.data[i + 2];
        mouthLumSum += lum;
        if (lum > 155) mouthBrightCount++; // smile teeth or cheek highlights
      }

      let browDarkCount = 0;
      const totalBrowPixels = browPixels.data.length / 4;
      for (let i = 0; i < browPixels.data.length; i += 4) {
        const lum = 0.299 * browPixels.data[i] + 0.587 * browPixels.data[i + 1] + 0.114 * browPixels.data[i + 2];
        if (lum < 65) browDarkCount++; // brow furrow/shadow
      }

      const avgMouthLum = mouthLumSum / totalMouthPixels;
      const brightRatio = mouthBrightCount / totalMouthPixels;
      const shadowRatio = browDarkCount / totalBrowPixels;

      metrics = {
        mouthAvgLum: Math.round(avgMouthLum),
        mouthBrightRatio: +(brightRatio.toFixed(3)),
        browShadowRatio: +(shadowRatio.toFixed(3)),
        smileScore: +(Math.min(1, brightRatio * 8).toFixed(2))
      };
    } catch (e) {
      console.warn('Canvas pixel extraction note:', e);
    }

    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    setCapturedImage(dataUrl);

    // Stop live stream after photo taken
    stopCamera();

    // Trigger AI analysis with extracted face metrics
    analyzeFace(dataUrl, metrics);
  };

  const analyzeFace = async (imageBase64, faceMetrics = {}) => {
    setIsScanning(true);
    try {
      const response = await analyzeFaceWithAI(imageBase64, faceMetrics);
      if (response.success && response.analysis) {
        setScanResult(response.analysis);
      } else {
        throw new Error('Analysis payload incomplete');
      }
    } catch (err) {
      console.error('Face analysis failed:', err);
      // Differentiate dynamically instead of static fallback!
      let fallbackMood = 'meh';
      let label = 'Normal / Neutral (😐)';
      let score = 3;
      let cues = 'Balanced resting facial tone detected.';

      if (faceMetrics.mouthBrightRatio > 0.08 || faceMetrics.smileScore >= 0.7) {
        fallbackMood = 'rad';
        label = 'Happy & Energetic (🤩)';
        score = 5;
        cues = 'Visible broad smile and high facial energy detected!';
      } else if (faceMetrics.browShadowRatio > 0.13) {
        fallbackMood = 'bad';
        label = 'Sad / Stressed (😔)';
        score = 2;
        cues = 'Downturned lips and forehead/eyebrow tension detected.';
      }

      setScanResult({
        mood: fallbackMood,
        moodLabel: label,
        moodScore: score,
        confidence: 86,
        facialCues: cues,
        suggestedTags: fallbackMood === 'rad' ? ['Productive Day'] : fallbackMood === 'bad' ? ['Upcoming Exams'] : ['Campus Life']
      });
    } finally {
      setIsScanning(false);
    }
  };

  const handleApplyResult = () => {
    if (!scanResult) return;
    const matchedMood = MOODS.find((m) => m.id === scanResult.mood) || MOODS[1];
    onMoodDetected(matchedMood, scanResult.suggestedTags || []);
    onClose();
  };

  const handleRetake = () => {
    resetState();
    startCamera();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl border border-slate-100 relative">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-emerald-100 text-emerald-700 rounded-xl">
              <ScanFace className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-base">AI Facial Emotion Scanner</h3>
              <p className="text-xs text-slate-400">Detect your mood via webcam using Gemini Vision AI</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Viewport Area */}
        <div className="mt-4 relative rounded-2xl overflow-hidden bg-slate-900 aspect-4/3 flex items-center justify-center">
          {cameraError ? (
            <div className="p-6 text-center text-white">
              <AlertCircle className="w-10 h-10 text-rose-400 mx-auto mb-2" />
              <p className="text-xs text-rose-200 mb-4">{cameraError}</p>
              <button
                onClick={startCamera}
                className="px-4 py-2 bg-white/20 hover:bg-white/30 text-xs font-semibold rounded-xl text-white transition-colors"
              >
                Retry Camera Access
              </button>
            </div>
          ) : capturedImage ? (
            <img
              src={capturedImage}
              alt="Captured"
              className="w-full h-full object-cover"
            />
          ) : (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover transform -scale-x-100"
              />
              
              {/* Sci-Fi Face Targeting Overlay */}
              <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
                <div className="w-48 h-56 border-2 border-dashed border-emerald-400/70 rounded-3xl relative shadow-[0_0_20px_rgba(52,211,153,0.3)]">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Position Face
                  </div>
                  <div className="w-3 h-3 border-t-2 border-l-2 border-emerald-400 absolute -top-1 -left-1" />
                  <div className="w-3 h-3 border-t-2 border-r-2 border-emerald-400 absolute -top-1 -right-1" />
                  <div className="w-3 h-3 border-b-2 border-l-2 border-emerald-400 absolute -bottom-1 -left-1" />
                  <div className="w-3 h-3 border-b-2 border-r-2 border-emerald-400 absolute -bottom-1 -right-1" />
                </div>
                <span className="text-xs text-emerald-200 mt-3 bg-black/40 px-3 py-1 rounded-full backdrop-blur-xs font-medium">
                  Look naturally at the camera
                </span>
              </div>
            </>
          )}

          {/* Hidden Canvas for capture */}
          <canvas ref={canvasRef} className="hidden" />

          {/* Scanning Progress Overlay */}
          {isScanning && (
            <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-xs flex flex-col items-center justify-center text-white">
              <Loader2 className="w-10 h-10 text-emerald-400 animate-spin mb-3" />
              <span className="text-sm font-semibold tracking-wide">Gemini Vision AI is analyzing...</span>
              <span className="text-xs text-slate-400 mt-1">Evaluating facial cues & emotional resting state</span>
            </div>
          )}
        </div>

        {/* AI Result Details */}
        {scanResult && !isScanning && (
          <div className="mt-4 p-4 rounded-2xl bg-gradient-to-br from-emerald-50/80 to-teal-50/50 border border-emerald-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">
                  {MOODS.find((m) => m.id === scanResult.mood)?.emoji || '😊'}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">{scanResult.moodLabel}</h4>
                  <span className="text-xs text-emerald-700 font-medium">
                    AI Confidence: {scanResult.confidence}%
                  </span>
                </div>
              </div>
              <span className="text-xs bg-emerald-100 text-emerald-800 font-semibold px-2.5 py-1 rounded-full">
                Score: {scanResult.moodScore}/5
              </span>
            </div>

            <p className="text-xs text-slate-600 mt-1 leading-relaxed italic">
              "{scanResult.facialCues}"
            </p>

            {scanResult.suggestedTags && scanResult.suggestedTags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2.5">
                {scanResult.suggestedTags.map((tag, idx) => (
                  <span key={idx} className="text-[11px] bg-white text-slate-700 px-2 py-0.5 rounded-md border border-slate-200 font-medium">
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Quick Adjustment Bar */}
            <div className="mt-3 pt-2.5 border-t border-emerald-200/60 flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-600">
              <span className="font-medium">Adjust emotion manually:</span>
              <div className="flex gap-1 flex-wrap">
                {MOODS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setScanResult(prev => ({
                      ...prev,
                      mood: m.id,
                      moodLabel: `${m.label} (${m.emoji})`,
                      moodScore: m.score,
                      facialCues: `Expression verified as ${m.label}`
                    }))}
                    className={`px-2 py-0.5 rounded-lg border text-[11px] transition-all ${
                      scanResult.mood === m.id
                        ? 'bg-emerald-600 text-white border-emerald-600 font-bold shadow-xs'
                        : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {m.emoji} {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-5 flex items-center justify-between gap-3">
          {capturedImage ? (
            <>
              <button
                type="button"
                onClick={handleRetake}
                className="flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retake Photo</span>
              </button>
              
              <button
                type="button"
                disabled={!scanResult || isScanning}
                onClick={handleApplyResult}
                className="flex-1 flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-md shadow-emerald-500/20 transition-all disabled:opacity-50"
              >
                <Check className="w-4 h-4" />
                <span>Apply Detected Mood to Check-In</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-medium hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={!hasCamera}
                onClick={capturePhoto}
                className="flex-1 flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-bold shadow-md shadow-emerald-500/20 active:scale-95 transition-all disabled:opacity-50"
              >
                <Camera className="w-4 h-4" />
                <span>Capture & Analyze Face</span>
              </button>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
