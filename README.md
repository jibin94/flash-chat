# AI Chatbot with Gemini

A responsive web-based chatbot powered by Google's Gemini AI with image analysis capabilities.

## Features

- **AI-Powered Chat** - Uses Gemini 2.5 Flash model for fast, intelligent responses
- **Image Analysis** - Upload and analyze images with AI vision
- **Rich Text Formatting** - Supports markdown (bold, italic, headers, lists)
- **Fully Responsive** - Full-screen design that works on all devices
- **Real-time Feedback** - Typing indicators and instant responses
- **Secure** - API keys stored in .env file (server-side)
- **Console Logging** - Request/response tracking for debugging
- **Smart Truncation Detection** - Warns when responses are cut off

## How It Works

### Architecture
```
User Browser (Frontend)          Node.js Server (Backend)          Google Gemini API
     |                                  |                                  |
     |-- Send message/image ----------->|                                  |
     |                                  |-- Forward to Gemini ------------>|
     |                                  |                                  |
     |                                  |<-- AI Response ------------------|
     |<-- Display formatted response ---|                                  |
```

### Components

1. **Frontend (index.html, app.js, style.css)**
   - User interface with chat messages, input field, and image upload
   - Handles user interactions and displays AI responses
   - Formats markdown text (bold, italic, lists, headers)
   - Shows image preview before sending

2. **Backend (server.js)**
   - Express.js server that proxies requests to Gemini API
   - Keeps API key secure (not exposed to browser)
   - Handles image encoding and API communication
   - Logs requests/responses for debugging

3. **Gemini API**
   - Processes text and image inputs
   - Generates AI responses (up to 8192 tokens ~6000 words)
   - Returns structured JSON with response and metadata

## Setup

### Prerequisites
- Node.js (v14 or higher)
- Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

### Installation

1. **Clone or download this project**

2. **Get your Gemini API key**
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Sign in with your Google account
   - Click "Create API Key"
   - Copy the key (starts with `AIza...`)

3. **Add API key to `.env` file**
   ```bash
   GEMINI_API_KEY=your-actual-api-key-here
   ```

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Start the server**
   ```bash
   npm start
   ```

6. **Open your browser**
   - Navigate to `http://localhost:8000`
   - Start chatting!

## Tips
- Responses are limited to ~6000 words
- If cut off, you'll see a warning - ask AI to continue
- Check browser console (F12) for detailed logs
- Check terminal for request/response tracking

## Configuration

### Token Limits
Edit `server.js` to change response length:
```javascript
maxOutputTokens: 8192  // ~6000 words (default)
```

### Model Selection
Change the Gemini model in `server.js`:

### Temperature
Adjust creativity in `server.js`:
```javascript
temperature: 0.7  // 0.0 = focused, 1.0 = creative
```

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **API**: Google Gemini AI
- **Dependencies**: cors, dotenv, express

## File Structure

```
AI-chatbot/
├── index.html          # Main HTML structure
├── style.css           # Responsive styling
├── app.js              # Frontend logic
├── server.js           # Backend API server
├── package.json        # Node.js dependencies
├── .env                # API key (create this)
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## Troubleshooting

**Issue**: "API Error: Check your API key"  
**Solution**: Verify your API key in `.env` file is correct

**Issue**: "PayloadTooLarge" error  
**Solution**: Image is too large - try a smaller image

**Issue**: Response is cut off  
**Solution**: Ask AI to continue, or request a shorter answer

**Issue**: Server won't start  
**Solution**: Make sure port 8000 is not in use, or change port in `server.js`

