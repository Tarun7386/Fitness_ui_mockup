"use client";

import { useState, useEffect, useRef } from "react";
import Header from "../components/Header";

const Camera = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
    <circle cx="12" cy="13" r="4" />
  </svg>
);

const Video = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="5" width="15" height="14" rx="2" ry="2" />
    <path d="M23 7l-6 5 6 5V7z" />
  </svg>
);

export default function WorkoutTracker() {
  const [showSummaryModal, setShowSummaryModal] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState("");

 
  const handleEndSession = () => {
    setIsStarted(false);
    setIsPaused(false);
    setTimeElapsed(0);
    setLiveEnabled(false);
    setShowDownloadModal(true);
    setShowSummaryModal(true);
  };


  const handleDownloadReport = () => {
    
    setShowDownloadModal(false);
  };
  const handleProceedToFeedback = () => {
    setShowSummaryModal(false);
    setShowFeedbackModal(true);
  };
  const handleSubmitFeedback = () => {
    
    setShowFeedbackModal(false);
    setRating(0);
    setFeedbackText("");
  };

  const Star = ({ index }: { index: number }) => {
    const fill =
      index <= (hoverRating || rating) ? "text-yellow-400" : "text-gray-300";
    return (
      <svg
        onClick={() => setRating(index)}
        onMouseEnter={() => setHoverRating(index)}
        onMouseLeave={() => setHoverRating(0)}
        className={`w-8 h-8 cursor-pointer ${fill}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.974a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.388 2.462a1 1 0 00-.364 1.118l1.287 3.973c.3.922-.755 1.688-1.538 1.118L10 13.347l-3.388 2.462c-.783.57-1.838-.196-1.538-1.118l1.287-3.973a1 1 0 00-.364-1.118L3.61 9.4c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.974z" />
      </svg>
    );
  };

  const [currentSet] = useState<number>(2);
  const [currentRep] = useState<number>(8);

  const [videoIndex] = useState<number>(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [liveEnabled, setLiveEnabled] = useState<boolean>(true);
  const [timeElapsed, setTimeElapsed] = useState(0);
  
  const [howToError, setHowToError] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isStarted, setIsStarted] = useState<boolean>(false);

  useEffect(() => {
    if (!isStarted || isPaused) return;
    const timer = setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isStarted, isPaused]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const totalReps = 12;
  const repProgress = (currentRep / totalReps) * 100;
  const repQuality = 92;


  useEffect(() => {
    let mounted = true;

    if (!isStarted) {
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
        setStream(null);
        setLiveEnabled(false);
      }
      return;
    }

    async function initializeCamera() {
      if (!navigator.mediaDevices?.getUserMedia) return;

      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
          audio: false,
        });

        if (!mounted) {
          mediaStream.getTracks().forEach((t) => t.stop());
          return;
        }

        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
          await videoRef.current.play().catch(() => {});
        }

        setStream(mediaStream);
        setLiveEnabled(true);
      } catch (err) {
        console.warn("Could not access camera:", err);
        setLiveEnabled(false);
      }
    }

    if (isStarted && !stream) {
      initializeCamera();
    }

    return () => {
      mounted = false;
    };
  }, [isStarted, stream]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (stream && vid.srcObject !== stream) {
      vid.srcObject = stream;
    }
    if (isPaused) {
      vid.pause();
    } else {
      vid.play().catch(() => {});
    }
  }, [stream, isPaused]);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Header timeElapsed={timeElapsed} />
      <div className="flex flex-col lg:flex-row min-h-screen">
        <div className="w-full lg:w-2/5 p-8 lg:p-10 flex flex-col bg-[#f3f7ff] text-zinc-900 lg:sticky lg:top-0 lg:h-screen">
          <div className="">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-4xl font-semibold mb-1 text-zinc-900">
                Squats
              </h1>

              <div className="flex items-center gap-2"></div>
              <div className="mb-2 flex flex-col items-center text-center">
                <span className="text-xs text-black uppercase tracking-wide font-bold">
                  TIME Elapsed
                </span>
                <div className="mt-3 inline-flex items-center gap-4">
                  <div className="px-5 py-3 rounded-2xl bg-black ring-1 ring-amber-400/8 shadow-[0_18px_50px_rgba(249,115,22,0.06)]">
                    <span className="text-4xl font-extrabold text-white tabular-nums">
                      {formatTime(timeElapsed)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-2xl p-8 mb-6 border border-blue-200 transition-all duration-300 ease-in-out hover:shadow-lg hover:scale-105">
            <div className="grid grid-cols-2 gap-16 mb-7">
              <div>
                <div className="text-xs text-indigo-400 mb-2 uppercase tracking-widest font-semibold select-none">
                  SET
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl font-extrabold text-indigo-900 select-text">
                    {currentSet}
                  </span>
                  <span className="text-xl text-indigo-400 font-semibold select-none">
                    / 3
                  </span>
                </div>
              </div>

              <div>
                <div className="text-xs text-indigo-400 mb-2 uppercase tracking-widest font-semibold select-none">
                  REPS
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl font-extrabold text-indigo-900 select-text">
                    {currentRep}
                  </span>
                  <span className="text-xl text-indigo-400 font-semibold select-none">
                    / {totalReps}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3 max-w-3xl mx-auto">
                <span className="text-sm text-indigo-500 uppercase tracking-wide font-medium select-none">
                  Progress
                </span>
                <span className="text-sm text-indigo-700 font-semibold select-none">
                  {Math.round(repProgress)}%
                </span>
              </div>

              <div className="relative h-4 bg-indigo-200 rounded-full overflow-hidden shadow-inner max-w-3xl mx-auto">
                <div
                  className="h-full bg-indigo-600 rounded-full transition-all duration-600 ease-in-out"
                  style={{ width: `${repProgress}%` }}
                />
               
                <div
                  className="absolute -top-6 text-indigo-700 font-bold text-xs bg-indigo-100 px-2 py-1 rounded-xl shadow-md select-none transition-left duration-600 ease-in-out"
                  style={{ left: `calc(${repProgress}% - 1rem)` }}
                >
                  {Math.round(repProgress)}%
                </div>
              </div>
            </div>
          </div>

      
          <div className="bg-emerald-50 rounded-2xl p-8 mb-6 border border-emerald-200 transition-all duration-300 ease-in-out hover:shadow-lg hover:scale-105">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-emerald-600"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="12" cy="12" r="10" stroke="none" />
                  <path
                    d="M9 12l2 2l4-4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-xs font-medium text-emerald-700 uppercase tracking-wider">
                  Form Quality
                </span>
              </div>
              <span className="text-2xl font-semibold text-emerald-600">
                {repQuality}%
              </span>
            </div>
            <div className="h-1.5 bg-emerald-100 rounded-full overflow-hidden mb-3">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${repQuality}%` }}
              />
            </div>
            <p className="text-xs text-emerald-700">
              Excellent depth and control
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 mb-8 border border-blue-200 shadow-lg shadow-blue-400/20 transition transform hover:scale-[1.02] hover:shadow-blue-600/30 duration-300 ease-in-out max-w-xl mx-auto">
            <div className="flex items-start gap-5">
              <div className="p-4 bg-gradient-to-tr from-blue-600 to-indigo-700 rounded-xl shadow-lg shadow-blue-600/40 flex-shrink-0 animate-pulse">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <p className="text-base text-blue-900 font-semibold tracking-wide select-none">
                    AI Coach
                  </p>
                  <div
                    className="h-2 w-2 rounded-full bg-blue-300 animate-pulse"
                    aria-hidden="true"
                  ></div>
                  <p className="text-sm text-blue-500 font-medium select-none">
                    Real-time feedback
                  </p>
                </div>
                <p className="text-base text-blue-800 leading-relaxed tracking-wide">
                  Keep your back straight and push from your heels
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-3/5 p-8 lg:p-4 flex flex-col gap-6 bg-[#ebf1fd]">
  
          <div className="flex-1 bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800">
            <div className="px-5 py-3 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Camera className="w-4 h-4 text-zinc-400" />
                <span className="text-sm font-medium text-zinc-300">
                  Live Camera
                </span>
                {isStarted && (
                  <div className="flex items-center gap-2 ml-4">
                    <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></div>
                    <span className="text-xs font-semibold text-emerald-400">
                      Auto-detect ON
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3">
                {isStarted ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsPaused((prev) => !prev)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                        isPaused
                          ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                          : "bg-amber-500 hover:bg-amber-600 text-white"
                      } flex items-center gap-1`}
                    >
                     
                      {isPaused ? (
                        <svg
                          className="w-4 h-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M6 19h4V5H6v14zM14 5v14h4V5h-4z" />
                        </svg>
                      ) : (
                        <svg
                          className="w-4 h-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polygon points="5 3 19 12 5 21 5 3" />
                        </svg>
                      )}
                      {isPaused ? "Resume" : "Pause"}
                    </button>
                    <button
                      onClick={handleEndSession}
                      className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1"
                    >
                      
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                      End
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setIsStarted(true);
                      setIsPaused(false);
                    }}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1"
                  >
                    
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    Start Session
                  </button>
                )}
              </div>
              {showDownloadModal && (
                <div className="fixed text-black inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                  <div className="bg-white rounded-lg p-8 shadow-lg max-w-sm w-full text-center">
                    <h2 className="text-xl text-black font-bold mb-4">
                      Workout Completed
                    </h2>
                    <p className="mb-6">
                      Would you like to download your workout report?
                    </p>
                    <button
                      onClick={handleDownloadReport}
                      className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                    >
                      Download Report
                    </button>
                    <button
                      onClick={() => setShowDownloadModal(false)}
                      className="mt-4 px-6 py-1 text-gray-600 hover:underline"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {showSummaryModal && (
                <div className="fixed inset-0 text-black bg-black bg-opacity-50 flex items-center justify-center z-50">
                  <div className="bg-white rounded-lg p-8 max-w-lg w-full text-center">
                    <h2 className="text-2xl font-bold mb-4">Session Summary</h2>
                    <p className="mb-2">Heart Rate: 120 bpm</p>
                    <p className="mb-2">Blood Pressure: 120/80 mmHg</p>
                    <p className="mb-6">
                      Keep up the great work! Remember to stay hydrated.
                    </p>
                    <button
                      onClick={handleProceedToFeedback}
                      className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                    >
                      Provide Feedback
                    </button>
                    <button
                      onClick={() => setShowSummaryModal(false)}
                      className="mt-4 px-6 py-1 text-gray-600 hover:underline"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}

             
              {showFeedbackModal && (
                <div className="fixed text-black inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                  <div className="bg-white rounded-lg p-8 max-w-lg w-full text-center">
                    <h2 className="text-2xl font-bold mb-4">
                      Session Feedback
                    </h2>
                    <div className="flex justify-center mb-6">
                      {[1, 2, 3, 4, 5].map((idx) => (
                        <Star key={idx} index={idx} />
                      ))}
                    </div>
                    <textarea
                      rows={5}
                      value={feedbackText}
                      onChange={(e) => setFeedbackText(e.target.value)}
                      placeholder="Write your feedback..."
                      className="w-full border border-gray-300 rounded-md p-2 mb-4 resize-none"
                    />
                    <button
                      onClick={handleSubmitFeedback}
                      disabled={rating === 0 || feedbackText.trim() === ""}
                      className={`px-6 py-2 rounded-md text-white ${
                        rating === 0 || feedbackText.trim() === ""
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-green-600 hover:bg-green-700"
                      } transition`}
                    >
                      Submit Feedback
                    </button>
                    <button
                      onClick={() => setShowFeedbackModal(false)}
                      className="mt-4 px-6 py-1 text-gray-600 hover:underline"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
            <div className="relative w-full h-full min-h-[350px] lg:min-h-[450px] bg-black flex items-center justify-center">
            
              {liveEnabled && stream ? (
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  playsInline
                />
              ) : (
                <video
                  key={videoIndex}
                  className="w-full h-full object-contain"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              )}
            </div>
          </div>

        
          <div className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800">
            <div className="px-5 py-3 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Video className="w-4 h-4 text-zinc-400" />
                <span className="text-sm font-medium text-zinc-300">
                  How to Perform
                </span>
              </div>
            </div>
            <div className="relative w-full aspect-video bg-black">
              {howToError && (
                <div className="absolute inset-0 flex items-center justify-center bg-zinc-900/80 z-20">
                  <div className="text-center p-4">
                    <p className="text-sm text-red-400 font-medium mb-2">
                      Video failed to load
                    </p>
                    <p className="text-xs text-zinc-300">
                      Make sure <code>/public/sample_video.mp4</code> exists and
                      is accessible.
                    </p>
                  </div>
                </div>
              )}
              <video
                className="w-full h-full object-contain"
                controls
                loop
                onError={() => setHowToError(true)}
              >
                <source src="/sample_video.mp4" type="video/mp4" />
                <track
                  kind="subtitles"
                  src="/sample_video.vtt"
                  srcLang="en"
                  label="English"
                  default
                />
              </video>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
