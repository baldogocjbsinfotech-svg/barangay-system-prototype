# Lungsod ng Kabayanihan - Barangay Management System (UI Prototype)

A front-end prototype that shows how barangay staff and residents would manage resident records and request barangay documents. It has no database or backend. All forms, statuses and actions are simulated, and all data is fictional.

## GROUP 6 - Members
1. Baldogo, Chris Juztine A.
2. Diego, Khem S.
3. San Antonio, Reymon John S.
4. Santiago, Juvelyn A.
5. Sarmineto, Paolo B.

## Section
BSIT-3B

## How to open
1. On GitHub, click **Code > Download ZIP**, then unzip the file (or clone the repository).
2. Open the unzipped folder and double-click `index.html` to open it in a web browser.

No server, database or installation is needed. An internet connection is only used to load the Public Sans font; the prototype still works without it.

## Main user flow (walkthrough)

**Flow A: Request a barangay document (Clearance or Indigency)**
Dashboard > Request Document > choose the document type and fill in the form > Submit request > confirmation with a reference number > Track this request > status tracker (Submitted > Under Review > Ready for Pickup > Released). The "Staff: move to next step" button simulates staff updating the status.

**Flow B: Manage a resident record**
Dashboard > Residents > search or filter by zone > View profile > Edit or Delete (with confirmation dialog) > Add Resident > confirmation message.

## Requirement-to-screen checklist

| ID | Functional requirement | Screen / section |
|---|---|---|
| FR-1 | Dashboard with Filipino time-of-day greeting and date, summary counts (total, active, senior citizens, PWD), residents-per-zone chart and recently registered residents | `index.html` |
| FR-2 | Register a new resident (form and confirmation) | `add-resident.html` |
| FR-3 | List of residents with search by name or ID and filter by zone | `residents.html` |
| FR-4 | Resident profile with full details | `resident-profile.html` |
| FR-5 | Edit resident information | `edit-resident.html` |
| FR-6 | Delete resident with confirmation dialog | `residents.html`, `resident-profile.html` |
| FR-7 | Color-coded zone labels; identify senior citizens and PWD | `residents.html` (Zone and Group columns), `index.html` (summary cards) |
| FR-8 | Request a Barangay Clearance (purpose, copies, pickup date, fee shown) | `clearance-request.html` |
| FR-9 | Request a Certificate of Indigency (purpose, pickup date, free of charge) | `clearance-request.html` |
| FR-10 | Request confirmation with reference number | `clearance-request.html` (shown after submit) |
| FR-11 | Track the status of document requests | `clearance-status.html` |
| FR-12 | Staff moves a request to the next status | `clearance-status.html` (staff button) |

## Files
- `index.html` - dashboard
- `residents.html`, `add-resident.html`, `edit-resident.html`, `resident-profile.html` - resident management
- `clearance-request.html`, `clearance-status.html` - document requests
- `css/style.css` - styles
- `js/data.js` - fictional sample data
- `js/main.js` - shared layout and helper functions
- `assets/` - barangay seal
