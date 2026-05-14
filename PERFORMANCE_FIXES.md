# Performance Fixes and Tips

## Backend API
- Add database indexes on lessons.module_id and modules.order_index if the dataset grows.
- Cache /api/modules and /api/modules/:id/lessons responses in memory for short durations.
- Increase MySQL pool size in backend-api/src/config/db.js when load grows.

## Admin panel
- Debounce module/lesson search inputs to reduce re-renders.
- Paginate tables once lesson count grows.
- Memoize derived lists and avoid full re-renders on every keystroke.

## Mobile app
- Use FlatList for long lists (modules and lessons) when production data grows.
- Avoid re-fetching course data on every screen by lifting state into a provider.
- Use Image cache strategies for module thumbnails once real assets are added.
