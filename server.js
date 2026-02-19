import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(express.static('.'));

app.post('/api/chat', async (req, res) => {
    try {
        console.log('Request:', req.body.contents[0].parts[0].text || 'Image input');
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...req.body,
                    generationConfig: {
                        temperature: 0.7,
                        maxOutputTokens: 8192
                    },
                    safetySettings: [
                        { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
                        { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
                        { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
                        { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' }
                    ]
                })
            }
        );
        const data = await response.json();
        
        const finishReason = data.candidates?.[0]?.finishReason;
        const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response';
        
        console.log('Finish Reason:', finishReason);
        console.log('Response:', responseText);
        
        res.json(data);
    } catch (error) {
        console.error('Server error:', error);
        res.status(500).json({ error: { message: error.message } });
    }
});

app.listen(8000, () => console.log('Server running on http://localhost:8000'));
