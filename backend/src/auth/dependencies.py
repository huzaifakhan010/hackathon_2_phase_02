"""
Authentication dependencies for FastAPI.

This module provides dependency injection functions for JWT token verification
and user access validation.
"""

from fastapi import Depends, HTTPException, status, Header
from typing import Optional
from jose import JWTError

from .jwt import verify_token


async def get_current_user(authorization: Optional[str] = Header(None)) -> dict:
    """
    Extract and verify JWT token from Authorization header.

    This dependency extracts the Bearer token from the Authorization header,
    verifies its signature, and returns the decoded payload.

    Args:
        authorization: Authorization header value (format: "Bearer <token>")

    Returns:
        Decoded token payload as dictionary with user_id and email

    Raises:
        HTTPException 401: If token is missing, invalid, or expired
    """
    if not authorization:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing authorization header",
            headers={"WWW-Authenticate": "Bearer"},
        )

    if not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authorization header format. Expected: Bearer <token>",
            headers={"WWW-Authenticate": "Bearer"},
        )

    token = authorization.split(" ")[1]

    try:
        payload = verify_token(token)

        if "user_id" not in payload:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token structure: missing user_id",
                headers={"WWW-Authenticate": "Bearer"},
            )

        return payload

    except JWTError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Token verification failed: {str(e)}",
            headers={"WWW-Authenticate": "Bearer"},
        )


async def validate_user_access(
    user_id: int,
    current_user: dict = Depends(get_current_user),
) -> dict:
    """
    Validate that the authenticated user matches the requested user_id.

    This dependency ensures that users can only access their own resources
    by comparing the user_id from the URL path with the user_id in the JWT token.

    Args:
        user_id: User ID from URL path parameter
        current_user: Decoded JWT token payload from get_current_user

    Returns:
        Decoded token payload if validation passes

    Raises:
        HTTPException 403: If user_id doesn't match token user_id
    """
    token_user_id = current_user.get("user_id")

    if token_user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access forbidden: user_id mismatch",
        )

    return current_user
