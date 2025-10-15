from flask import Blueprint
from controller.overlay_controller import (
    create_overlay,
    get_overlays,
    update_overlay,
    delete_overlay
)

overlay_bp = Blueprint("overlay_bp", __name__)

# Unsecure routes (like Express unprotected)
overlay_bp.route("/", methods=["GET"])(get_overlays)
overlay_bp.route("/", methods=["POST"])(create_overlay)

# Secure or ID-based routes
overlay_bp.route("/<id>", methods=["PUT"])(update_overlay)
overlay_bp.route("/<id>", methods=["DELETE"])(delete_overlay)
