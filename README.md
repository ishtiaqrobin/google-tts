# Google TTS System

A production-ready Text-to-Speech (TTS) system built with Next.js, featuring Google's Gemini API integration, modern UI components, and comprehensive error handling.

## 🚀 Features

- **Modern UI**: Built with Next.js 14, Tailwind CSS, and ShadcnUI components
- **Google AI Integration**: Uses Google's Gemini API for high-quality speech generation
- **Multiple Voices**: Support for various languages and voice types
- **Real-time Generation**: Live progress tracking and status updates
- **Audio Playback**: Built-in audio player with play/pause controls
- **Download Support**: Download generated audio files
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Error Handling**: Comprehensive error handling and user feedback
- **Production Ready**: Optimized for deployment with proper configuration

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **UI Components**: ShadcnUI
- **TypeScript**: Full type safety
- **Build Tool**: Turbopack for fast development
- **API**: Google Gemini API for speech generation

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Google API key with Gemini API access

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd google-tts-system
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Setup

Copy the example environment file and configure your API key:

```bash
cp env.example .env.local
```

Edit `.env.local` and add your Google API key:

```env
GOOGLE_API_KEY=your_actual_google_api_key_here
```

### 4. Get Google API Key

1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Create a new project or select an existing one
3. Generate an API key
4. Copy the key to your `.env.local` file

### 5. Run the Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
├── app/
│   ├── api/
│   │   └── tts/
│   │       └── route.ts          # TTS API endpoint
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main TTS interface
├── components/
│   └── ui/                       # ShadcnUI components
├── lib/
│   └── utils.ts                  # Utility functions
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## 🎯 Usage

### Basic Usage

1. **Enter Text**: Type or paste the text you want to convert to speech
2. **Select Voice**: Choose from available voice options and languages
3. **Generate**: Click "Generate Speech" to create the audio
4. **Play/Download**: Use the built-in player or download the audio file

### Supported Features

- **Text Length**: Up to 5,000 characters per request
- **Multiple Languages**: English, Spanish, French, German, Italian, Portuguese, Japanese, Korean, Chinese
- **Voice Types**: Male and female voices for supported languages
- **Audio Format**: MP3 output format
- **Real-time Feedback**: Progress indicators and status updates

## 🔧 Configuration

### Environment Variables

| Variable                  | Description                        | Required |
| ------------------------- | ---------------------------------- | -------- |
| `GOOGLE_API_KEY`          | Your Google API key for Gemini API | Yes      |
| `NEXT_PUBLIC_APP_NAME`    | Application name                   | No       |
| `NEXT_PUBLIC_APP_VERSION` | Application version                | No       |

### Voice Options

The system supports various voice options:

- **English (US/UK)**: Multiple male and female voices
- **European Languages**: Spanish, French, German, Italian
- **Asian Languages**: Japanese, Korean, Chinese
- **Other Languages**: Portuguese (Brazil)

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

The application can be deployed to any platform that supports Next.js:

- **Netlify**: Use the Next.js build command
- **Railway**: Connect your GitHub repository
- **DigitalOcean App Platform**: Deploy with automatic builds
- **AWS/GCP/Azure**: Use container deployment

### Build Commands

```bash
# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🛡️ Security Considerations

- **API Key Protection**: Never expose your Google API key in client-side code
- **Rate Limiting**: Consider implementing rate limiting for production use
- **Input Validation**: All text inputs are validated and sanitized
- **Error Handling**: Comprehensive error handling prevents information leakage

## 🐛 Troubleshooting

### Common Issues

1. **API Key Error**

   - Ensure your Google API key is correctly set in `.env.local`
   - Verify the key has Gemini API access enabled

2. **Build Errors**

   - Clear `.next` folder and reinstall dependencies
   - Check Node.js version compatibility

3. **Audio Playback Issues**
   - Ensure your browser supports the audio format
   - Check browser console for JavaScript errors

### Debug Mode

Enable debug logging by setting:

```env
NODE_ENV=development
```

## 📝 API Reference

### POST /api/tts

Generate speech from text using Google's Gemini API.

**Request Body:**

```json
{
  "text": "Hello, world!",
  "voice": "en-US-Standard-A"
}
```

**Response:**

```json
{
  "audio": "base64_encoded_audio_data",
  "success": true
}
```

**Error Response:**

```json
{
  "error": "Error message",
  "success": false
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Google AI](https://ai.google.dev/) for the Gemini API
- [Next.js](https://nextjs.org/) for the React framework
- [ShadcnUI](https://ui.shadcn.com/) for the UI components
- [Tailwind CSS](https://tailwindcss.com/) for styling

## 📞 Support

If you encounter any issues or have questions:

1. Check the [troubleshooting section](#-troubleshooting)
2. Search existing [GitHub issues](https://github.com/your-repo/issues)
3. Create a new issue with detailed information

---

**Made with ❤️ using Next.js and Google AI**
