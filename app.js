const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const imageBtn = document.getElementById('imageBtn');
const imageInput = document.getElementById('imageInput');
const imagePreviewContainer = document.getElementById('imagePreviewContainer');
const imagePreview = document.getElementById('imagePreview');
const removeImageBtn = document.getElementById('removeImageBtn');

let selectedImage = null;

imageBtn.addEventListener('click', () => imageInput.click());

imageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            selectedImage = event.target.result.split(',')[1];
            imagePreview.src = event.target.result;
            imagePreviewContainer.style.display = 'block';
            imageBtn.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            imageBtn.style.color = 'white';
        };
        reader.readAsDataURL(file);
    }
});

removeImageBtn.addEventListener('click', () => {
    selectedImage = null;
    imageInput.value = '';
    imagePreviewContainer.style.display = 'none';
    imageBtn.style.background = '#f1f3f4';
    imageBtn.style.color = '#667eea';
});

userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

sendBtn.addEventListener('click', sendMessage);

async function sendMessage() {
    const message = userInput.value.trim();
    if (!message && !selectedImage) return;

    const imageToSend = selectedImage;

    if (imageToSend) {
        addMessage(message || 'Analyzing image...', 'user', imageToSend);
    } else {
        addMessage(message, 'user');
    }
    
    userInput.value = '';
    userInput.style.height = 'auto';
    
    // Clear image preview immediately
    selectedImage = null;
    imagePreviewContainer.style.display = 'none';
    imageBtn.style.background = '#f1f3f4';
    imageBtn.style.color = '#667eea';
    imageInput.value = '';
    
    sendBtn.disabled = true;

    showTypingIndicator();

    try {
        const parts = [];
        if (message) parts.push({ text: message });
        if (imageToSend) {
            parts.push({
                inline_data: {
                    mime_type: 'image/jpeg',
                    data: imageToSend
                }
            });
        }

        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts }]
            })
        });

        const data = await response.json();
        removeTypingIndicator();

        if (!response.ok) {
            addMessage(`API Error: ${data.error?.message || 'Check your API key'}`, 'bot');
            console.error('API Error:', data);
            return;
        }

        if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
            const botMessage = data.candidates[0].content.parts[0].text;
            const finishReason = data.candidates[0]?.finishReason;
            
            addMessage(botMessage, 'bot');
            
            if (finishReason === 'MAX_TOKENS' || data.truncated) {
                addMessage('⚠️ Response was cut off due to length limit. Ask me to continue or rephrase for a shorter answer.', 'bot');
            }
        } else if (data.error) {
            addMessage(`Error: ${data.error.message || 'API request failed'}`, 'bot');
            console.error('API Error:', data.error);
        } else {
            addMessage('No response from AI. Check console for details.', 'bot');
            console.log('Full response:', JSON.stringify(data, null, 2));
        }
    } catch (error) {
        removeTypingIndicator();
        addMessage('Error connecting to AI. Please check your API key.', 'bot');
        console.error('Error:', error);
    }

    sendBtn.disabled = false;
}

function addMessage(text, sender, imageData = null) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = sender === 'user' ? 'U' : 'AI';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    
    if (imageData) {
        const img = document.createElement('img');
        img.src = `data:image/jpeg;base64,${imageData}`;
        img.className = 'image-preview';
        content.appendChild(img);
    }
    
    if (text) {
        const textDiv = document.createElement('div');
        if (sender === 'bot') {
            textDiv.innerHTML = formatText(text);
        } else {
            textDiv.textContent = text;
        }
        content.appendChild(textDiv);
    }
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    chatMessages.appendChild(messageDiv);
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function formatText(text) {
    return text
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/###\s(.+)/g, '<h3>$1</h3>')
        .replace(/##\s(.+)/g, '<h2>$1</h2>')
        .replace(/^\*\s(.+)/gm, '<li>$1</li>')
        .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
        .replace(/\n\n/g, '<br><br>')
        .replace(/\n/g, '<br>');
}

function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot';
    typingDiv.id = 'typing-indicator';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = 'AI';
    
    const indicator = document.createElement('div');
    indicator.className = 'message-content';
    indicator.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';
    
    typingDiv.appendChild(avatar);
    typingDiv.appendChild(indicator);
    chatMessages.appendChild(typingDiv);
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) indicator.remove();
}

userInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = Math.min(this.scrollHeight, 120) + 'px';
});
