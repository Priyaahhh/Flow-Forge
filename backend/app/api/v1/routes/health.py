import logging
from datetime import datetime, timezone

import redis
from fastapi import APIRouter, Response
from sqlalchemy import text

from app.core.config import settings
from app.db.session import engine
from app.schemas.health import CheckStatus, HealthResponse, ReadinessResponse

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/health", tags=["health"])


def _check_database() -> CheckStatus:
    try:
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
        return "ok"
    except Exception as exc:
        # Log only the exception type: the message can contain the connection URL.
        logger.warning("database readiness check failed: %s", type(exc).__name__)
        return "error"


def _check_redis() -> CheckStatus:
    client = redis.Redis.from_url(
        settings.redis_url, socket_connect_timeout=2, socket_timeout=2
    )
    try:
        client.ping()
        return "ok"
    except Exception as exc:
        logger.warning("redis readiness check failed: %s", type(exc).__name__)
        return "error"
    finally:
        client.close()


@router.get("", response_model=HealthResponse)
def liveness() -> HealthResponse:
    """Is the API process up? Does not touch any dependency."""
    return HealthResponse(
        status="ok",
        service=settings.app_name,
        version=settings.app_version,
        environment=settings.app_env,
        timestamp=datetime.now(timezone.utc),
    )


@router.get("/ready", response_model=ReadinessResponse)
def readiness(response: Response) -> ReadinessResponse:
    """Can the API serve real traffic? Checks PostgreSQL and Redis."""
    checks = {"database": _check_database(), "redis": _check_redis()}
    healthy = all(v == "ok" for v in checks.values())
    if not healthy:
        response.status_code = 503
    return ReadinessResponse(status="ok" if healthy else "degraded", checks=checks)
