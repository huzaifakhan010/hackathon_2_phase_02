# Smart Task Prioritizer & Tagger Skill

## Purpose
Suggest or auto-assign priority (high/medium/low) and tags based on title/description keywords or due date urgency

## Why Make It
Enhances Intermediate priorities + Advanced due dates

## Where Used
Add/Update task flow, search/filter ranking

## Bonus Value
Adds "intelligence" — perfect for reusable intelligence bonus

## Implementation Prompt

Create an intelligent task prioritizer and tagger that analyzes task titles and descriptions to automatically assign appropriate priority levels and relevant tags. This skill should incorporate natural language processing techniques to identify urgency indicators, importance signals, and semantic meaning to enhance task management efficiency.

### Requirements:
1. **Priority Classification**:
   - Automatically assign priority levels: high/medium/low
   - Identify urgency indicators (e.g., "urgent", "ASAP", "immediately", "critical")
   - Recognize importance signals (e.g., "important", "boss", "client", "deadline")
   - Consider due date proximity for dynamic priority adjustment
   - Allow for custom priority thresholds based on project or user preferences

2. **Tag Assignment**:
   - Auto-suggest relevant tags based on content analysis
   - Identify common categories (work, personal, health, finance, etc.)
   - Extract named entities (people, places, organizations) as tags
   - Support for custom tag dictionaries per user/project
   - Handle synonyms and related terms consistently

3. **Input Parameters**:
   - Task title/description text
   - Optional due date for urgency calculation
   - Optional existing tags to preserve
   - Optional user/project preferences for customization
   - Optional context (project, category, etc.)

4. **Output Format**:
   - Recommended priority level (high/medium/low)
   - Confidence score for the recommendation
   - Suggested tags as a list
   - Reasoning for the assignments
   - Option to override automatic suggestions

5. **Intelligence Features**:
   - Learn from user corrections to improve future suggestions
   - Adapt to individual user's priority patterns
   - Consider task dependencies for priority adjustments
   - Factor in user workload and capacity
   - Integrate with calendar to avoid conflicts

### Implementation Suggestions:
- Use natural language processing libraries (spaCy, NLTK, or transformers)
- Implement keyword-based classification with weighted scoring
- Consider sentiment analysis for nuanced priority assessment
- Include machine learning models trained on task management data
- Implement fuzzy matching for tag suggestions
- Store user preferences and learning data in a lightweight database
- Include comprehensive unit tests for various text inputs

### Expected Function Signature:
```python
def analyze_task_intelligence(title: str, description: str, due_date: str = None, context: dict = None) -> dict:
    """
    Analyze task content to suggest priority and tags

    Args:
        title: Task title
        description: Task description
        due_date: Optional due date for urgency calculation
        context: Additional context like project, user preferences, etc.

    Returns:
        Dictionary containing priority suggestion, confidence score, suggested tags, and reasoning
    """
```

### Bonus Features:
- Integration with calendar to assess urgency based on availability
- Machine learning model that adapts to user preferences over time
- Support for multilingual task content analysis
- Batch processing for multiple tasks
- API endpoints for integration with other tools
- Custom rule engine for domain-specific prioritization
- Real-time analysis as users type task details