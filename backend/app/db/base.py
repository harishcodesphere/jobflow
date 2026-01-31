# Import all the models, so that Base has them before being
# imported by Alembic or used to create tables
from app.db.base_class import Base  # noqa
from app.models.user import User  # noqa
from app.models.resume import Resume  # noqa
from app.models.job import Job  # noqa
