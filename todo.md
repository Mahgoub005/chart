# Persistent grade entry checklist

## Database-backed persistence update

- [x] Upgrade the static project to the full-stack database template.
- [x] Create a dated grades table and apply its migration.
- [x] Add typed server procedures for listing and saving grades.
- [x] Replace local-only grade persistence with database-backed queries and mutations; remove demo fallback data and show a real empty state.
- [x] Validate save/load contracts, protected procedure tests, build, empty-state preview, and create a new checkpoint.

## Date-based daily history update

- [x] Add a date selector to the grade-entry panel.
- [x] Save multiple dated records without overwriting prior days.
- [x] Aggregate saved records into one chart point per day.
- [x] Keep chart labels and subject summaries aligned with the selected history.
- [x] Verify the date selector, multi-day aggregation logic, database-driven refresh-safe rendering, and save a new checkpoint.

- [x] Add a stable localStorage data model for saved subject grades keyed by date.
- [x] Hydrate the dashboard chart and subject summaries from saved grade data on load.
- [x] Save each manually entered grade immediately and show a clear saved-state confirmation.
- [x] Preserve validation, accessibility labels, chart filtering, and responsive layout.
- [x] Verify the persistence build, responsive rendering, and create a new checkpoint.

## Identity update

- [x] Display Sama Abdalluh as the client name.
- [x] Display Abdelrahman Mahgoub as the administrator name.
- [x] Verify the updated identity labels and save a new checkpoint.
