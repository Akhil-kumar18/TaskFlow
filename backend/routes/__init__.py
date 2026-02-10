from .auth import router as auth_router
from .tasks import router as tasks_router
from .profile import router as profile_router

__all__ = ["auth_router", "tasks_router", "profile_router"]
