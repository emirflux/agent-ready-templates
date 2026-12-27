"""FastAPI router exposing /llms.txt, /.well-known/ucp, and /.well-known/agent-card.json."""
from fastapi import APIRouter
from fastapi.responses import PlainTextResponse, JSONResponse

router = APIRouter()

SITE_NAME = "Example API"
ORIGIN = "https://example.com"


@router.get("/llms.txt", response_class=PlainTextResponse)
def llms_txt():
    body = f"""# {SITE_NAME}

> Replace with a concise one-line description.

## Key Links
- [Docs]({ORIGIN}/docs): Developer documentation
- [OpenAPI]({ORIGIN}/openapi.json): Machine-readable API spec
"""
    return PlainTextResponse(body, media_type="text/markdown; charset=utf-8")


@router.get("/.well-known/ucp")
def ucp_manifest():
    return JSONResponse(
        {
            "ucp": {
                "version": "2026-01-11",
                "services": {
                    "dev.ucp.shopping": {
                        "version": "2026-01-11",
                        "rest": {"endpoint": f"{ORIGIN}/api/ucp/v1"},
                    }
                },
            }
        }
    )


@router.get("/.well-known/agent-card.json")
def agent_card():
    return JSONResponse(
        {
            "name": SITE_NAME,
            "description": "Replace with your A2A agent capability summary.",
            "url": ORIGIN,
            "version": "1.0.0",
            "capabilities": {"streaming": False},
            "skills": [],
        }
    )
