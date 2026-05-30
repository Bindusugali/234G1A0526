# Stage 1

## Priority Inbox Architecture & Strategy

### Priority Rules

Placement > Result > Event

Weights:

- Placement = 3
- Result = 2
- Event = 1

### Sorting Logic

Notifications are sorted using:

1. Weight
2. Recency

If two notifications have the same weight,
the most recent notification is ranked first.

### Algorithm

1. Receive notifications.
2. Assign weights.
3. Sort by weight.
4. Break ties using timestamp.
5. Return top 10 notifications.

### Efficient Maintenance of Top 10

For production scale systems, use a Min Heap
(Priority Queue) of size 10.

Benefits:

- O(log n) insertion
- Constant memory footprint
- Real-time updates

### Future Enhancements

- User-specific ranking
- AI-based prioritization
- Redis caching
- Notification personalization