# Due Date & Reminder Parser Skill

## Purpose
Parse natural language or structured dates ("tomorrow 3pm", "next Friday", "in 2 days at 9 AM") into ISO datetime + reminder trigger offset

## Why Make It
Directly enables Advanced feature #2 (Due Dates & Time Reminders)

## Where Used
- Task creation/update forms (Phase II)
- Phase III chatbot commands

## Implementation Prompt

Create a robust date and time parser that can handle various natural language inputs and convert them to standardized ISO datetime formats with appropriate reminder offsets. The skill should be intelligent enough to handle relative dates, time zones, and provide accurate parsing.

### Requirements:
1. **Natural Language Parsing**: Handle phrases like:
   - "tomorrow at 3pm"
   - "next Friday"
   - "in 2 days at 9 AM"
   - "in 3 weeks"
   - "on March 15th at 2:30 PM"
   - "in 2 hours"
   - "next Monday at noon"
   - "this weekend"

2. **Output Format**: 
   - ISO 8601 datetime string (e.g., "2023-10-15T15:00:00Z")
   - Optional reminder offset in seconds/minutes/hours before the due date

3. **Time Zone Handling**: 
   - Accept timezone as input parameter
   - Convert to UTC for storage
   - Default to user's local timezone if not specified

4. **Error Handling**: 
   - Return appropriate error messages for unparseable dates
   - Provide suggestions for similar valid formats

5. **Flexibility**: 
   - Support both relative and absolute date/time specifications
   - Handle ambiguous inputs gracefully

### Implementation Suggestions:
- Use libraries like `dateutil.parser` or `parsedatetime` for natural language processing
- Consider using `pytz` for timezone handling
- Implement fallback mechanisms for edge cases
- Include unit tests for various date formats

### Expected Function Signature:
```python
def parse_due_date(date_input: str, timezone: str = None, reminder_offset: int = None) -> dict:
    """
    Parse a natural language date/time string into ISO format with optional reminder offset
    
    Args:
        date_input: Natural language date/time string
        timezone: Target timezone (optional, defaults to user's timezone)
        reminder_offset: Time before due date to trigger reminder (in seconds)
    
    Returns:
        Dictionary with parsed datetime and reminder info
    """
```

### Bonus Features:
- Intelligent parsing that learns from user patterns
- Support for recurring dates (weekly, monthly, etc.)
- Integration with calendar systems
- Natural language feedback for confirmation ("Setting your due date to Friday, March 15th at 3:00 PM, with a reminder 1 hour before")