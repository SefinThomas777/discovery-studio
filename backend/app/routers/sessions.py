import json
from datetime import datetime
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session as DBSession, select
from app.database import get_session
from app.models.session import Session
from app.models.user import User
from app.models.schemas import SessionCreate, SessionUpdate, SessionListItem, SessionDetail
from app.auth import get_current_user

router = APIRouter()


@router.post("/sessions", response_model=SessionDetail)
def create_session(
    body: SessionCreate,
    db: DBSession = Depends(get_session),
    current_user: User = Depends(get_current_user),
):
    client_name = ""
    try:
        parsed = json.loads(body.data)
        client_name = parsed.get("client", {}).get("name", "")
    except (json.JSONDecodeError, AttributeError):
        pass

    session = Session(
        data=body.data,
        client_name=client_name,
        status="draft",
        user_id=current_user.id,
    )
    db.add(session)
    db.commit()
    db.refresh(session)
    return SessionDetail(
        id=session.id,
        status=session.status,
        created_at=session.created_at,
        updated_at=session.updated_at,
        data=session.data,
    )


@router.get("/sessions", response_model=List[SessionListItem])
def list_sessions(
    db: DBSession = Depends(get_session),
    current_user: User = Depends(get_current_user),
):
    statement = (
        select(Session)
        .where(Session.user_id == current_user.id)
        .order_by(Session.updated_at.desc())
    )
    sessions = db.exec(statement).all()
    return [
        SessionListItem(
            id=s.id,
            client_name=s.client_name,
            status=s.status,
            created_at=s.created_at,
            updated_at=s.updated_at,
        )
        for s in sessions
    ]


@router.get("/sessions/{session_id}", response_model=SessionDetail)
def get_session_by_id(
    session_id: str,
    db: DBSession = Depends(get_session),
    current_user: User = Depends(get_current_user),
):
    session = db.get(Session, session_id)
    if not session or session.user_id != current_user.id:
        raise HTTPException(status_code=404, detail="Session not found")
    return SessionDetail(
        id=session.id,
        status=session.status,
        created_at=session.created_at,
        updated_at=session.updated_at,
        data=session.data,
    )


@router.put("/sessions/{session_id}", response_model=SessionDetail)
def update_session(
    session_id: str,
    body: SessionUpdate,
    db: DBSession = Depends(get_session),
    current_user: User = Depends(get_current_user),
):
    session = db.get(Session, session_id)
    if not session or session.user_id != current_user.id:
        raise HTTPException(status_code=404, detail="Session not found")

    client_name = session.client_name
    status = session.status
    try:
        parsed = json.loads(body.data)
        client_name = parsed.get("client", {}).get("name", client_name)
        status = parsed.get("status", status)
    except (json.JSONDecodeError, AttributeError):
        pass

    session.data = body.data
    session.client_name = client_name
    session.status = status
    session.updated_at = datetime.utcnow()

    db.add(session)
    db.commit()
    db.refresh(session)
    return SessionDetail(
        id=session.id,
        status=session.status,
        created_at=session.created_at,
        updated_at=session.updated_at,
        data=session.data,
    )


@router.delete("/sessions/{session_id}")
def delete_session(
    session_id: str,
    db: DBSession = Depends(get_session),
    current_user: User = Depends(get_current_user),
):
    session = db.get(Session, session_id)
    if not session or session.user_id != current_user.id:
        raise HTTPException(status_code=404, detail="Session not found")
    db.delete(session)
    db.commit()
    return {"message": "deleted"}
