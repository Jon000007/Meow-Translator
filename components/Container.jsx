"use client";
import { useState, useRef } from "react";

export default function Container() {
  const [input, setInput] = useState("");
  const [meowText, setMeowText] = useState("");
  const [selectedAudio, setSelectedAudio] = useState(""); // store chosen audio path
  const audioRef = useRef(null); // actual <audio> element
  const bufferRef = useRef(null); // buffer Audio object

  const meowArr = ["/meow1.mp3", "/meow2.mp3", "/meow3.mp3"];

  // Convert input to "meow" string and select random audio
  const handleConvert = () => {
    if (!input.trim()) {
      alert("Please enter some text to convert.")
    return};

    const words = input.trim().split(/\s+/).map(() => "meow");
    setMeowText(words.join(" "));

    // Pick a random audio file once per conversion
    const randomMeow = meowArr[Math.floor(Math.random() * meowArr.length)];
    setSelectedAudio(randomMeow);
    console.log("Selected audio for this conversion:", randomMeow);

    // Preload audio into buffer
    bufferRef.current = new Audio(randomMeow);
    bufferRef.current.load(); // start buffering
  };

  // Play the buffered audio
  const handlePlay = () => {
    if (!bufferRef.current) return;

    if (audioRef.current) {
      audioRef.current.src = bufferRef.current.src; // use preloaded buffer
      audioRef.current.play();
    }
  };

  // Pause/Resume
  const handlePauseResume = () => {
    if (audioRef.current) {
      if (audioRef.current.paused) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  };

  return (
    <div className="flex justify-center items-start sm:items-center w-full min-h-[calc(100vh-70px)] px-4 sm:px-6 py-6 sm:py-10 bg-yellow-200">
      <div className="nes-container is-rounded w-full max-w-full sm:max-w-md md:max-w-lg lg:max-w-xl bg-yellow-100 p-4 sm:p-6 md:p-8 space-y-4">
        <p className="title text-center sm:text-left">Meow Translator 🐱</p>

        {/* Input */}
        <textarea
          className="nes-textarea w-full resize-none"
          rows={4}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type something to translate into meow..."
        />

        {/* Convert button */}
        <button
          className="nes-btn is-primary w-full sm:w-auto sm:px-8"
          onClick={handleConvert}
        >
          Convert to Meow
        </button>

        {/* Controls */}
        {meowText && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
            <button className="nes-btn is-success w-full sm:w-auto" onClick={handlePlay}>
              ▶ Play
            </button>
            <button className="nes-btn is-warning w-full sm:w-auto" onClick={handlePauseResume}>
              ⏯ Pause/Resume
            </button>
          </div>
        )}

        {/* Hidden audio element */}
        <audio ref={audioRef} />
      </div>
    </div>
  );
}
