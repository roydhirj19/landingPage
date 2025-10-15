def serialize_overlay(overlay):
    return {
        "id": str(overlay["_id"]),
        "name": overlay["name"],
        "type": overlay["type"],
        "position": overlay["position"],
        "size": overlay["size"],
        "content": overlay["content"],
        "createdAt": overlay["createdAt"]
    }
