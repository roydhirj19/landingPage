from flask import Flask
from flask_cors import CORS
from db.index import init_db, mongo
from routes.overplay_route import overlay_bp
from config import config

def create_app(config_name='default'):
    """Application factory pattern"""
    app = Flask(__name__)

    # Load configuration
    app.config.from_object(config[config_name])

    # Enable CORS
    CORS(app, origins=app.config['CORS_ORIGINS'])

    # Initialize DB
    init_db(app)

    # Register Blueprints
    app.register_blueprint(overlay_bp, url_prefix="/api/overlays")

    @app.route("/", methods=["GET"])
    def home():
        return {
            "message": "RTSP Overlay API is running",
            "version": "1.0.0",
            "status": "healthy",
            "endpoints": {
                "overlays": "/api/overlays",
                "health": "/"
            }
        }, 200

    @app.route("/health", methods=["GET"])
    def health():
        try:
            mongo.db.command('ping')
            db_status = "connected"
        except Exception as e:
            db_status = f"disconnected: {str(e)}"

        return {
            "status": "healthy",
            "message": "API is running",
            "database": db_status
        }, 200

    return app



# from flask import Flask
# from flask_cors import CORS
# from db.index import init_db, mongo
# from routes.overplay_routes import overlay_bp
# from config import config

# def create_app(config_name='default'):
#     """Application factory pattern"""
#     app = Flask(__name__)
    
#     # Load configuration
#     app.config.from_object(config[config_name])
    
#     # Initialize CORS with configured origins
#     CORS(app, origins=app.config['CORS_ORIGINS'])
    
#     # MongoDB connection - initialize without testing connection yet
#     init_db(app)
    
#     # Register routes
#     app.register_blueprint(overlay_bp, url_prefix="/api/overlays")
    
#     @app.route("/", methods=["GET"])
#     def home():
#         return {
#             "message": "RTSP Overlay API is running",
#             "version": "1.0.0",
#             "status": "healthy",
#             "endpoints": {
#                 "overlays": "/api/overlays",
#                 "health": "/"
#             }
#         }, 200
    
#     @app.route("/health", methods=["GET"])
#     def health():
#         try:
#             # Test database connection
#             mongo.db.command('ping')
#             db_status = "connected"
#         except Exception as e:
#             db_status = f"disconnected: {str(e)}"
            
#         return {
#             "status": "healthy", 
#             "message": "API is running",
#             "database": db_status
#         }, 200
    
#     return app

# # Create app instance
# app = create_app()

# if __name__ == "__main__":
#     app.run(
#         debug=app.config['FLASK_DEBUG'],
#         host=app.config['HOST'],
#         port=app.config['PORT'],
#         load_dotenv=False  # Disable Flask's automatic dotenv loading
#     )
