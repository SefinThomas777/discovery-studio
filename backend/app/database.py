import sqlite3
from sqlmodel import SQLModel, create_engine, Session
from typing import Generator
import os

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./discovery.db")

engine = create_engine(DATABASE_URL, echo=False)


def _migrate_add_user_id():
    """Add user_id column to session table if it doesn't exist (schema migration)."""
    db_path = DATABASE_URL.replace("sqlite:///", "")
    if not os.path.exists(db_path):
        return

    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    try:
        cursor.execute("PRAGMA table_info(session)")
        columns = [row[1] for row in cursor.fetchall()]
        if "session" in [row[0] for row in cursor.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()]:
            if "user_id" not in columns:
                # Add column with a placeholder value — old sessions become orphaned
                cursor.execute("ALTER TABLE session ADD COLUMN user_id TEXT DEFAULT '__migrated__'")
                conn.commit()
    except Exception:
        pass
    finally:
        conn.close()


def create_db_and_tables():
    _migrate_add_user_id()
    # Import models so SQLModel knows about them
    from app.models.user import User  # noqa: F401
    from app.models.session import Session as SessionModel  # noqa: F401
    SQLModel.metadata.create_all(engine)


def get_session() -> Generator:
    with Session(engine) as session:
        yield session
