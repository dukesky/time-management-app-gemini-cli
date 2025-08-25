# Time Management App

A responsive, production-quality time-management application built with React and TypeScript, designed to help users plan their day, track tasks, schedule time blocks, and review progress.

## Features (MVP)

-   **Task Manager:** Create, Read, Update, Delete (CRUD) tasks with fields like title, notes, project, priority, estimate, due date, tags, and status. Includes a quick-add command palette (`⌘/Ctrl+K`) with natural language parsing.
-   **Time Blocking Calendar:** Day/Week views allowing drag-to-create and edit time blocks. Blocks can be mapped to tasks or free-form "focus sessions." Includes basic conflict detection.
-   **Pomodoro + Focus Mode:** Configurable 25/5 default cycles with start/pause/complete functionality and desktop notifications.
-   **Analytics:** Daily/weekly reports showing planned vs. actual time, completion rate, and time spent by tags.
-   **Sync & Persistence:** Local-first storage using IndexedDB via `localforage`, with JSON export/import capabilities.
-   **Responsive Design:** Mobile-first approach with a responsive layout, including a bottom navigation bar for mobile devices.
-   **Accessibility (A11y):** Focus on keyboard navigability and ARIA attributes for interactive elements.

## Tech Stack

-   **Frontend:** React 18 + TypeScript
-   **Build Tool:** Vite
-   **UI Framework:** Tailwind CSS
-   **State Management:** Zustand
-   **Asynchronous Data/Caching:** React Query (though not heavily utilized in this MVP)
-   **Date Manipulation:** `date-fns`
-   **Calendar Component:** FullCalendar (`@fullcalendar/react`, `@fullcalendar/daygrid`, `@fullcalendar/timegrid`, `@fullcalendar/interaction`)
-   **Charting:** Recharts
-   **Local Storage:** `localforage` (for IndexedDB persistence)
-   **Testing:** Vitest (Unit/Component), React Testing Library, Playwright (E2E - basic setup, debugging skipped as per user request)
-   **Code Quality:** ESLint (Airbnb + React + TypeScript config), Prettier
-   **Git Hooks:** Husky (not fully configured in this MVP)
-   **CI:** GitHub Actions (basic lint, typecheck, test setup)

## Getting Started

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd time-management-app
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
    *Note: Due to potential dependency conflicts with `eslint-config-airbnb-typescript` and newer ESLint versions, `npm install` might require `--legacy-peer-deps`.*

3.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

## Available Scripts

-   `npm run dev`: Starts the development server.
-   `npm run build`: Builds the app for production.
-   `npm run lint`: Runs ESLint checks.
-   `npm run preview`: Previews the production build locally.
-   `npm run test`: Runs Vitest unit and component tests.
-   `npx playwright test`: Runs Playwright E2E tests (requires dev server running).

## Project Structure

```
/src
  /app (routing, main App component)
  /components (reusable UI components)
  /features
    /tasks (Task Manager logic and components)
    /calendar (Calendar logic and components)
    /focus (Pomodoro/Focus Mode logic and components)
    /analytics (Analytics reporting)
    /settings (Settings panel)
  /stores (Zustand state slices)
  /lib (utilities: date, parser, notifications, types)
  /services (persistence adapters: IndexedDB)
  /styles (tailwind.css, tokens)
  /test (Vitest setup)
```

## Architectural Decisions

-   **State Management:** Zustand was chosen for its simplicity and performance, providing a lightweight global state solution. Actions are directly integrated into the store for clear state mutations.
-   **Persistence:** A `StorageService` abstraction was implemented to allow for easy swapping between `localforage` (IndexedDB) for local-first persistence and a potential future API backend.
-   **UI/UX:** Tailwind CSS was selected for its utility-first approach, enabling rapid development of a custom, responsive design based on defined design tokens.
-   **Testing Strategy:** A multi-layered testing approach was adopted, including Vitest for fast unit and component tests, and Playwright for robust end-to-end testing of critical user flows.

## Known Limitations & Future Enhancements

-   **E2E Tests:** Playwright E2E tests are currently failing due to environment-specific rendering issues that were not fully debugged as per user request. This would be a priority for future work.
-   **FullCalendar CSS:** The direct imports of FullCalendar CSS in `main.tsx` were commented out due to a suspected blocking issue during app startup in the Playwright test environment. A more robust way to include these styles is needed.
-   **Natural Language Parsing:** The parser for quick-add is basic; more advanced date parsing and error handling could be implemented.
-   **Conflict Resolution UI:** The calendar conflict detection currently uses a simple `alert`. A more user-friendly UI for resolving overlaps would be beneficial.
-   **Accessibility:** While efforts were made, a full WCAG AA audit and implementation of all accessibility features (e.g., roving tabindex, comprehensive ARIA roles) would require further dedicated work.
-   **Performance:** Optimizations like code-splitting heavy routes, memoization, and list virtualization were not fully implemented in this MVP.
-   **Stretch Goals:** PWA support, ICS export/Google Calendar import, and multi-device sync via a mock API are planned future enhancements.

## Demo Script

1.  **Open the application:** Navigate to `http://localhost:5173` in your browser.
2.  **Add a Task:** Click the "Add Task" button and enter a title. Observe it appears in the list.
3.  **Quick Add Task:** Press `⌘/Ctrl+K` to open the command palette. Type a task like "Buy groceries #home p3 45m tomorrow 6pm" and press Enter. Observe the task appears with parsed details.
4.  **Mark Task Done:** Click the checkbox next to a task. Observe the title gets a strikethrough.
5.  **Edit Task:** Click the "..." menu next to a task, then "Edit". Change the title and save.
6.  **Delete Task:** Click the "..." menu next to a task, then "Delete".
7.  **Add Time Block:** Go to the Calendar view. Click and drag on the calendar to create a new time block. Choose to link it to an existing task or enter a custom title. Observe the block appears.
8.  **Move/Resize Time Block:** Drag an existing time block to a new time slot or resize it. Observe the block updates.
9.  **Pomodoro Timer:** Go to the Dashboard. Start the Pomodoro timer. Observe the countdown. (Enable notifications if prompted).
10. **Analytics:** Navigate to the Analytics view. Observe the updated stats for completed tasks, focus time, and charts.
11. **Export/Import:** Click "Export" to download your current state. Click "Import" and select the downloaded file to restore the state.