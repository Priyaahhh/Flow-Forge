from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_liveness_returns_ok():
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert body["service"] == "FlowForge API"


def test_readiness_reports_both_dependencies():
    response = client.get("/api/v1/health/ready")
    # 200 when Postgres and Redis are up, 503 when either is down
    assert response.status_code in (200, 503)
    body = response.json()
    assert set(body["checks"]) == {"database", "redis"}
