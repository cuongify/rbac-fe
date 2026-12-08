# Contributing Guidelines

This document defines the development standards, coding conventions, Git workflow, and contribution process for this Frontend project.

All developers are expected to follow these guidelines to ensure code quality, consistency, maintainability, and collaboration across the team.

## 1. Development Environment

### Prerequisites

- Node.js (use the version specified by the project).
- npm / pnpm / yarn (follow the project's package manager).
- Git.
- Visual Studio Code or another Vue-compatible IDE.
- Vue 3.
- TypeScript.
- Vue DevTools (recommended).

### Setup

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd <project-directory>
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

   Or use the package manager configured by the project.

3. Configure environment variables:

   ```bash
   cp .env.example .env
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Build the project:

   ```bash
   npm run build
   ```

**Note:** Always use the package manager and lockfile already configured in the repository. Do not switch package managers without team agreement.

## 2. Git Workflow

### Branch Naming Convention

Use the following naming conventions:

| Branch | Purpose |
|---|---|
| `main` | Production-ready code |
| `develop` | Integration branch |
| `feature/<ticket>-<description>` | New features |
| `bugfix/<ticket>-<description>` | Bug fixes |
| `hotfix/<description>` | Urgent production fixes |
| `refactor/<description>` | Code refactoring |
| `docs/<description>` | Documentation changes |

Examples:

```text
feature/SSC-101-user-management
bugfix/SSC-102-fix-login
hotfix/fix-token-expiration
refactor/optimize-user-store
docs/update-component-guidelines
```

### Branch Rules

- Never commit directly to `main` or `develop`.
- Create a feature branch from the appropriate base branch.
- Keep branches focused on a single task.
- Pull or rebase the latest changes before creating a Pull Request.
- Resolve merge conflicts before submitting a PR.
- Delete merged branches when they are no longer needed.

## 3. Commit Convention

Follow Conventional Commits.

Format:

```text
<type>(<scope>): <description>
```

Common commit types:

| Type | Description |
|---|---|
| `feat` | Add a new feature |
| `fix` | Fix a bug |
| `refactor` | Refactor existing code |
| `perf` | Improve performance |
| `style` | Formatting changes without logic changes |
| `test` | Add or update tests |
| `docs` | Update documentation |
| `build` | Build system or dependency changes |
| `ci` | CI/CD configuration changes |
| `chore` | Maintenance tasks |

Examples:

```bash
feat(user): add user management page
fix(auth): handle expired access token
refactor(permission): simplify permission store
style(layout): improve responsive sidebar
test(user): add user form unit tests
docs(component): update component guidelines
```

Guidelines:

- Use clear and descriptive commit messages.
- Keep commits small and focused.
- Avoid committing generated files or build artifacts.
- Do not include unrelated changes in the same commit.

## 4. Vue 3 Coding Standards

### General Rules

- Use Vue 3.
- Use Composition API for component development.
- Prefer `<script setup>` syntax.
- Use TypeScript for type safety.
- Follow the existing project architecture and conventions.
- Keep components small and focused on a single responsibility.
- Avoid duplicated code.
- Avoid unnecessary complexity.
- Use meaningful names for variables, functions, components, and files.
- Remove unused imports, variables, and dead code.

### Component Example

Preferred approach:

```vue
<script setup lang="ts">
import { ref, computed } from 'vue'

interface User {
  id: number
  name: string
  email: string
}

const users = ref<User[]>([])

const activeUsers = computed(() =>
  users.value.filter(user => user.id > 0)
)
</script>

<template>
  <div>
    <div v-for="user in activeUsers" :key="user.id">
      {{ user.name }}
    </div>
  </div>
</template>
```

### Naming Conventions

| Element | Convention | Example |
|---|---|---|
| Component | PascalCase | `UserForm.vue` |
| Page/View | PascalCase | `UserManagement.vue` |
| Composable | camelCase with `use` prefix | `useUser.ts` |
| Store | camelCase with `use` prefix | `useUserStore.ts` |
| Variable | camelCase | `userName` |
| Function | camelCase | `fetchUsers()` |
| Constant | UPPER_SNAKE_CASE | `MAX_PAGE_SIZE` |
| Interface/Type | PascalCase | `UserResponse` |
| Event | kebab-case | `@update:model-value` |

### TypeScript Guidelines

- Avoid using `any`.
- Define interfaces or types for API requests and responses.
- Use explicit types for complex function parameters and return values.
- Prefer type inference when the type is obvious.
- Use union types and optional properties appropriately.
- Avoid unnecessary type assertions.
- Reuse shared types instead of duplicating definitions.

Example:

```typescript
interface UserResponse {
  id: number
  name: string
  email: string
  status: 'ACTIVE' | 'INACTIVE'
}

interface ApiResponse<T> {
  data: T
  message: string
}
```

## 5. Project Architecture

Follow the existing project structure. A typical Vue 3 project may use:

```text
src/
├── assets/
├── components/
│   ├── common/
│   └── layout/
├── composables/
├── constants/
├── layouts/
├── pages/
├── router/
├── services/
├── stores/
├── types/
├── utils/
├── views/
├── App.vue
└── main.ts
```

### Folder Responsibilities

| Folder | Responsibility |
|---|---|
| `assets/` | Static assets such as images, fonts, and styles |
| `components/` | Reusable UI components |
| `composables/` | Reusable Composition API logic |
| `constants/` | Application constants |
| `layouts/` | Shared page layouts |
| `pages/` | Route-based pages (if supported by the framework) |
| `router/` | Route definitions and navigation guards |
| `services/` | API clients and service integrations |
| `stores/` | Global state management |
| `types/` | Shared TypeScript definitions |
| `utils/` | Reusable utility functions |
| `views/` | Page-level components (when using Vue Router) |

### Architecture Rules

- Keep components focused on UI rendering and component interaction.
- Move reusable business logic into composables or services.
- Keep API communication in service modules.
- Use Pinia for shared application state when appropriate.
- Avoid placing all application logic inside a single component.
- Avoid circular dependencies.
- Keep shared components independent of specific business modules where practical.
- Follow the existing architecture instead of introducing a new structure without agreement.

## 6. Component Development Guidelines

### Component Design

- Each component should have a clear responsibility.
- Prefer reusable components over duplicated UI.
- Keep props and emitted events explicit.
- Use `defineProps` and `defineEmits` with TypeScript.
- Avoid directly modifying props.
- Use slots for flexible component composition.
- Avoid deeply nested component structures.

Example:

```vue
<script setup lang="ts">
interface Props {
  title: string
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false
})

