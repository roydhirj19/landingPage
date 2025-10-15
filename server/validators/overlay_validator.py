from flask import request, jsonify

def validate_overlay_data(required_fields=None):
    if required_fields is None:
        required_fields = ["name", "type", "position", "size", "content"]

    def decorator(func):
        def wrapper(*args, **kwargs):
            data = request.get_json()
            if not data:
                return jsonify({"error": "Request body is missing"}), 400

            missing = [field for field in required_fields if field not in data]
            if missing:
                return jsonify({"error": f"Missing fields: {', '.join(missing)}"}), 400

            # Optional: Add type checks here
            return func(*args, **kwargs)
        wrapper.__name__ = func.__name__  # preserves function name
        return wrapper
    return decorator
