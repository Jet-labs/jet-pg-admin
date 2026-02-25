# Authentication Guide

Jet Admin utilizes **Firebase Authentication** for secure and scalable user identity management. This guide covers the integration between Firebase and the Jet Admin backend.

## 🔐 System Architecture

Jet Admin follows a hybrid approach where Firebase handles identity, and our backend handles authorization and session context.

```mermaid
sequenceDiagram
    participant User
    participant Firebase
    participant Backend
    participant DB

    User->>Firebase: Authentication (Google/Email)
    Firebase-->>User: ID Token (JWT)
    User->>Backend: Request + Bearer ID Token
    Backend->>Firebase: Verify Token
    Firebase-->>Backend: Token Valid
    Backend->>DB: Sync User Profile
    Backend-->>User: Success + Tenant Context
```

## 🛠️ Configuration

### Backend Setup
1. Download `firebase-key.json` from the Firebase Console.
2. Place it in `apps/backend/`.
3. The backend will automatically use this for verification.

### Frontend Setup
Update your `.env` file with your Firebase credentials:

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
```

## 🛡️ Security Best Practices

- **Token Lifetime**: Initial Firebase ID tokens are short-lived. Jet Admin manages session persistence automatically.
- **CORS**: Ensure `CORS_WHITELIST` is correctly configured in `apps/backend/.env`.
- **Environment Isolation**: Always use separate Firebase projects for staging and production.

## 🌐 API Integration

For details on authentication endpoints (Login, Token Refresh), please refer to the **[API Reference](../api-reference)**.
