# Master Automotive Mechanic UI/UX Mockup Concepts
**Mel Gives Car Solution · Garage Floor & Lift Interface Architecture**

---

## 1. Persona Profile: The Master Automotive Mechanic ("Mang Mel")

* **Domain Mastery:** Exceptional diagnostic intuition for mechanical engines, transmissions, braking hydraulics, OBD-II scanner codes, and underchassis wear.
* **Tech Comfort:** Low patience for complicated multi-step menus, tiny form fields, dropdown pickers, or technical developer jargon.
* **Operating Environment:**
  * Hands are frequently gloved or oily.
  * Lighting ranges from harsh tropical sunlight at the entrance to dim under-hoist lighting.
  * High ambient noise from air impact wrenches, compressors, and exhaust fans.
  * Distance: The screen may be viewed from 1 to 2 meters away while working with tools.
* **Core Principle:** **"Zero-Typing, One-Tap Statusing, High Contrast, Plain Automotive Language."**

---

## 2. The 3 Mockup Concepts & Navigation Approaches

### Concept 1: The "Digital Bay Clipboard" (Overview / Grid Paradigm)
* **Mental Model:** Mirrors the physical plastic clipboard hung on the post of each hydraulic lift or service bay.
* **Screen Placement:** Large wall-mounted 24"–32" display or a central 12" shop tablet.
* **Layout Structure:**
  * Horizontal 3-column bay grid representing **Bay 1 (2-Post Lift)**, **Bay 2 (Alignment Rack)**, and **Bay 3 (Electrical/Pit)**.
  * Each card has high-contrast colored borders (Amber = Working, Red = Needs Parts, Green = Ready).
  * License plate rendered in **32px bold monospace** (`NDO 8821`), instantly identifiable from across the garage.
* **Navigation / Interaction:**
  * **Zero tabs and zero navigation trees.** Everything is visible simultaneously on one single screen.
  * Giant primary action button (72px tall): `[ ✅ TAPOS NA ANG TRABAHO ]`.
  * Secondary 1-tap utility buttons: `[ ⚠️ Kulang sa Piyesa ]` and `[ 📞 Tawagin si Boss Mel ]`.

---

### Concept 2: The "Heads-Up Bench Station" (Single-Vehicle Work HUD)
* **Mental Model:** A ruggedized tablet mounted on an articulating arm right next to the active car's lift controls or mechanic workbench.
* **Screen Placement:** 10"–12" ruggedized tablet (IP65 rated or silicone case).
* **Layout Structure:**
  * **100% focused on ONE vehicle at a time.**
  * Top strip: Large vehicle badge with giant direct-call button: `[ 📞 TAWAGAN ANG MAY-ARI ]`.
  * Center area: **Physical Inspection Stamp Checklist**.
    * Mechanics do not type text. Each item has two oversized physical-style stamp buttons:
      * `[ ✔️ MAAYOS / TAPOS ]` (Emerald Green)
      * `[ ❌ PALITAN AGAD ]` (Vivid Crimson)
  * Bottom strip: Dual massive 72px buttons:
    * `[ 📸 KUNAN NG LITRATO ANG SIRA ]` (Instant camera capture for customer WhatsApp/Viber/SMS proof).
    * `[ 🏁 IPASA SA ROAD TEST / READY ]`.
* **Navigation / Interaction:**
  * Vehicle cycling via giant left/right stepper buttons: `[ ◀ BUMALIK ]` and `[ SUSUNOD NA KOTSE ▶ ]`.
  * No menus to get lost in; state saves automatically on each tap.

---

### Concept 3: The "Pocket Companion" (One-Handed Mobile Shift Feed)
* **Mental Model:** Smartphone carried in the mechanic's coverall pocket, operated with one thumb between tasks or while road-testing.
* **Screen Placement:** Mobile phone (iPhone / Android) in portrait mode.
* **Layout Structure:**
  * Linear vertical feed optimized for the **natural thumb sweep zone**.
  * Top card: **"Kasalukuyang Ginagawa" (Active Job)** with active bay elapsed time.
  * Split two-thumb action buttons:
    * Left thumb: `[ ✅ TAPOS NA ]`
    * Right thumb: `[ ⚠️ MAY SIRA ]`
  * Secondary queue cards below indicate what car arrives next.
  * Sticky bottom emergency trigger: `[ 🚨 HUMINGI NG TULONG SA IBANG BAY ]`.
* **Navigation / Interaction:**
  * Vertical scroll with oversized card tap zones.
  * Minimal inputs; designed for fast status updates without stopping work for more than 5 seconds.

---

## 3. Comparative Architecture & Deployment Matrix

| Dimension | Concept 1: Bay Clipboards | Concept 2: Bench Station HUD | Concept 3: Pocket Companion |
| :--- | :--- | :--- | :--- |
| **Primary Device** | Wall Monitor / Central Tablet | Lift-Mounted Rugged Tablet | Personal / Shop Smartphone |
| **Cognitive Load** | Low (Full shop glanceability) | Minimum (Tunnel vision on 1 car) | Low (Step-by-step thumb queue) |
| **Touch Target Size** | 60px–72px | 56px–80px | 56px–72px |
| **Typing Required** | 0% (Pure tap) | 0% (Stamp toggles) | 0% (One-thumb triggers) |
| **Customer Communication** | Indirect (Via shop runner) | 1-Tap Direct Call / Camera | 1-Tap SMS / Photo update |
| **Best Suited For** | Shop floor coordination & bay flow | Hands-on PMS, brake & underchassis work | Road tests, mobile runners, quick triage |

---

## 4. W3C Accessibility & Contrast Validation
* **WCAG 2.1 AAA Contrast:** Background `#0f172a` (Slate-950) with pure white `#ffffff` text provides a **16.2:1 contrast ratio** (well above the 7.0:1 AAA threshold).
* **Anti-Glare Color Coding:**
  * Active/Working: Amber-500 `#f59e0b`
  * Ready/Done: Emerald-600 `#059669`
  * Critical/Parts Needed: Red-600 `#dc2626`
  * Action Accents: Blue-600 `#2563eb`
* **Haptic / Touch Target Sizing:** All active elements satisfy WCAG 2.5.5 Enhanced Target Size (> 44x44px), averaging 56px to 80px to accommodate gloved or greasy fingertips.
