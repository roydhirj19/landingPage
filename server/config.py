import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv(override=True)  # silently loads and overrides env vars if present

class Config:
    """Base configuration using environment variables"""
    
    # MongoDB
    MONGO_URI = os.getenv('MONGO_URI')
    
    # Flask
    FLASK_ENV = os.getenv('FLASK_ENV', 'development')
    FLASK_DEBUG = os.getenv('FLASK_DEBUG', 'True').lower() == 'true'
    
    # Server
    PORT = int(os.getenv('PORT', 5000))
    HOST = os.getenv('HOST', '0.0.0.0')
    
    # Security
    SECRET_KEY = os.getenv('SECRET_KEY', 'your-secret-key-change-in-production')
    
    # CORS
    CORS_ORIGINS = [origin.strip() for origin in os.getenv(
        'CORS_ORIGINS', 'http://localhost:3000,http://localhost:5173'
    ).split(',')]

class DevelopmentConfig(Config):
    DEBUG = True
    TESTING = False

class ProductionConfig(Config):
    DEBUG = False
    TESTING = False

class TestingConfig(Config):
    DEBUG = True
    TESTING = True
    MONGO_URI = os.getenv('TEST_MONGO_URI', 'mongodb://localhost:27017/rtsp_overlay_test_db')

# Dictionary to access config by environment
config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'testing': TestingConfig,
    'default': DevelopmentConfig
}

# Optional: print active config for debugging
print(f"Loaded configuration: {os.getenv('FLASK_ENV', 'development')}, MongoDB URI: {os.getenv('MONGO_URI')}")
