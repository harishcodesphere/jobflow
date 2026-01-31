from sqlalchemy.orm import Session
from app.db import base  # noqa: F401
from app.db.session import engine

def init_db() -> None:
    # Tables should be created with Alembic but for development 
    # we can use this to create them directly
    base.Base.metadata.create_all(bind=engine)
