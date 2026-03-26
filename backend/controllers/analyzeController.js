import History from '../models/History.js';
import OpenAI from 'openai';

// Initialize OpenAI conditionally, it will use process.env.OPENAI_API_KEY
let openai;
try {
  openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || 'dummy-key' });
} catch (error) {
  console.log('OpenAI initialization warning:', error.message);
}

export const analyzeResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a PDF file' });
    }

    // In a real application, you would parse the PDF buffer here.
    // For simplicity in this demo, we mock the extracted text if parsing isn't available.
    // const pdfData = await pdfParse(req.file.buffer);
    // const extractedText = pdfData.text;
    
    const extractedText = `Mock extracted resume content for ${req.file.originalname}. Size: ${req.file.size} bytes.`;

    // Process with OpenAI
    // const completion = await openai.chat.completions.create({
    //   model: 'gpt-3.5-turbo',
    //   messages: [
    //     { role: 'system', content: 'You are an expert resume reviewer and ATS system.' },
    //     { role: 'user', content: `Analyze the following resume and provide an ATS score out of 100, key strengths, and areas for improvement. Format as JSON with keys: score, strengths, improvements.\n\nResume:\n${extractedText}` }
    //   ]
    // });
    
    // Mocking OpenAI response for setup without real key
    let analysisData = {
      score: 85,
      strengths: ['Great experience', 'Good formatting', 'Relevant skills'],
      improvements: ['Add more metrics to achievements', 'Include a summary section', 'Detail leadership roles']
    };

    try {
      if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
          const completion = await openai.chat.completions.create({
             model: 'gpt-3.5-turbo',
             messages: [
               { role: 'system', content: 'You are an expert resume reviewer and ATS system.' },
               { role: 'user', content: `Analyze the following resume and provide an ATS score out of 100, key strengths, and areas for improvement. Format as JSON with keys: score, strengths, improvements.\n\nResume:\n${extractedText}` }
             ]
          });
          const content = completion.choices[0].message.content;
          try {
             analysisData = JSON.parse(content);
          } catch(e) {
             console.log('OpenAI response was not proper JSON, using text instead.');
             analysisData = { rawOutput: content };
          }
      }
    } catch(err) {
      console.log('OpenAI request failed, falling back to mock data:', err.message);
    }

    // Save to History
    const history = await History.create({
      user: req.user._id,
      type: 'resume',
      originalTitle: req.file.originalname,
      originalContent: extractedText,
      analysisResult: analysisData
    });

    res.status(201).json(history);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error processing resume' });
  }
};

export const analyzeQuery = async (req, res) => {
  try {
    const { query } = req.body;
    
    if (!query) {
       return res.status(400).json({ message: 'Query is required' });
    }

    let analysisData = {
      summary: 'Mock summary of the topic.',
      keyPoints: ['Point 1', 'Point 2', 'Point 3'],
      furtherReading: ['Topic A', 'Topic B']
    };

    try {
      if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
          const completion = await openai.chat.completions.create({
             model: 'gpt-3.5-turbo',
             messages: [
               { role: 'system', content: 'You are an expert AI study assistant.' },
               { role: 'user', content: `Analyze the following study topic or query and provide a summary, key points, and suggested further reading. Format as JSON with keys: summary, keyPoints, furtherReading.\n\nQuery:\n${query}` }
             ]
          });
          const content = completion.choices[0].message.content;
           try {
             analysisData = JSON.parse(content);
          } catch(e) {
             console.log('OpenAI response was not proper JSON, using text instead.');
             analysisData = { rawOutput: content };
          }
      }
    } catch(err) {
      console.log('OpenAI request failed, falling back to mock data:', err.message);
    }
    
    const history = await History.create({
      user: req.user._id,
      type: 'study',
      originalTitle: 'Study Query',
      originalContent: query,
      analysisResult: analysisData
    });

    res.status(201).json(history);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error processing query' });
  }
};
