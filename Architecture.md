# Architecture Overview: Time Management App

This document outlines the high-level architecture and key design decisions for the Time Management App. The application is a single-page application (SPA) built with a modern frontend stack, emphasizing responsiveness, maintainability, and a local-first data approach.

## 1. Core Principles

-   **Modularity:** Features are organized into distinct modules (`features` directory) to promote separation of concerns and easier maintenance.
-   **Component-Based:** The UI is built using a component-based architecture with React, promoting reusability and clear responsibilities.
-   **Local-First Data:** Data persistence prioritizes local storage (IndexedDB) for offline capabilities and responsiveness, with an abstraction layer for future API integration.
-   **Type Safety:** TypeScript is used extensively across the codebase to ensure type correctness and improve developer experience.
-   **Responsive Design:** Built with a mobile-first approach using Tailwind CSS, ensuring optimal user experience across various device sizes.
-   **Accessibility:** Core accessibility principles are considered from the outset, with ARIA attributes and keyboard navigation support.

## 2. Technology Stack

-   **Frontend Framework:** React 18 (with Hooks)
-   **Language:** TypeScript
-   **Build Tool:** Vite
-   **Styling:** Tailwind CSS
-   **State Management:** Zustand
-   **Asynchronous Data/Caching:** React Query (integrated but not heavily used in MVP)
-   **Date Handling:** `date-fns`
-   **Calendar UI:** FullCalendar
-   **Charting:** Recharts
-   **Local Persistence:** `localforage` (abstraction over IndexedDB)
-   **Testing:** Vitest (Unit/Component), React Testing Library, Playwright (E2E)
-   **Code Quality:** ESLint (Airbnb config), Prettier
-   **Version Control:** Git, with Husky for pre-commit hooks
-   **Continuous Integration:** GitHub Actions

## 3. Application Structure

The project adheres to a clear and organized file structure:

```
/src
  /app                  # Main application setup, routing (if any), and global layout
  /components           # Reusable UI components (e.g., buttons, modals, inputs)
    /primitives         # Basic, unstyled components
    /compound           # Composed components from primitives
  /features             # Domain-specific modules, each containing its own components, logic, and styles
    /tasks              # Task management functionality
    /calendar           # Time blocking and calendar views
    /focus              # Pomodoro timer and focus mode
    /analytics          # Data visualization and reporting
    /settings           # User configurable settings
  /stores               # Zustand state slices and global store definitions
  /lib                  # Utility functions (e.g., date helpers, natural language parser, notifications)
  /services             # Abstraction layer for external services (e.g., persistence, API)
  /styles               # Global styles, Tailwind CSS configuration, design tokens
  /test                 # Test setup and utilities for Vitest
```

## 4. Data Flow & State Management

-   **Zustand:** The application's global state is managed using Zustand. It provides a lightweight, performant, and unopinionated way to manage state.
-   **`useAppStore`:** A single, centralized Zustand store (`src/stores/appStore.ts`) holds the core application data (tasks, time blocks, settings, focus sessions) and actions to modify them.
-   **Actions:** State mutations are performed via actions defined directly within the Zustand store, ensuring a clear and predictable state update pattern.
-   **Selectors:** Components consume state using Zustand selectors, which help prevent unnecessary re-renders by only subscribing to the specific parts of the state they need.

## 5. Persistence Layer

-   **`StorageService`:** An abstraction layer (`src/services/StorageService.ts`) is implemented to handle data persistence.
-   **`localforage`:** Currently, `localforage` is used as the underlying storage mechanism, providing an IndexedDB-based solution for robust local-first persistence, including offline capabilities.
-   **Automatic Sync:** The `useAppStore` subscribes to state changes, automatically triggering `saveState()` to persist the current application state to local storage.
-   **Initial Load:** On application startup, `loadState()` is called to retrieve the last saved state, ensuring data continuity across sessions.
-   **Export/Import:** Functionality is provided to export the entire application state to a JSON file and import it back, offering manual backup and restore options.

## 6. Key Features Architecture

### Task Management
-   **Data Model:** Tasks are defined by the `Task` interface (`src/lib/types.ts`).
-   **CRUD Operations:** Actions for adding, updating, and deleting tasks are exposed via the `useAppStore`.
-   **Natural Language Parsing:** A dedicated `parser.ts` utility (`src/lib/parser.ts`) interprets natural language input (e.g., from the Command Palette) to extract task details like title, tags, priority, estimate, and due date.
-   **Command Palette:** A global keyboard shortcut (`⌘/Ctrl+K`) triggers a command palette for quick task creation and future search capabilities.

### Time Blocking Calendar
-   **FullCalendar Integration:** The calendar view leverages the FullCalendar library for its robust event display and interaction capabilities.
-   **Time Block Data:** Time blocks are stored in the `timeBlocks` array within the `useAppStore`.
-   **Interactive Creation/Editing:** Users can create new time blocks by dragging on the calendar grid, which triggers a modal for detailed input. Existing blocks can be resized and dragged.
-   **Conflict Detection:** Basic conflict detection is implemented to prevent overlapping time blocks, providing user feedback on conflicts.

### Pomodoro Timer
-   **State Management:** The timer's state (active, paused, break, focus) is managed within the `Pomodoro` component, with settings stored in the `useAppStore`.
-   **Notifications:** Utilizes the browser's Notification API for desktop alerts when sessions end.
-   **Configurability:** Pomodoro settings (focus/break durations, long break cycles, auto-start, sound) are configurable via the Settings panel.

### Analytics
-   **Data Aggregation:** The `Analytics` component aggregates data from `tasks`, `timeBlocks`, and `focusSessions` to derive key metrics (e.g., completion rate, planned vs. actual time).
-   **Visualization:** Recharts library is used to render interactive charts, providing visual insights into productivity.

## 7. Build and Deployment

-   **Vite:** Used for fast development and optimized production builds.
-   **GitHub Actions:** A CI workflow is configured to automate linting, type-checking, and testing on every push and pull request.

## 8. Future Considerations

-   **Enhanced Natural Language Processing:** Integrate a more sophisticated NLP library for advanced parsing of task details.
-   **Cloud Sync:** Extend the `StorageService` with an `ApiAdapter` to enable multi-device synchronization via a backend API.
-   **Advanced Calendar Features:** Implement Google Calendar integration (read-only), ICS export, and more refined conflict resolution UI.
-   **PWA Capabilities:** Add full Progressive Web App features for enhanced offline support and installability.
-   **Comprehensive Accessibility Audit:** Conduct a detailed audit and implement all WCAG AA guidelines.
-   **Performance Optimizations:** Implement advanced React performance techniques like memoization, virtualization for large lists, and code splitting for larger bundles.

