# Turtle Wealth ResultsCard: All-Time High Badge & Multi-Fund Styling

An enhancement to the Turtle Wealth Earnings ResultsCard and Result Commentary to support an "ALL-TIME-HIGH" (ATH) badge and cell highlight for the Profit metric, as well as flexible multi-fund branding including an optional secondary "Profit Mantra" badge.

## User Review & Critical Decisions

> [!IMPORTANT]
> The following key decisions have been confirmed through interactive clarification and reference image analysis:

- **Confirmed Decision 1 (ATH Display)**: When the Profit line item is marked as ATH, the table row displays an upward trending chart icon alongside an `ALL-TIME-HIGH` badge colored in the active fund theme. In addition, the latest quarter profit cell is highlighted with a themed background and an "ATH" stamp.
- **Confirmed Decision 2 (Profit Mantra Color)**: The Profit Mantra badge uses the exact color `rgb(204, 153, 0)` with a coordinated warm gold-tinted surface and border.
- **Confirmed Decision 3 (Multi-Fund Combinations)**: Users can select Wealth Mantra or Growth Mantra as the primary fund, with an option to include Profit Mantra as a secondary badge. This supports all four specified configurations:
  1. Wealth Mantra
  2. Growth Mantra
  3. Wealth Mantra + Profit Mantra
  4. Growth Mantra + Profit Mantra
- **Confirmed Decision 4 (Exported Images)**: Checkbox toggles and edit inputs remain interactive in edit mode but are completely replaced by polished, presentation-ready badges and styled cells in exported PNG cards.

---

## 1. Overview & Core Concept

- **What It Does**: Enables equity research analysts and wealth managers at Turtle Wealth to quickly flag record-breaking earnings quarters (All-Time-High Profit) with eye-catching badges and cell stamps, and to brand company updates across single or dual fund strategies (e.g., Growth Mantra, Wealth Mantra, and Profit Mantra).
- **Target Audience**: Investment analysts, wealth managers, and social media/client communicators generating official quarterly earnings cards.
- **Key Value**: Accurately reflects peak quarterly performance to clients at a glance, reduces manual image editing overhead, and aligns output with official Turtle Wealth branding guidelines.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Table Configuration & ATH Toggle**:
   - In Step 1 (Build Table), the analyst can toggle a clean checkbox beside the Profit line item: `[✓] All-Time High (ATH)`.
   - When checked, the label immediately updates to show the metric name `Profit`, an upward trending chart icon (`TrendingUp`), and a bold solid pill badge: `ALL-TIME-HIGH`.
   - The current quarter value cell receives a distinctive background tint (soft emerald/fund tint) with bold text and an "ATH" micro-stamp indicating peak historical earnings.
   - When unchecked, the row renders standard formatting.

2. **Fund Selection & Profit Mantra Integration**:
   - In the Fund settings panel (Step 1 & Step 2), below the primary fund selector (`Growth Mantra` vs `Wealth Mantra`), a toggle is provided:
     `[✓] Include Profit Mantra fund badge`
   - In the Result Commentary header:
     - Prominent Company Name: Large bold typography (`text-2xl font-display font-extrabold text-slate-900 tracking-tight`).
     - Fund Badges Row: Displays the primary fund pill (`Growth Mantra` in teal/sky, or `Wealth Mantra` in deep red), followed by the secondary `Profit Mantra` badge (warm gold `#CC9900` / `rgb(204, 153, 0)`) when enabled.
     - Subtitle: `{tableData.period} Earnings Update` (e.g. `Q2 FY27 Earnings Update`).

3. **High-Fidelity Export (Card PNG & Card + Commentary PNG)**:
   - When downloading or generating PNGs, form controls (checkboxes, remove buttons, paste triggers) are stripped from the DOM capture.
   - The rendered image cleanly showcases the polished `ALL-TIME-HIGH` badge, the highlighted profit value with ATH stamp, and the fund pill badges.

### Visual Identity & Theme Tokens

- **Growth Mantra**:
  - Primary: `rgb(0, 128, 128)` (Teal)
  - Pill Surface: `rgba(0, 128, 128, 0.10)`
  - Pill Text: `rgb(0, 102, 102)`
  - ATH Badge Background: `rgb(0, 128, 128)` with white text
- **Wealth Mantra**:
  - Primary: `rgb(192, 0, 0)` (Deep Crimson)
  - Pill Surface: `rgba(192, 0, 0, 0.10)`
  - Pill Text: `rgb(160, 0, 0)`
  - ATH Badge Background: `rgb(192, 0, 0)` with white text
- **Profit Mantra**:
  - Primary Accent: `rgb(204, 153, 0)` (Warm Gold)
  - Pill Surface: `rgba(204, 153, 0, 0.14)`
  - Pill Border: `rgba(204, 153, 0, 0.35)`
  - Pill Text: `rgb(150, 110, 0)`
