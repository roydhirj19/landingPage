from flask import Blueprint, request, jsonify
from bson import ObjectId
from datetime import datetime
from db.index import mongo
from models.overplays_model import serialize_overlay

overlay_bp = Blueprint("overlay_bp", __name__)

@overlay_bp.route("/", methods=["POST"])
def create_overlay():
    try:
        if mongo.db is None:
            return jsonify({"error": "Database connection not available"}), 500
            
        data = request.get_json()
        required_fields = ["name", "type", "position", "size", "content"]
        if not all(field in data for field in required_fields):
            return jsonify({"error": "Missing fields"}), 400
        
        overlay = {
            "name": data["name"],
            "type": data["type"],
            "position": data["position"],
            "size": data["size"],
            "content": data["content"],
            "createdAt": datetime.utcnow()
        }
        result = mongo.db.overlays.insert_one(overlay)
        return jsonify({"id": str(result.inserted_id), "message": "Overlay created successfully"}), 201
    except Exception as e:
        print(f"Error creating overlay: {e}")
        return jsonify({"error": "Failed to create overlay"}), 500


@overlay_bp.route("/", methods=["GET"])
def get_overlays():
    try:
        if mongo.db is None:
            return jsonify({"error": "Database connection not available"}), 500
        
        overlays = mongo.db.overlays.find()
        return jsonify([serialize_overlay(o) for o in overlays]), 200
    except Exception as e:
        print(f"Error fetching overlays: {e}")
        return jsonify({"error": "Failed to fetch overlays"}), 500


@overlay_bp.route("/<id>", methods=["PUT"])
def update_overlay(id):
    data = request.get_json()
    update_data = {k: v for k, v in data.items() if k in ["position", "size", "content"]}
    if not update_data:
        return jsonify({"error": "No valid fields to update"}), 400
    
    result = mongo.db.overlays.update_one({"_id": ObjectId(id)}, {"$set": update_data})
    if result.matched_count == 0:
        return jsonify({"error": "Overlay not found"}), 404
    return jsonify({"message": "Overlay updated successfully"}), 200


@overlay_bp.route("/<id>", methods=["DELETE"])
def delete_overlay(id):
    result = mongo.db.overlays.delete_one({"_id": ObjectId(id)})
    if result.deleted_count == 0:
        return jsonify({"error": "Overlay not found"}), 404
    return jsonify({"message": "Overlay deleted successfully"}), 200