const emit = defineEmits<{
  submit: []
}>()
</script>

<template>
  <button
    :disabled="props.disabled"
    @click="emit('submit')"
  >
    {{ props.title }}
  </button>
</template>
```

### Component Communication

Use appropriate communication mechanisms:

- Props: Parent to child.
- Emits: Child to parent.
- Slots: Flexible content composition.
- Pinia: Shared global state.
- Provide / Inject: Dependencies shared across component trees when appropriate.

Avoid using global state for data that can be managed locally within a component.

## 7. State Management

Use Pinia when global or shared state management is required.

Guidelines:

- Keep each store focused on a specific domain.
- Avoid storing unnecessary duplicated data.
- Use actions for asynchronous operations and state-changing business logic.
- Use getters for derived state.
- Keep component-specific state inside the component.
- Handle loading, success, and error states explicitly.
- Avoid tightly coupling unrelated stores.

Example:

```typescript
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const users = ref<User[]>([])
  const loading = ref(false)

  async function fetchUsers() {
    loading.value = true

    try {
      // Call user service
    } finally {
      loading.value = false
    }
  }

  return {
    users,
    loading,
    fetchUsers
  }
})
```

## 8. API Integration

- Use a centralized HTTP client such as Axios or the project's configured HTTP client.
- Keep API calls in service modules.
- Define TypeScript interfaces for request and response data.
- Handle HTTP errors consistently.
- Configure authentication headers through a centralized mechanism.
- Handle access token expiration and authentication errors appropriately.
- Avoid hardcoding API URLs.
- Use environment variables for environment-specific configuration.
- Avoid calling APIs directly from deeply nested UI components.

Example:

```typescript
import apiClient from '@/services/api-client'
import type { UserResponse } from '@/types/user'

