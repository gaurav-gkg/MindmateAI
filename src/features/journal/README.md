Journal feature

- `JournalForm` uses Zod + React Hook Form
- On submit: server action / API route saves to `journal_entries` collection
- Background worker analyzes entries and creates `stress_analysis` records
