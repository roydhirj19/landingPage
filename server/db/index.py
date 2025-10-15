from flask_pymongo import PyMongo
from dotenv import load_dotenv
import os

mongo = PyMongo()

def init_db(app):
    """Initialize MongoDB connection with proper error handling"""
    try:
        # Load environment variables, but don't fail if .env doesn't exist
        try:
            load_dotenv()
        except Exception as e:
            print(f"Warning: Could not load .env file: {e}")
        
        mongo_uri = os.getenv("MONGO_URI", "mongodb://localhost:27017/rtsp_overlay_db")
        app.config["MONGO_URI"] = mongo_uri
        
        print(f"Initializing MongoDB connection to: {mongo_uri}")
        mongo.init_app(app)
        print("MongoDB initialized successfully!")
            
    except Exception as e:
        print(f"MongoDB initialization failed: {e}")
        print("Please ensure MongoDB is running and accessible")
        raise e
