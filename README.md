## 📖 How to Use

### Getting Started
1. **Input Text**: Paste any article, email, or document into the text box
2. **Set Your Speed**: Start at 300-400 WPM if you're new to speed reading
3. **Choose Your Theme**: Select Day or Night mode based on your preference
4. **Hit Start**: Click "Start Reading" to enter the reader view

### Reading Tips
- **Focus on the Red Letter**: Keep your eyes fixed on the red character
- **Trust Your Peripheral Vision**: Let your brain absorb the full word
- **Start Slow**: Begin at 300 WPM and gradually increase
- **Practice Regularly**: Your brain adapts quickly with consistent use
- **Use Rewind**: Don't worry about missing words—just pause and it auto-rewinds

## 🧠 The Science Behind It

### RSVP Technology
Traditional reading requires your eyes to move (saccade) across each line of text. These eye movements consume time and energy. RSVP eliminates saccades by presenting words sequentially at a fixed point, allowing your brain to process information faster.

### The Red Anchor (ORP) Algorithm
The **Optimal Recognition Point** is the character in a word that your brain uses to identify the entire word most efficiently. FocusFlow calculates the ORP for each word and highlights it in red, training your eyes to fixate on a single point while your brain processes the complete word.

**ORP Calculation:**
- 1-letter words: 1st character
- 2-5 letter words: 2nd character
- 6-9 letter words: 3rd character
- 10-13 letter words: 4th character
- 14+ letter words: 5th character

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

[![Netlify Status](https://api.netlify.com/api/v1/badges/02520855-7d4b-48b2-9b46-a4866defc5b5/deploy-status)](https://app.netlify.com/projects/flash-reader/deploys)
