// Sample resident records used throughout the prototype.
// Update the records in this file to change the information shown on each page.

const residents = [
    {
        id: "R-001",
        name: "Juan Dela Cruz",
        sex: "Male",
        birth: "1985-03-14",
        civil: "Married",
        zone: "Zone 1",
        address: "12 Sample St.",
        contact: "0917-000-0001",
        group: "None",
        status: "Active"
    },
    {
        id: "R-002",
        name: "Maria Santos",
        sex: "Female",
        birth: "1992-07-22",
        civil: "Single",
        zone: "Zone 2",
        address: "5 Example Ave.",
        contact: "0917-000-0002",
        group: "None",
        status: "Active"
    },
    {
        id: "R-003",
        name: "Pedro Reyes",
        sex: "Male",
        birth: "1950-11-02",
        civil: "Widowed",
        zone: "Zone 3",
        address: "8 Demo Lane",
        contact: "0917-000-0003",
        group: "Senior Citizen",
        status: "Active"
    },
    {
        id: "R-004",
        name: "Liza Mendoza",
        sex: "Female",
        birth: "1998-01-30",
        civil: "Single",
        zone: "Zone 1",
        address: "3 Sample St.",
        contact: "0917-000-0004",
        group: "None",
        status: "Active"
    },
    {
        id: "R-005",
        name: "Carlo Bautista",
        sex: "Male",
        birth: "1979-09-09",
        civil: "Married",
        zone: "Zone 4",
        address: "21 Test Road",
        contact: "0917-000-0005",
        group: "PWD",
        status: "Active"
    },
    {
        id: "R-006",
        name: "Rosa Villanueva",
        sex: "Female",
        birth: "1945-05-18",
        civil: "Widowed",
        zone: "Zone 2",
        address: "7 Example Ave.",
        contact: "0917-000-0006",
        group: "Senior Citizen",
        status: "Active"
    },
    {
        id: "R-007",
        name: "Mark Lopez",
        sex: "Male",
        birth: "2001-12-11",
        civil: "Single",
        zone: "Zone 3",
        address: "9 Demo Lane",
        contact: "0917-000-0007",
        group: "None",
        status: "Moved Out"
    },
    {
        id: "R-008",
        name: "Grace Ramos",
        sex: "Female",
        birth: "1988-04-25",
        civil: "Married",
        zone: "Zone 4",
        address: "14 Test Road",
        contact: "0917-000-0008",
        group: "None",
        status: "Active"
    },
    {
        id: "R-009", name: "Angelica Torres", sex: "Female", birth: "1995-06-17", civil: "Single",
        zone: "Zone 1", address: "18 Sample St.", contact: "0917-000-0009", group: "None", status: "Active"
    },
    {
        id: "R-010", name: "Ramon Garcia", sex: "Male", birth: "1948-02-08", civil: "Married",
        zone: "Zone 2", address: "11 Example Ave.", contact: "0917-000-0010", group: "Senior Citizen", status: "Active"
    },
    {
        id: "R-011", name: "Nina Aquino", sex: "Female", birth: "2003-10-03", civil: "Single",
        zone: "Zone 4", address: "6 Test Road", contact: "0917-000-0011", group: "None", status: "Active"
    },
    {
        id: "R-012", name: "Joel Castillo", sex: "Male", birth: "1982-08-21", civil: "Married",
        zone: "Zone 4", address: "25 Test Road", contact: "0917-000-0012", group: "PWD", status: "Active"
    }
];

// Sample document requests (fictional, simulated statuses).
// Types: Barangay Clearance, Certificate of Indigency
// Status order: Submitted > Under Review > Ready for Pickup > Released
const CLEARANCE_STEPS = ["Submitted", "Under Review", "Ready for Pickup", "Released"];

const clearances = [
    { ref: "CL-2026-001", type: "Barangay Clearance", resident: "R-002", purpose: "Employment", copies: 1, pickup: "2026-12-03", status: "Released" },
    { ref: "CL-2026-002", type: "Barangay Clearance", resident: "R-005", purpose: "Business permit", copies: 2, pickup: "2026-12-08", status: "Ready for Pickup" },
    { ref: "CI-2026-001", type: "Certificate of Indigency", resident: "R-003", purpose: "Medical assistance", copies: 1, pickup: "2026-12-09", status: "Under Review" },
    { ref: "CI-2026-002", type: "Certificate of Indigency", resident: "R-006", purpose: "Burial assistance", copies: 1, pickup: "2026-12-05", status: "Released" },
    { ref: "CL-2026-003", type: "Barangay Clearance", resident: "R-001", purpose: "Travel / ID application", copies: 1, pickup: "2026-12-10", status: "Under Review" }
];

// Options that change depending on the document type.
const DOC_TYPES = {
    "Barangay Clearance": {
        prefix: "CL",
        fee: "PHP 50.00 per copy (pay at pickup)",
        purposes: ["Employment", "Business permit", "Travel / ID application", "School requirement"]
    },
    "Certificate of Indigency": {
        prefix: "CI",
        fee: "Free of charge",
        purposes: ["Medical assistance", "Burial assistance", "Educational assistance / scholarship", "Free legal aid"]
    }
};