export const userService = {
  async getUsers(): Promise<UserResponse[]> {
    const response = await apiClient.get('/users')
    return response.data
  }
}
```

## 9. Routing and Authorization

- Define routes centrally when using Vue Router.
- Use meaningful route names.
- Apply route guards for authentication and authorization.
- Keep route metadata consistent.
- Avoid duplicating authorization logic across components.
- Handle unauthorized and not-found routes appropriately.
- Do not rely only on frontend authorization to protect backend resources.

Example:

```typescript
{
  path: '/users',
  name: 'UserManagement',
  component: () => import('@/views/UserManagement.vue'),
  meta: {
    requiresAuth: true,
    permission: 'USER_VIEW'
  }
}
```

## 10. Styling and UI Guidelines

- Follow the existing design system and UI framework.
- Use reusable styles and design tokens where available.
- Avoid unnecessary inline styles.
- Keep CSS scoped to components when appropriate.
- Use consistent spacing, colors, typography, and responsive breakpoints.
- Ensure the UI works across supported screen sizes.
- Avoid using `!important` unless absolutely necessary.
- Do not introduce another CSS framework without team agreement.

## 11. Performance Guidelines

- Use lazy loading for route components where appropriate.
- Avoid unnecessary component re-renders.
- Use `computed` for derived reactive data.
- Use `watch` and `watchEffect` appropriately.
- Avoid expensive operations inside templates.
- Use pagination for large datasets.
- Optimize images and static assets.
- Avoid unnecessary dependencies.
- Clean up event listeners and subscriptions when necessary.

## 12. Testing Requirements

All new features and bug fixes should include appropriate tests.

### Testing Tools

Use the testing tools configured by the project, such as:

- Vitest for unit testing.
- Vue Test Utils for component testing.
- Playwright or Cypress for end-to-end testing.

### Testing Guidelines

- Test component behavior and user interactions.
- Test composables and utility functions.
- Cover success cases, failure cases, and edge cases.
- Mock API dependencies when appropriate.
- Avoid tests that depend on execution order.
- Ensure existing tests continue to pass.

Example commands:

```bash
# Run unit tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run end-to-end tests (if configured)
npm run test:e2e
```

## 13. Code Quality and Linting

Before submitting code, run the available quality checks.

Typical commands:

```bash
# ESLint
npm run lint

# Type checking
npm run type-check

# Formatting
npm run format

# Production build
npm run build
```

Note: Only run scripts that are defined in the project's `package.json`.

Guidelines:

- Fix ESLint errors before submitting a PR.
- Follow Prettier configuration.
- Avoid disabling lint rules without justification.
- Do not ignore TypeScript errors.
- Ensure the production build succeeds.

## 14. Security Guidelines

- Never commit `.env` files containing real credentials.
- Never commit API keys, access tokens, or private keys.
- Use `.env.example` to document required environment variables without real secrets.
- Avoid exposing sensitive information in browser logs.
- Do not store passwords or sensitive authentication information in insecure browser storage.
- Validate user input on the frontend and backend.
- Do not rely on frontend validation or authorization as a security boundary.
- Review third-party dependencies before introducing them.
- Follow the project's authentication and authorization standards.

If a secret is accidentally committed, removing it in a subsequent commit is not sufficient. The exposed credential must be rotated or revoked, and the Git history should be addressed according to the project's security procedure.

## 15. Pull Request Guidelines

Before creating a Pull Request, ensure that:

- Code follows Vue 3 and TypeScript conventions.
- No unnecessary files or dependencies are included.
- ESLint checks pass.
- Type checking passes.
- Relevant tests pass.
- Production build succeeds.
- No sensitive information is committed.
- UI changes are tested on supported screen sizes.
- Related documentation is updated.

### Pull Request Title

Use a descriptive title:

```text
[SSC-101] feat: implement user management page
```

### Pull Request Description

Include the following information:

```markdown
## Summary
Describe what has changed.

## Changes
- Added ...
- Updated ...
- Fixed ...

## Testing
- [ ] Unit tests passed
- [ ] Type checking passed
- [ ] Lint checks passed
- [ ] Production build passed
- [ ] Manual testing completed

## Screenshots
Add screenshots for UI changes.

## Related Issues
- SSC-101
```

### Code Review

- At least one approval is recommended before merging.
- Address review comments before merging.
- Do not merge unresolved discussions.
- Resolve merge conflicts before merging.
- Follow repository branch protection rules.

## 16. Documentation

Update documentation whenever changes affect:

- Application architecture.
- Environment variables.
- API integration.
- Routing and authorization.
- Shared components.
- State management.
- Development setup.
- Build and deployment procedures.

Keep documentation accurate and consistent with the actual implementation.

## 17. Final Checklist

Before submitting your contribution:

- [ ] Code follows Vue 3 and TypeScript conventions.
- [ ] Components follow single-responsibility principles.
- [ ] API calls are handled through service modules.
- [ ] Shared state is managed appropriately.
- [ ] No unnecessary dependencies are introduced.
- [ ] No secrets or credentials are committed.
- [ ] ESLint checks pass.
- [ ] Type checking passes.
- [ ] Relevant tests pass.
- [ ] Production build succeeds.
- [ ] UI changes are responsive.
- [ ] Commit messages follow Conventional Commits.
- [ ] Pull Request description is complete.

---

Thank you for contributing to this project!

Let's keep the codebase clean, consistent, scalable, and maintainable.