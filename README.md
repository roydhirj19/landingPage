# 🎥 RTSP Overlay Application

A full-stack web application for viewing live video streams with custom overlay support. Built with React, Flask, and MongoDB.

![Application Preview](https://img.shields.io/badge/Status-Complete-brightgreen)
![React](https://img.shields.io/badge/React-19.1.1-blue)
![Flask](https://img.shields.io/badge/Flask-Latest-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Latest-green)

## ✨ Features

- 🎥 **Live Video Streaming**: Support for RTSP and HLS video streams
- 🎨 **Custom Overlays**: Add text and image overlays to your video streams
- 💾 **Persistent Storage**: Save and manage overlay configurations with MongoDB
- 📱 **Responsive Design**: Beautiful, modern UI that works on all devices
- 🎯 **Real-time Positioning**: Overlays are positioned in real-time over the video
- 🌈 **Vibrant UI**: Colorful, high-contrast design with glass morphism effects
- ⚡ **Real-time Updates**: Live overlay management with instant feedback
- 🔧 **Error Handling**: Comprehensive error handling and loading states

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- Python (v3.8+)
- MongoDB (v4.4+)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd landingPage
   ```

2. **Backend Setup**
   ```bash
   cd server
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   cp env.sample .env
   python app.py
   ```

3. **Frontend Setup**
   ```bash
   cd ../client
   npm install
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## 📖 Documentation

- [**User Documentation**](USER_DOCUMENTATION.md) - Complete setup and usage guide
- [**API Documentation**](API_DOCUMENTATION.md) - Comprehensive API reference
- [**Configuration Guide**](server/config.py) - Environment and configuration options

## 🎯 Usage

1. **Enter a Stream URL**: Input an HLS stream URL (.m3u8) for best results
2. **Create Overlays**: Add text or image overlays with custom positioning
3. **Manage Overlays**: Save, update, and delete overlay configurations
4. **View Live Stream**: Watch your stream with overlays applied in real-time

## 🛠️ Tech Stack

### Frontend
- **React 19.1.1** - Modern UI framework
- **HLS.js** - Video streaming library
- **Axios** - HTTP client for API calls
- **CSS3** - Modern styling with animations and effects

### Backend
- **Flask** - Python web framework
- **MongoDB** - NoSQL database for overlay storage
- **Flask-CORS** - Cross-origin resource sharing
- **Flask-PyMongo** - MongoDB integration

## 📁 Project Structure

```
landingPage/
├── client/                     # React frontend
│   ├── src/
│   │   ├── components/         # Reusable React components
│   │   ├── pages/              # Page components
│   │   ├── api/                # API integration (Axios requests)
│   │   └── assets/             # Static assets (images, icons, CSS)
│   └── package.json
│ 
├── server/                     # Flask backend
│   ├── index.py                # Entry point to run Flask server
│   ├── app.py                  # Flask app factory, CORS, blueprint registration
│   ├── config.py               # Environment-based configuration
│   ├── requirements.txt        # Python dependencies
│   ├── .env                    # Environment variables (ignored by git)
│   ├── db/
│   │   └── index.py            # MongoDB connection setup
│   ├── routes/
│   │   └── overlay_routes.py   # API route definitions
│   ├── controllers/
│   │   └── overlay_controller.py # Business logic / request handling
│   ├── validators/
│   │   └── overlay_validator.py  # Input validation for overlays
│   └── models/
│       └── overplays_model.py    # Data serialization / MongoDB documents
│
├── API_DOCUMENTATION.md        # Backend API reference
├── USER_DOCUMENTATION.md       # User guide
└── README.md                   # Project overview and instructions

```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the `server` directory:

```env
MONGO_URI=mongodb://localhost:27017/rtsp_overlay_db
FLASK_ENV=development
FLASK_DEBUG=True
PORT=5000
HOST=0.0.0.0
```

### Stream URLs
- **HLS Streams**: `https://example.com/stream.m3u8` (Recommended)
- **RTSP Streams**: Require server-side conversion to HLS for web playback

## 🎨 UI Features

- **Vibrant Color Scheme**: High-contrast, colorful design
- **Glass Morphism**: Modern frosted glass effects
- **Smooth Animations**: CSS animations and transitions
- **Responsive Layout**: Mobile-friendly design
- **Loading States**: Comprehensive loading indicators
- **Error Handling**: User-friendly error messages

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| GET | `/health` | Simple health check |
| GET | `/api/overlays` | Get all overlays |
| POST | `/api/overlays` | Create new overlay |
| PUT | `/api/overlays/{id}` | Update overlay |
| DELETE | `/api/overlays/{id}` | Delete overlay |

## 🔍 Troubleshooting

### Common Issues
1. **Stream not loading**: Ensure the URL is accessible and supports CORS
2. **MongoDB connection failed**: Check if MongoDB is running
3. **CORS errors**: Verify backend server is running on port 5000
4. **Overlay not displaying**: Check image URLs are publicly accessible

### Getting Help
- Check the [User Documentation](USER_DOCUMENTATION.md) for detailed troubleshooting
- Review the [API Documentation](API_DOCUMENTATION.md) for backend integration
- Ensure all prerequisites are properly installed

## 🚀 Production Deployment

### Backend
- Use Gunicorn or similar WSGI server
- Configure reverse proxy (Nginx)
- Use MongoDB Atlas for cloud database
- Set `FLASK_ENV=production`

### Frontend
- Build production version: `npm run build`
- Deploy `dist` folder to web server
- Update API URL for production backend

