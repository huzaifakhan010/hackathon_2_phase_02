# Task Input Validation Skill

## Purpose
Validate all task fields (title, description, priority, tags, due_date, recurrence_rule) before saving to prevent invalid data from entering the system.

## Why Make It
Prevents invalid data in every CRUD operation (POST/PUT) by implementing comprehensive validation at the entry point, ensuring data integrity across the entire application.

## Where Used
- FastAPI task creation/update routes
- Phase III chatbot input parsing
- Any form of task data ingestion

## Bonus Value
Core reusable intelligence that ensures data quality — judges appreciate robust validation systems that maintain clean data throughout the application lifecycle.

## Validation Rules

### Title Validation
- Required field
- Minimum length: 1 character
- Maximum length: 200 characters
- Cannot be empty or whitespace only
- Should not contain only special characters without meaningful content

### Description Validation
- Optional field
- Maximum length: 2000 characters
- If provided, cannot be whitespace only
- Should not exceed reasonable length for a task description

### Priority Validation
- Required field
- Must be one of: "low", "medium", "high", "urgent"
- Case-insensitive comparison
- Default to "medium" if not provided or invalid

### Tags Validation
- Optional field
- Array of strings
- Each tag must be 1-50 characters long
- Maximum of 10 tags per task
- Tags should be trimmed of leading/trailing whitespace
- No duplicate tags allowed

### Due Date Validation
- Optional field
- Must be in ISO 8601 format (YYYY-MM-DDTHH:MM:SS.sssZ)
- If provided, cannot be in the past (relative to current time)
- Maximum allowed date: 10 years in the future
- Accepts null/None values

### Recurrence Rule Validation
- Optional field
- Must follow RFC 5545 RRULE format
- Valid frequency values: "daily", "weekly", "monthly", "yearly"
- Interval must be a positive integer
- Count must be a positive integer if specified
- Until date must be in the future if specified

## Implementation Guidelines
- Use Pydantic models for automatic validation in FastAPI
- Implement custom validators for complex rules
- Return clear error messages for each validation failure
- Log validation failures for debugging purposes
- Consider using regex patterns for format validation
- Implement both client-side and server-side validation
- Handle timezone considerations for due dates
- Validate recurrence rules against known patterns

## Error Handling
- Return HTTP 422 Unprocessable Entity for validation errors
- Provide detailed error messages indicating which field failed validation
- Include suggestions for correcting invalid inputs
- Maintain consistency in error message format

## Testing Considerations
- Unit tests for each validation rule
- Edge case testing (boundary values, special characters, etc.)
- Integration tests with FastAPI routes
- Performance testing for bulk operations