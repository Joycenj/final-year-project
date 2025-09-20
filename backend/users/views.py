# users/views.py
from rest_framework import status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response

from .models import CustomUser
from .serializers import UserSerializer, UserRegistrationSerializer, LoginSerializer

# ✅ SimpleJWT imports
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated


def _jwt_pair_for(user: CustomUser):
    """Helper to create a fresh JWT pair for a user."""
    refresh = RefreshToken.for_user(user)
    return str(refresh.access_token), str(refresh)


@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def register(request):
    """
    Register a new user and return JWT access/refresh tokens.
    Expect the payload required by UserRegistrationSerializer
    (currently includes password_confirm).
    """
    serializer = UserRegistrationSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        access, refresh = _jwt_pair_for(user)
        return Response(
            {
                "user": UserSerializer(user).data,
                "access": access,
                "refresh": refresh,
            },
            status=status.HTTP_201_CREATED,
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def login_view(request):
    """
    Validate username/password and return JWT access/refresh tokens.
    """
    serializer = LoginSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.validated_data["user"]
        access, refresh = _jwt_pair_for(user)
        return Response(
            {
                "user": UserSerializer(user).data,
                "access": access,
                "refresh": refresh,
            },
            status=status.HTTP_200_OK,
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout_view(request):
    """
    Logout: if a refresh token is provided, try to blacklist it.
    (Requires 'rest_framework_simplejwt.token_blacklist' in INSTALLED_APPS
    and migrations applied. If not present, we just acknowledge logout and
    the client should discard tokens.)
    Body example: { "refresh": "<refresh_token_here>" }
    """
    refresh_token = request.data.get("refresh")
    if refresh_token:
        try:
            from rest_framework_simplejwt.tokens import RefreshToken
            from rest_framework_simplejwt.token_blacklist.models import BlacklistedToken, OutstandingToken  # noqa: F401

            token = RefreshToken(refresh_token)
            token.blacklist()  # works only if blacklist app is installed
        except Exception:
            # If blacklist isn't enabled, fall through gracefully.
            pass

    # With JWT there is no server-side session to delete by default.
    return Response({"message": "Logged out. Discard tokens client-side."}, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile(request):
    """Return the currently authenticated user's profile."""
    return Response(UserSerializer(request.user).data, status=status.HTTP_200_OK)
