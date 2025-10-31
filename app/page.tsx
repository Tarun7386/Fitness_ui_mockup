"use client";
import Image from "next/image";
import Header from "./components/Header";
import { useEffect, useRef } from "react";


export default function HomePage() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;

    let animationFrameId: number;
    let start: number | null = null;
    const duration = 15000; 
    const width = container.scrollWidth / 2;

    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const progress = (elapsed % duration) / duration;
      container.style.transform = `translateX(${-progress * width}px)`;
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const features = [
    {
      title: "Live Exercise Tracking",
      description: "Track your workout in real-time with AI-powered analytics and feedback.",
      icon: (
        <svg
          className="w-10 h-10 text-indigo-600"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 4v16m8-8H4" />
        </svg>
      ),
    },
    {
      title: "Automatic Workout Detection",
      description:
        "Automatically detect your exercises without needing to manually start the session.",
      icon: (
        <svg
          className="w-10 h-10 text-green-600"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      ),
    },
    {
      title: "Detailed Performance Metrics",
      description:
        "View your reps, sets, real-time heart rate, blood pressure, and receive form quality scores.",
      icon: (
        <svg
          className="w-10 h-10 text-pink-600"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 3h18v18H3z" />
          <path d="M9 9h6v6H9z" />
        </svg>
      ),
    },
    {
      title: "Session Feedback & Reports",
      description:
        "Download workout reports and provide feedback with star ratings and comments.",
      icon: (
        <svg
          className="w-10 h-10 text-yellow-600"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 21l-3-6h6l-3 6z" />
          <path d="M12 3v12" />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      

      <div className="relative h-[400px] rounded-lg overflow-hidden max-w-screen mx-auto select-none text-black">
  <Image
    src="/image.jpg"
    alt="Background"
    fill
    style={{ objectFit: "cover", objectPosition: "50% 50%" }}
    className="rounded-lg"
    priority
  />
  

</div>


      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-4 pb-16 mt-10">
        <a href="/dashboard"
  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
             bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold
             px-8 py-3 rounded-full shadow-lg
             hover:from-blue-700 hover:to-blue-600
             focus:outline-none focus:ring-4 focus:ring-blue-300
             transition duration-300 ease-in-out tracking-wider"
>
  Get Started
</a>



        {features.map(({ title, description, icon }) => (
          <div
            key={title}
            className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition cursor-default flex items-start gap-5"
          >
            
            <div>{icon}</div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{title}</h2>
              <p className="text-gray-600">{description}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}


