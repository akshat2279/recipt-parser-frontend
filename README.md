# Receipt Parser AI - Frontend Application

A "Correction-First" React interface designed for high-accuracy financial data entry. This application bridges the gap between AI-driven extraction and human verification.

##  Key Features

### 1. The Intelligent Editor (Slide-in Panel)

- **Contextual UI**: A dedicated workspace to review and refine AI extractions (Merchant, Date, Line Items, Total).
- **Confidence Badging**:
  - AI Verified: Displayed for extractions with >0.9 confidence.
  - Review Required: Warning banner displayed for scores <0.8.
- **Smart Calculation**: A "Calculate from Items" utility that uses toFixed(2) precision logic to eliminate floating-point rounding errors common in JavaScript.

### 2. High-Fidelity Validation

Located in `/src/utils/validators.ts`, the system enforces strict financial rules in real-time:

- **Date**: Enforces YYYY-MM-DD format; prevents entries older than year 2000 or more than 1 month into the future.
- **Merchant**: Validates length (2-100 characters) to prevent "garbage" OCR results.
- **Total**: Logical bounds checking ($0.01 to $1,000,000).

### 3. Graceful Extraction Fallbacks

- **Blank Schema Support**: If the AI fails to parse a document, the UI gracefully degrades to a manual entry form rather than crashing.
- **Auto-Totaling**: If the backend provides line items but fails to extract a total, the frontend automatically populates it from the item sum to save the user a step.

### 4. Soft Validation for Math Discrepancies

- **Proactive Warning**: When the total doesn't match the sum of line items, a yellow warning icon (⚠️) appears next to the Total field.
- **User-Friendly Message**: Displays both values and prompts the user to click "Calculate from Items" to fix.
- **Non-Blocking**: The save button remains functional, respecting the user as the final authority on data accuracy.

## Technical Stack & Details

- **React + Vite**: For high-speed development and optimized builds.
- **Tailwind CSS**: For the slide-in panel and responsive receipt list.
- **TypeScript**: For type-safe component development.
- **Persistence**: Integrates with the GET /api/receipts/ history panel, which auto-refreshes upon a successful save.
- **API Resilience**: All interactions follow a { success, message, data } contract, ensuring no unhandled exceptions break the UI state.

## Getting Started

### 1. Installation

```bash
npm install
```


### 2. Development

```bash
npm run dev
```

## Engineering Decisions

### 1. Optimistic Feedback & Toasts

Instead of hard-throwing errors, we use a global toast system. This ensures that even if an API call fails, the user remains in control of their current data without losing progress.

### 2. Professional Input Discipline

All form fields are configured with `autoComplete="off"` and `spellCheck="false"`. While minor, this prevents browser UI elements from obscuring critical receipt data during the correction phase.

### 3. Floating Point Precision

To prevent errors like $0.1 + $0.2 = $0.30000000000000004, all financial calculations are handled through a dedicated utility that ensures currency-accurate rounding.

## API Integration

| Action | Endpoint | Method |
|--------|----------|--------|
| Extract | /api/receipts/upload | POST (Multipart) |
| Persist | /api/receipts/save | POST (JSON) |
| History | /api/receipts/ | GET |

## Data Flow

1. **Upload State**: User selects image → File is sent to `/api/receipts/upload`.
2. **Review State**: The form populates with AI data.
3. **Correction State**: User edits fields. The UI tracks `isDirty` status to prevent accidental navigation.
4. **Finalize**: User clicks "Save" → POST to `/api/receipts/save`.

## Product Pushback (Assignment Q5)

### The Issue: The "Phantom Total" Dilemma

The project specification requires that the user can edit any field. However, it does not address the scenario where a user edits a Line Item but forgets to update the Total, or vice versa.

### My Pushback:

Strictly enforcing "Math Symmetry" (Total must equal the sum of items) can be frustrating for users dealing with receipts that have unlisted surcharges or complex tax rounding.

### The Solution:

I implemented a "Soft Validation" approach. The UI highlights the discrepancy with a warning icon and message, but the "Save" button remains functional. This respects the user as the "final source of truth," allowing them to save data exactly as it appears on a potentially "mathematically incorrect" physical receipt.
