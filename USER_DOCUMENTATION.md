# RTSP Overlay Application - User Guide

## Overview
The RTSP Overlay Application is a full-stack web application that allows you to view live video streams and add custom overlays (text and images) on top of the video. It supports both RTSP and HLS video streams with a beautiful, modern interface.

## Features
- 🎥 **Live Video Streaming**: Support for RTSP and HLS streams
- 🎨 **Custom Overlays**: Add text and image overlays to your video streams
- 💾 **Persistent Storage**: Save and manage overlay configurations
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🎯 **Real-time Positioning**: Overlays are positioned in real-time over the video
- 🌈 **Beautiful UI**: Vibrant, colorful interface with glass morphism effects

## Prerequisites
Before setting up the application, ensure you have the following installed:

### Required Software
- **Node.js** (version 16 or higher)
- **Python** (version 3.8 or higher)
- **MongoDB** (version 4.4 or higher)
- **Git** (for cloning the repository)

### Optional but Recommended
- **MongoDB Compass** (for database management)
- **Postman** (for API testing)

## Installation Guide

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd landingPage
```

### Step 2: Backend Setup (Python/Flask)

1. **Navigate to the server directory:**
   ```bash
   cd server
   ```

2. **Create a virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment:**
   - **Windows:**
     ```bash
     venv\Scripts\activate
     ```
   - **macOS/Linux:**
     ```bash
     source venv/bin/activate
     ```

4. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Set up environment configuration:**
   ```bash
   cp env.sample .env
   ```
   
   Edit the `.env` file with your MongoDB connection details:
   ```env
   MONGO_URI=mongodb://localhost:27017/rtsp_overlay_db
   FLASK_ENV=development
   FLASK_DEBUG=True
   PORT=5000
   HOST=0.0.0.0
   ```

### Step 3: Frontend Setup (React)

1. **Navigate to the client directory:**
   ```bash
   cd ../client
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

### Step 4: Database Setup

1. **Start MongoDB service:**
   - **Windows:** Start MongoDB service from Services or run `mongod`
   - **macOS:** `brew services start mongodb-community`
   - **Linux:** `sudo systemctl start mongod`

2. **Verify MongoDB is running:**
   ```bash
   mongosh
   ```

## Running the Application

### Start the Backend Server
1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Activate the virtual environment (if not already active):
   ```bash
   # Windows
   venv\Scripts\activate
   
   # macOS/Linux
   source venv/bin/activate
   ```

3. Start the Flask server:
   ```bash
   python app.py
   ```

   The backend server will start on `http://localhost:5000`

### Start the Frontend Application
1. Open a new terminal and navigate to the client directory:
   ```bash
   cd client
   ```

2. Start the React development server:
   ```bash
   npm run dev
   ```

   The frontend application will start on `http://localhost:5173`

## Using the Application

### 1. Accessing the Application
Open your web browser and navigate to `http://localhost:5173`

### 2. Inputting a Stream URL

#### For HLS Streams (Recommended for Web)
- Enter an HLS stream URL (usually ending with `.m3u8`)
- Example: `https://example.com/stream.m3u8`

#### For RTSP Streams
- **Note**: RTSP streams require server-side conversion to HLS for web playback
- The application will show a helpful message explaining this requirement
- Consider using tools like FFmpeg to convert RTSP to HLS:
  ```bash
  ffmpeg -i rtsp://your-stream-url -c copy -f hls output.m3u8
  ```

### 3. Creating Overlays

#### Text Overlays
1. Click on the "Create Overlay" section
2. Fill in the form:
   - **Name**: Give your overlay a descriptive name
   - **Type**: Select "Text"
   - **Content**: Enter the text you want to display
3. Click "Save Overlay"

#### Image Overlays
1. Click on the "Create Overlay" section
2. Fill in the form:
   - **Name**: Give your overlay a descriptive name
   - **Type**: Select "Image"
   - **Content**: Enter the URL of the image you want to display
3. Click "Save Overlay"

### 4. Managing Overlays
- **View Overlays**: All saved overlays appear in the "Saved Overlays" section
- **Delete Overlays**: Click the "Delete" button next to any overlay to remove it
- **Real-time Display**: Overlays automatically appear on the video stream once created

### 5. Video Controls
- **Play/Pause**: Click the play button in the center or use the video controls
- **Volume**: Use the volume slider in the video controls
- **Fullscreen**: Click the fullscreen button in the video controls

## Troubleshooting

### Common Issues

#### 1. "Failed to load video stream"
**Solutions:**
- Verify the stream URL is correct and accessible
- Check if the stream supports CORS for web browsers
- Try using an HLS stream instead of RTSP
- Ensure the stream is currently broadcasting

#### 2. "MongoDB connection failed"
**Solutions:**
- Ensure MongoDB is running: `mongosh`
- Check the MONGO_URI in your `.env` file
- Verify MongoDB is accessible on the specified port (default: 27017)

#### 3. "CORS error" in browser console
**Solutions:**
- Ensure the backend server is running on port 5000
- Check that the frontend is accessing the correct API URL
- Verify CORS configuration in the backend

#### 4. "Image failed to load" for image overlays
**Solutions:**
- Ensure the image URL is publicly accessible
- Check that the image URL is valid and returns an image
- Try using a different image hosting service

#### 5. Frontend not connecting to backend
**Solutions:**
- Verify both servers are running
- Check that the API_URL in `client/src/api/overlayApi.js` matches your backend URL
- Ensure no firewall is blocking the connection

### Performance Tips

1. **Stream Quality**: Use appropriate stream quality for your bandwidth
2. **Image Sizes**: Keep overlay images reasonably sized for better performance
3. **Number of Overlays**: Limit the number of active overlays for optimal performance
4. **Browser**: Use a modern browser with good video codec support

## Configuration Options

### Environment Variables (Backend)
Edit the `.env` file in the server directory:

```env
# Database
MONGO_URI=mongodb://localhost:27017/rtsp_overlay_db

# Server Configuration
PORT=5000
HOST=0.0.0.0
FLASK_ENV=development
FLASK_DEBUG=True

# CORS (for production)
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

### Frontend Configuration
Edit `client/src/api/overlayApi.js` to change the API endpoint:
```javascript
const API_URL = "http://localhost:5000/api/overlays";
```

## Production Deployment

### Backend Deployment
1. Set `FLASK_ENV=production` in your environment
2. Use a production WSGI server like Gunicorn
3. Configure a reverse proxy (Nginx)
4. Use MongoDB Atlas for cloud database

### Frontend Deployment
1. Build the production version: `npm run build`
2. Deploy the `dist` folder to a web server
3. Update the API_URL to point to your production backend

## Support and Resources

### Getting Help
- Check the API documentation for backend integration
- Review browser console for client-side errors
- Ensure all prerequisites are properly installed

### Useful Resources
- [HLS.js Documentation](https://github.com/video-dev/hls.js/)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [React Documentation](https://reactjs.org/docs/)

## Version Information
- **Version**: 1.0.0
- **Last Updated**: January 2024
- **Compatibility**: Modern browsers with HTML5 video support

---

**Note**: This application is designed for development and testing purposes. For production use, ensure proper security measures, authentication, and performance optimizations are implemented.