- **Typography**:
  - Headlines & Brand: `Plus Jakarta Sans` / `Outfit` Display Bold
  - Numbers & Metrics: `tabular-nums font-semibold`

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Per-Metric Flag vs Global ATH State**
  - *Chosen Approach*: Store `is_ath?: boolean` on the `Metric` interface in `types.ts` while providing a dedicated toggle on rows recognized as Net Profit / PAT (with an option to toggle on any metric row if desired).
  - *Why*: Allows persistent state per line item so reordering or editing metrics does not desynchronize the ATH indicator.
  - *Alternatives Considered*: A single top-level `profitAth: boolean` state was considered, but tying it to `metric.id` prevents bugs when editing multiple rows or changing line item labels.

- **Decision 2: Fund Badge Hierarchy in Result Commentary**
  - *Chosen Approach*: Place Company Name at the top in large bold type, followed immediately by the horizontal badge strip (`[Growth Mantra]` + `[Profit Mantra]`), followed by `{period} Earnings Update`.
  - *Why*: Exactly replicates the user-provided reference design (`/public/assets/aistudio/image_9ab33c54.png`) and creates strong visual hierarchy and readability.
  - *Alternatives Considered*: Leaving the old dash-separated title (`Fund – Company`) was rejected because it failed to support multiple fund pills cleanly.

- **Decision 3: Export Cleanliness via `isCapturing` State**
  - *Chosen Approach*: Use the existing reactive `isCapturing` / `isCapturingSingle` state flags to conditionally render badges in pure SVG/CSS instead of form elements during `html2canvas` rasterization.
  - *Why*: Guarantees that the generated PNG matches the reference image pixel-for-pixel without visible checkboxes or hover handles.

---

## 4. Technical Architecture & Data Strategy

```
┌─────────────────────────────────────────────────────────────┐
│                       App State                             │
│  - tableData (metrics: Metric[] with is_ath?: boolean)      │
│  - fund: "Growth Mantra" | "Wealth Mantra"                  │
│  - includeProfitMantra: boolean                             │
│  - isCapturing: boolean (for clean html2canvas export)      │
└──────────────┬──────────────────────────────┬───────────────┘
               │                              │
               ▼                              ▼
┌──────────────────────────────┐ ┌────────────────────────────┐
│      ResultsCard Table       │ │     Result Commentary      │
│ ┌──────────────────────────┐ │ │ ┌────────────────────────┐ │
│ │ Title: Company & Period  │ │ │ │ Company Name (Display) │ │
│ ├──────────────────────────┤ │ │ ├────────────────────────┤ │
│ │ Profit Row:              │ │ │ │ Fund Badges:           │ │
│ │  - Label + ATH Badge     │ │ │ │  [Primary] [Profit]    │ │
│ │  - Current Val (Tinted)  │ │ │ ├────────────────────────┤ │
│ │  - [ATH] Stamp           │ │ │ │ Period Earnings Update │ │
│ │  - QOQ & YOY Changes     │ │ │ ├────────────────────────┤ │
│ └──────────────────────────┘ │ │ │ Turtle Score & Bullets │ │
│                              │ │ └────────────────────────┘ │
└──────────────────────────────┘ └────────────────────────────┘
```

### Data Model Updates (`src/types.ts`)

```typescript
export interface Metric {
  id: string;
  label: string;
  current: number | null;
  prev_q: number | null;
  prev_y: number | null;
  is_ratio: boolean;
  lower_is_better: boolean;
  decimals: number;
  is_merged?: boolean;
  merged_value?: string;
  is_ath?: boolean; // All-Time High indicator
}
```

### Component State & Handler Mapping

1. **ATH Row Checkbox & Badge Rendering**:
   - Helper `isProfitRow(metric)` identifies Net Profit / PAT rows, displaying the `[✓] ATH` toggle beside the label during editing.
   - When `metric.is_ath` is true:
     - Renders an upward chart icon (`TrendingUp` from lucide-react) + `ALL-TIME-HIGH` badge in `colors.primary`.
     - Highlights current quarter cell with `rgba(..., 0.08)` and an unobtrusive `ATH` badge tag.
2. **Profit Mantra Toggle**:
   - `includeProfitMantra` boolean state initialized to `false`.
   - Control added to Fund Settings section in Step 1 & Step 2.
3. **Commentary Header & Text Export**:
   - Commentary header rewritten to match the reference layout.
   - "Copy Text" button updated to include both funds when `includeProfitMantra` is active (e.g. `Growth Mantra & Profit Mantra – Company Name`).
4. **Export Integrity**:
   - Both single card export (`table-card-wrapper`) and combined card export (`full-card-commentary`) verified to produce crisp PNGs.
