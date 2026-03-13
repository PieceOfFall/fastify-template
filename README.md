# Fastify Template

A production-ready Fastify template with TypeScript, request context, and structured response handling.

## Features

- ✅ **Fastify v5** - Fast and low overhead web framework
- ✅ **TypeScript** - Full type safety with `@fastify/type-provider-typebox`
- ✅ **Request Context** - Request-scoped data with `@fastify/request-context`
- ✅ **Structured Responses** - Consistent API response format via `RemoteRecord`
- ✅ **Centralized Error Handling** - Custom exception handling
- ✅ **Auto-loading** - Plugins and routes auto-discovery with `@fastify/autoload`
- ✅ **Testing** - Built-in test setup with `c8` coverage

## Project Structure

```
├── src/
│   ├── app.ts                 # Main application entry
│   ├── common/                # Shared utilities
│   │   └── remoteRecord.ts    # Response wrapper
│   ├── exception/             # Error handling
│   │   ├── index.ts
│   │   └── errorHandler.ts
│   ├── plugins/               # Reusable plugins
│   │   ├── requestContext.ts  # Request context setup
│   │   ├── sensible.ts        # Sensible defaults
│   │   └── support.ts
│   ├── routes/                # API routes
│   │   └── users/
│   │       └── index.ts
│   ├── schemas/               # TypeBox schemas
│   │   ├── common/
│   │   └── user/
│   └── services/              # Business logic
│       └── userService.ts
├── test/                      # Test files
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The server will start at `http://localhost:3000`

### Production

```bash
npm run build:ts
npm start
```

### Testing

```bash
npm test
```

## API Examples

### Get Users

```bash
curl http://localhost:3000/users
```

Response:
```json
{
  "code": 200,
  "msg": "ok",
  "data": [
    { "id": 1, "name": "John Doe", "email": "john.doe@example.com" },
    { "id": 2, "name": "Jane Smith", "email": "jane.smith@example.com" }
  ]
}
```

## Response Format

All API responses follow a consistent structure:

```typescript
interface ResRecord<T> {
  code: number      // 200 for success, HTTP status code for errors
  msg: string       // Response message
  data: T | null    // Response data (null for error responses)
}
```

## Adding New Routes

1. Create a new folder under `src/routes/`
2. Define your schema in `src/schemas/`
3. Implement business logic in `src/services/`
4. Routes are auto-loaded by `@fastify/autoload`

## Adding New Plugins

1. Create a new file under `src/plugins/`
2. Export a Fastify plugin
3. Plugins are auto-loaded by `@fastify/autoload`

## License

ISC
