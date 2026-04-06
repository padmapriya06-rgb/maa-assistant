export function speak(text, setSpeaking) {
  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(text);
  
  // Set voice properties for calm, female voice
  speech.lang = "en-IN";
  speech.pitch = 1.2;  // Slightly higher for female voice
  speech.rate = 0.9;   // Slightly slower for clear speech
  speech.volume = 0.9; // Good volume level

  // Try to find and use a female voice
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    // Prefer female voices
    const femaleVoice = voices.find(voice => 
      voice.name.toLowerCase().includes('female') || 
      voice.name.toLowerCase().includes('woman') ||
      voice.name.toLowerCase().includes('samantha') ||
      voice.name.toLowerCase().includes('victoria') ||
      voice.name.toLowerCase().includes('moira') ||
      voice.name.toLowerCase().includes('zira')
    );
    
    if (femaleVoice) {
      speech.voice = femaleVoice;
    } else {
      // Use any available voice as fallback
      speech.voice = voices[0];
    }
  }

  speech.onstart = () => {
    if (setSpeaking) setSpeaking(true);
  };

  speech.onend = () => {
    if (setSpeaking) setSpeaking(false);
  };

  speech.onerror = (event) => {
    console.error('Speech synthesis error:', event.error);
    if (setSpeaking) setSpeaking(false);
  };

  window.speechSynthesis.speak(speech);
}
