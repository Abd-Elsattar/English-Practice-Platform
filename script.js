
// Play pronunciation using browser SpeechSynthesis
function playWord(word) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US';
    speechSynthesis.speak(utterance);
}

// Simulated pronunciation evaluation
function recordPronunciation(word) {
    alert("🎧 Simulating pronunciation recording...");
    const ratingEl = document.getElementById("rating-" + word);
    const stars = Math.floor(Math.random() * 5) + 1;
    ratingEl.innerHTML = "⭐️".repeat(stars);
}
