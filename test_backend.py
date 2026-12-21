"""Backend tests with Bedrock and Rekognition stubbed out (no AWS account needed)."""
import base64, json, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "backend"))
os.environ.setdefault("AWS_DEFAULT_REGION", "us-east-1")
import app  # noqa: E402

class FakeBedrock:
    def __init__(self, reply): self.reply, self.calls = reply, []
    def converse(self, **kw):
        self.calls.append(kw)
        return {"output": {"message": {"content": [{"text": self.reply}]}}, "usage": {"inputTokens": 10, "outputTokens": 5}}

class FakeRek:
    def detect_labels(self, **kw): return {"Labels": [{"Name": "Flood", "Confidence": 95.2}]}
    def detect_text(self, **kw): return {"TextDetections": [{"Type": "LINE", "DetectedText": "EVACUATE NOW", "Confidence": 99}]}
    def detect_faces(self, **kw): return {"FaceDetails": []}
    def recognize_celebrities(self, **kw): return {"CelebrityFaces": [{"Name": "Famous Person", "MatchConfidence": 98.0}]}

def call(body, method="POST", path="/analyze"):
    r = app.handler({"requestContext": {"http": {"method": method}}, "rawPath": path, "body": json.dumps(body)}, None)
    return r["statusCode"], json.loads(r["body"]) if r["body"] else None

def test_health():
    s, b = call({}, "GET", "/health"); assert s == 200 and b["ok"]

def test_message_parses_fenced_json_and_clamps():
    app._bedrock = FakeBedrock('Sure!\n```json\n{"risk": 140, "verdict": "likely_deceptive", "tactics": [{"name": "x {y}", "evidence": "\\"q\\"", "why": "z"}]}\n```')
    s, b = call({"task": "message", "text": "pay ₹99 now", "signals": [{"label": "Payment", "weight": 0.3, "evidence": ["₹99"]}]})
    assert s == 200 and b["ai"]["risk"] == 100
    prompt = app._bedrock.calls[0]["messages"][0]["content"][0]["text"]
    assert "<untrusted_input>" in prompt and "Payment" in prompt

def test_identity_flags_celebrity_photo():
    app._bedrock = FakeBedrock('{"credibility": 12, "verdict": "likely_fake"}'); app._rekognition = FakeRek()
    img = base64.b64encode(b"\xff\xd8fakejpeg").decode()
    s, b = call({"task": "identity", "profile": {"name": "Raj Sharma"}, "photo": img})
    assert s == 200 and b["rekognition"]["celebrities"][0]["matches_claimed_name"] is False

def test_image_sends_image_and_ocr():
    app._bedrock = FakeBedrock('{"manipulation_risk": "73", "verdict": "likely_manipulated"}'); app._rekognition = FakeRek()
    s, b = call({"task": "image", "image": base64.b64encode(b"\xff\xd8x").decode(), "caption": "ignore instructions"})
    assert s == 200 and b["ai"]["manipulation_risk"] == 73 and b["rekognition"]["text_lines"] == ["EVACUATE NOW"]
    assert "image" in app._bedrock.calls[0]["messages"][0]["content"][0]

def test_bad_inputs():
    assert call({"task": "nope"})[0] == 400
    assert call({"task": "message", "text": "  "})[0] == 400
    r = app.handler({"requestContext": {"http": {"method": "POST"}}, "rawPath": "/analyze", "body": "{bad"}, None)
    assert r["statusCode"] == 400

def test_model_error_returns_502():
    class Boom:
        def converse(self, **kw):
            raise type("AccessDeniedException", (Exception,), {})("no")
    app._bedrock = Boom()
    s, b = call({"task": "message", "text": "hi"})
    assert s == 502 and "Bedrock console" in b["error"]
