# Data Model: Phase II Frontend Todo App

## Task Entity

**Fields:**
- `id`: string - Unique identifier for the task
- `title`: string - The task title/description (required)
- `description`: string - Detailed task description (optional)
- `status`: 'todo' | 'in-progress' | 'done' - Current task status
- `priority`: 'low' | 'medium' | 'high' | 'urgent' - Task priority level
- `tags`: string[] - Array of tags for categorization
- `dueDate`: Date | null - Optional deadline for the task
- `createdAt`: Date - Timestamp when task was created
- `updatedAt`: Date - Timestamp when task was last updated
- `userId`: string - Foreign key linking to the owning user
- `isCompleted`: boolean - Completion status flag
- `assignedTo`: string[] - Array of user IDs assigned to this task (future use)

**Validation Rules:**
- Title must be 1-200 characters
- Description must be 0-1000 characters
- Status must be one of the predefined values
- Priority must be one of the predefined values
- Tags must be 0-5 tags, each 1-30 characters
- Due date cannot be in the past (client-side validation)

## User Entity (Frontend Representation)

**Fields:**
- `id`: string - Unique user identifier
- `email`: string - User's email address
- `name`: string - Display name for the user
- `avatar`: string | null - URL to user's avatar image
- `role`: 'user' | 'admin' - User role (for future expansion)
- `preferences`: UserPreferences - User-specific settings
- `createdAt`: Date - Account creation timestamp

## UserPreferences Entity

**Fields:**
- `theme`: 'light' | 'dark' | 'system' - Preferred theme setting
- `notifications`: boolean - Whether notifications are enabled
- `language`: string - User's preferred language
- `dateFormat`: string - Preferred date format (e.g., 'MM/DD/YYYY')
- `timeFormat`: '12h' | '24h' - Preferred time format

## TaskFilter Entity

**Fields:**
- `status`: ('todo' | 'in-progress' | 'done')[] - Filter by status
- `priority`: ('low' | 'medium' | 'high' | 'urgent')[] - Filter by priority
- `tags`: string[] - Filter by tags
- `searchQuery`: string - Text search within titles/descriptions
- `dueDateRange`: { start: Date | null, end: Date | null } - Date range filter

## TaskSortConfig Entity

**Fields:**
- `sortBy`: 'createdAt' | 'updatedAt' | 'dueDate' | 'priority' | 'title' - Field to sort by
- `order`: 'asc' | 'desc' - Sorting order
- `groupBy`: 'priority' | 'status' | 'dueDate' | null - Optional grouping

## API Response Structures

### TaskResponse
Extends Task entity with additional API-specific fields:
- `links`: { self: string, related?: string[] } - API resource links
- `meta`: { version: string, lastModified: string } - Metadata about the record

### PaginatedTaskResponse
- `data`: TaskResponse[] - Array of task objects
- `pagination`: { page: number, pageSize: number, total: number, totalPages: number } - Pagination metadata
- `links`: { first: string, prev?: string, next?: string, last: string } - Navigation links

### ApiResponse<T>
Generic wrapper for all API responses:
- `success`: boolean - Indicates if the request was successful
- `data`: T - The response payload
- `message`: string - Human-readable message about the response
- `errors`: ApiError[] - Array of errors if success is false
- `timestamp`: string - ISO timestamp of the response

### ApiError
- `code`: string - Machine-readable error code
- `message`: string - Human-readable error description
- `field`: string | null - Field that caused the error (if applicable)
- `details`: Record<string, any> - Additional error details