// Single source of truth for Help Center data (offline-friendly).
// This is intentionally loaded via <script> so it works when opening index.html via file://
window.helpCenterData = {
  "categories": [
    {
      "id": "Dashboard",
      "class": "cat-dashboard",
      "icon": "<svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
      "sidebarIcon": "<svg class=\"sidebar-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>"
    },
    {
      "id": "Import Files",
      "class": "cat-import",
      "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M12 3v12M7 10l5 5 5-5M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
      "sidebarIcon": "<svg class=\"sidebar-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3v12M7 10l5 5 5-5M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2\"/></svg>"
    },
    {
      "id": "Administration",
      "class": "cat-admin",
      "icon": "<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 20c0-4 3.6-7 8-7s8 3 8 7\" stroke-linecap=\"round\"/></svg>",
      "sidebarIcon": "<svg class=\"sidebar-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 20c0-4 3.6-7 8-7s8 3 8 7\"/></svg>"
    },
    {
      "id": "Client Management",
      "class": "cat-clients",
      "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M23 21v-2a4 4 0 00-3-3.87\"/><path d=\"M16 3.13a4 4 0 010 7.75\"/></svg>",
      "sidebarIcon": "<svg class=\"sidebar-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75\"/></svg>"
    },
    {
      "id": "Group Management",
      "class": "cat-groups",
      "icon": "<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"5\" r=\"3\"/><circle cx=\"5\" cy=\"19\" r=\"3\"/><circle cx=\"19\" cy=\"19\" r=\"3\"/><path d=\"M12 8v4l-4 4M12 12l4 4\"/></svg>",
      "sidebarIcon": "<svg class=\"sidebar-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"5\" r=\"3\"/><circle cx=\"5\" cy=\"19\" r=\"3\"/><circle cx=\"19\" cy=\"19\" r=\"3\"/><path d=\"M12 8v4l-4 4M12 12l4 4\"/></svg>"
    },
    {
      "id": "Error Handling",
      "class": "cat-errors",
      "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z\"/><line x1=\"12\" y1=\"9\" x2=\"12\" y2=\"13\"/><line x1=\"12\" y1=\"17\" x2=\"12.01\" y2=\"17\"/></svg>",
      "sidebarIcon": "<svg class=\"sidebar-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z\"/><line x1=\"12\" y1=\"9\" x2=\"12\" y2=\"13\"/><line x1=\"12\" y1=\"17\" x2=\"12.01\" y2=\"17\"/></svg>"
    },
    {
      "id": "Audit Logs",
      "class": "cat-audit",
      "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z\"/><polyline points=\"14 2 14 8 20 8\"/><line x1=\"16\" y1=\"13\" x2=\"8\" y2=\"13\"/><line x1=\"16\" y1=\"17\" x2=\"8\" y2=\"17\"/><line x1=\"10\" y1=\"9\" x2=\"8\" y2=\"9\"/></svg>",
      "sidebarIcon": "<svg class=\"sidebar-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z\"/><polyline points=\"14 2 14 8 20 8\"/><line x1=\"16\" y1=\"13\" x2=\"8\" y2=\"13\"/><line x1=\"16\" y1=\"17\" x2=\"8\" y2=\"17\"/><line x1=\"10\" y1=\"9\" x2=\"8\" y2=\"9\"/></svg>"
    }
  ],
  "helpArticles": [
    {
      "id": "dashboard-overview",
      "category": "Dashboard",
      "categoryClass": "cat-dashboard",
      "title": "Dashboard Overview",
      "description": "Understand the main dashboard layout and key metrics",
      "keywords": ["dashboard", "overview", "home", "main screen", "navigate", "layout", "metrics", "start"],
      "steps": [
        { "text": "Log in with your credentials to access the system.","image":"images/hero1.png","description":"This is the first screen you see after logging in." },
        { "text": "The <strong>Dashboard</strong> is the first screen you see after logging in." },
        { "text": "Key metrics and summary cards are displayed at the top of the page." },
        { "text": "Use the left navigation panel to access different modules." },
        { "text": "Notifications and alerts appear in the top-right corner." }
      ],
      "note": "The dashboard automatically refreshes every few minutes to reflect the latest data.",
      "bullets": null
    },
    {
      "id": "dashboard-navigate",
      "category": "Dashboard",
      "categoryClass": "cat-dashboard",
      "title": "Navigating the Dashboard",
      "description": "Learn how to move between modules and find features quickly",
      "keywords": ["navigate", "navigation", "menu", "sidebar", "go to", "find", "access", "module"],
      "steps": [
        { "text": "Click on any module icon in the left sidebar to open it." },
        { "text": "Use the breadcrumb at the top to track your current location." },
        { "text": "Click the <strong>Home</strong> icon at any time to return to the Dashboard." },
        { "text": "Recent activity is listed in the <strong>Activity Feed</strong> on the right panel." }
      ],
      "note": null,
      "bullets": null
    },
    {
      "id": "import-excel",
      "category": "Import Files",
      "categoryClass": "cat-import",
      "title": "Import Excel Files",
      "description": "Step-by-step guide to importing Excel spreadsheets into the system",
      "keywords": ["import", "excel", "upload", "files", "spreadsheet", "xlsx", "xls", "worksheet", "data"],
      "steps": [
        { "text": "Go to the <strong>Dashboard</strong> and click <strong>Upload Files</strong>." },
        { "text": "Select one or multiple Excel files (.xlsx / .xls) from your computer." },
        { "text": "Choose the <strong>worksheet</strong> that needs to be imported from the file." },
        { "text": "Select the <strong>action type</strong>: Import, Replace, or Add to Records." },
        { "text": "Review the column mapping to ensure the data fields align correctly." },
        { "text": "Click <strong>Import</strong> to process the files." },
        { "text": "A progress bar will show the import status. Wait for confirmation." }
      ],
      "note": "Supported formats: .xlsx, .xls. Maximum file size is 50MB per upload.",
      "bullets": [
        "Import – adds new records from the file",
        "Replace – overwrites existing records",
        "Add to Records – appends without removing existing data"
      ]
    },
    {
      "id": "import-multiple-files",
      "category": "Import Files",
      "categoryClass": "cat-import",
      "title": "Import Multiple Files at Once",
      "description": "How to batch import several Excel files in a single operation",
      "keywords": ["import", "multiple", "batch", "files", "bulk", "several", "upload multiple"],
      "steps": [
        { "text": "Navigate to <strong>Upload Files</strong> from the Dashboard." },
        { "text": "Hold <strong>Ctrl</strong> (Windows) or <strong>Cmd</strong> (Mac) while clicking to select multiple files." },
        { "text": "All selected files appear in the file queue." },
        { "text": "For each file, select the target worksheet and action type." },
        { "text": "Click <strong>Import All</strong> to process the batch." }
      ],
      "note": "Processing multiple files may take longer. Do not close the browser tab during import.",
      "bullets": null
    },
    {
      "id": "import-errors-excel",
      "category": "Import Files",
      "categoryClass": "cat-import",
      "title": "Export Import Errors to Excel",
      "description": "Download a report of any rows that failed during import",
      "keywords": ["export", "errors", "excel", "import", "failed", "download", "report", "error list"],
      "steps": [
        { "text": "After an import completes, review the <strong>Import Summary</strong> screen." },
        { "text": "If errors exist, an <strong>Error Report</strong> button will appear." },
        { "text": "Click <strong>Export Errors to Excel</strong>." },
        { "text": "The file downloads automatically with error details per row." },
        { "text": "Fix the issues in the downloaded file and re-import if needed." }
      ],
      "note": "Error reports include the row number, column name, and reason for failure.",
      "bullets": null
    },
    {
      "id": "admin-add-user",
      "category": "Administration",
      "categoryClass": "cat-admin",
      "title": "Add a New User",
      "description": "Create a new user account and assign roles",
      "keywords": ["add", "new user", "create user", "user", "account", "register", "admin", "role", "permission"],
      "steps": [
        { "text": "Go to <strong>Administration</strong> in the left navigation panel." },
        { "text": "Click <strong>Users</strong> to open the user management screen." },
        { "text": "Click the <strong>+ Add User</strong> button in the top-right corner." },
        { "text": "Fill in the required fields: Name, Email, Username, and Department." },
        { "text": "Assign the appropriate <strong>Role</strong> (Admin, Manager, Viewer, etc.)." },
        { "text": "Set a temporary password and check <strong>Force Password Change on First Login</strong>." },
        { "text": "Click <strong>Save</strong> to create the account." }
      ],
      "note": "The new user will receive a welcome email with login instructions.",
      "bullets": null
    },
    {
      "id": "admin-edit-user",
      "category": "Administration",
      "categoryClass": "cat-admin",
      "title": "Edit an Existing User",
      "description": "Modify user details, roles, or permissions",
      "keywords": ["edit", "user", "modify", "change", "update user", "permissions", "role", "admin"],
      "steps": [
        { "text": "Navigate to <strong>Administration &gt; Users</strong>." },
        { "text": "Search for the user by name or email in the search box." },
        { "text": "Click the user row to open the profile, or click the <strong>Edit</strong> (pencil) icon." },
        { "text": "Modify the relevant fields: name, department, role, or status." },
        { "text": "Click <strong>Save Changes</strong> to apply updates." }
      ],
      "note": null,
      "bullets": null
    },
    {
      "id": "admin-deactivate-user",
      "category": "Administration",
      "categoryClass": "cat-admin",
      "title": "Deactivate or Delete a User",
      "description": "Suspend or permanently remove a user account",
      "keywords": ["deactivate", "delete", "remove user", "disable", "suspend", "admin", "user"],
      "steps": [
        { "text": "Navigate to <strong>Administration &gt; Users</strong> and find the user." },
        { "text": "Click the user row to open their profile." },
        { "text": "To deactivate: Toggle the <strong>Active</strong> switch to Off. This prevents login without deleting data." },
        { "text": "To delete: Click the <strong>Delete</strong> button and confirm the action in the dialog." }
      ],
      "note": "Deleted users cannot be recovered. Consider deactivating instead of deleting to preserve history.",
      "bullets": null
    },
    {
      "id": "admin-roles-permissions",
      "category": "Administration",
      "categoryClass": "cat-admin",
      "title": "Manage Roles and Permissions",
      "description": "Configure what each role can see and do in the system",
      "keywords": ["roles", "permissions", "access", "manage", "admin", "rights", "security", "control"],
      "steps": [
        { "text": "Go to <strong>Administration &gt; Roles &amp; Permissions</strong>." },
        { "text": "Select an existing role from the list, or click <strong>+ New Role</strong>." },
        { "text": "Use the permission matrix to enable or disable features per role." },
        { "text": "Click <strong>Save Role</strong> to apply changes." },
        { "text": "Assign the updated role to users via the User Management screen." }
      ],
      "note": "Changes to roles apply immediately to all users assigned to that role.",
      "bullets": ["Admin – full system access", "Manager – view and manage data, limited admin", "Viewer – read-only access", "Auditor – view logs and reports only"]
    },
    {
      "id": "client-add",
      "category": "Client Management",
      "categoryClass": "cat-clients",
      "title": "Add a New Client",
      "description": "Create a new client profile in the system",
      "keywords": ["add", "new client", "create client", "client", "register client", "customer"],
      "steps": [
        { "text": "Navigate to <strong>Client Management</strong> from the main menu." },
        { "text": "Click <strong>+ New Client</strong> in the top-right." },
        { "text": "Fill in the client form: Name, ID/Reference Number, Contact Details, and Address." },
        { "text": "Assign the client to the relevant <strong>Group</strong> if applicable." },
        { "text": "Upload any required documents in the <strong>Attachments</strong> section." },
        { "text": "Click <strong>Save Client</strong> to complete registration." }
      ],
      "note": null,
      "bullets": null
    },
    {
      "id": "client-edit",
      "category": "Client Management",
      "categoryClass": "cat-clients",
      "title": "Edit a Client Record",
      "description": "Update client information and contact details",
      "keywords": ["edit", "client", "update", "modify", "change", "record", "profile", "how to edit a client"],
      "steps": [
        { "text": "Go to <strong>Client Management</strong> and use the search bar to find the client." },
        { "text": "Click the client name or the <strong>Edit</strong> icon on the right of the row." },
        { "text": "Update the relevant fields in the client form." },
        { "text": "Click <strong>Save Changes</strong> to update the record." }
      ],
      "note": "All edits are logged in the Audit Trail with the user who made the change and the timestamp.",
      "bullets": null
    },
    {
      "id": "client-search",
      "category": "Client Management",
      "categoryClass": "cat-clients",
      "title": "Search and Filter Clients",
      "description": "Find clients quickly using search and advanced filters",
      "keywords": ["search", "filter", "find client", "client list", "sort", "lookup"],
      "steps": [
        { "text": "Navigate to <strong>Client Management</strong>." },
        { "text": "Type the client name, ID, or email in the <strong>Search</strong> bar." },
        { "text": "Use the <strong>Filter</strong> button to narrow results by status, group, or date." },
        { "text": "Click on any column header to sort the list." },
        { "text": "Export the filtered list to Excel using the <strong>Export</strong> button." }
      ],
      "note": null,
      "bullets": null
    },
    {
      "id": "group-create",
      "category": "Group Management",
      "categoryClass": "cat-groups",
      "title": "Create a New Group",
      "description": "Set up a client group and define its properties",
      "keywords": ["create", "group", "new group", "add group", "manage groups"],
      "steps": [
        { "text": "Go to <strong>Group Management</strong> in the left navigation." },
        { "text": "Click <strong>+ New Group</strong>." },
        { "text": "Enter the group name and optional description." },
        { "text": "Set the group type and any applicable rules or thresholds." },
        { "text": "Click <strong>Save Group</strong>." }
      ],
      "note": null,
      "bullets": null
    },
    {
      "id": "group-add-client",
      "category": "Group Management",
      "categoryClass": "cat-groups",
      "title": "Add Clients to a Group",
      "description": "Assign existing clients to a group for bulk management",
      "keywords": ["add", "client", "group", "assign", "add to group", "link"],
      "steps": [
        { "text": "Open the group from <strong>Group Management</strong>." },
        { "text": "Click <strong>Add Members</strong> inside the group detail page." },
        { "text": "Search for and select clients from the list." },
        { "text": "Click <strong>Confirm</strong> to add them to the group." }
      ],
      "note": "Clients can belong to multiple groups simultaneously.",
      "bullets": null
    },
    {
      "id": "group-bulk-actions",
      "category": "Group Management",
      "categoryClass": "cat-groups",
      "title": "Perform Bulk Actions on a Group",
      "description": "Apply operations to all clients in a group at once",
      "keywords": ["bulk", "group", "action", "all", "multiple", "batch update"],
      "steps": [
        { "text": "Navigate to <strong>Group Management</strong> and open the target group." },
        { "text": "Click <strong>Bulk Actions</strong> in the toolbar." },
        { "text": "Select the operation to perform: update status, send notification, export, etc." },
        { "text": "Review the affected clients in the confirmation dialog." },
        { "text": "Click <strong>Apply</strong> to execute the action." }
      ],
      "note": "Bulk actions are irreversible for some operations. Always review before confirming.",
      "bullets": null
    },
    {
      "id": "error-view",
      "category": "Error Handling",
      "categoryClass": "cat-errors",
      "title": "View Import and Validation Errors",
      "description": "Understand what went wrong and how to resolve common errors",
      "keywords": ["error", "errors", "validation", "import error", "view error", "failed", "wrong", "issue"],
      "steps": [
        { "text": "After any import or data operation, check the <strong>Notifications</strong> panel." },
        { "text": "Click <strong>View Errors</strong> to open the error details screen." },
        { "text": "Each error displays the row, field, and reason for failure." },
        { "text": "Use the filter to show only critical or warning-level issues." }
      ],
      "note": null,
      "bullets": null
    },
    {
      "id": "error-export",
      "category": "Error Handling",
      "categoryClass": "cat-errors",
      "title": "Export Error Report to Excel",
      "description": "Download a detailed error log for offline review and correction",
      "keywords": ["export", "errors", "excel", "download", "report", "error report", "fix errors"],
      "steps": [
        { "text": "Open the error details screen from the <strong>Notifications</strong> panel." },
        { "text": "Click <strong>Export to Excel</strong> in the top toolbar." },
        { "text": "The file is downloaded with columns: Row Number, Field, Value, Error Description." },
        { "text": "Correct the issues in the file, then re-import the corrected records." }
      ],
      "note": "Error exports include all warnings and errors from the last 30 days.",
      "bullets": null
    },
    {
      "id": "error-resolve",
      "category": "Error Handling",
      "categoryClass": "cat-errors",
      "title": "Resolve and Clear Errors",
      "description": "Mark errors as resolved or dismiss non-critical warnings",
      "keywords": ["resolve", "clear", "dismiss", "fix", "error", "close error", "mark resolved"],
      "steps": [
        { "text": "Go to the <strong>Error Log</strong> screen under the Notifications panel." },
        { "text": "Review each error and determine the cause." },
        { "text": "Click <strong>Resolve</strong> next to an error once the issue is fixed." },
        { "text": "For warnings you want to dismiss, click <strong>Dismiss</strong>." },
        { "text": "Resolved errors move to the <strong>History</strong> tab for future reference." }
      ],
      "note": "Resolved errors are still visible in the history for audit purposes.",
      "bullets": null
    },
    {
      "id": "audit-view",
      "category": "Audit Logs",
      "categoryClass": "cat-audit",
      "title": "View Audit Logs",
      "description": "Track all user activity and system changes with full audit trail",
      "keywords": ["audit", "log", "history", "track", "activity", "trail", "who changed", "record changes"],
      "steps": [
        { "text": "Navigate to <strong>Audit Logs</strong> in the main menu." },
        { "text": "The log shows all actions sorted by newest first by default." },
        { "text": "Each entry shows: Date/Time, User, Action, Module, and Affected Record." },
        { "text": "Use the date range picker to filter logs by time period." },
        { "text": "Use the <strong>User</strong> filter to see activity from a specific person." }
      ],
      "note": "Audit logs are read-only and cannot be modified or deleted.",
      "bullets": null
    },
    {
      "id": "audit-export",
      "category": "Audit Logs",
      "categoryClass": "cat-audit",
      "title": "Export Audit Logs",
      "description": "Download audit trail records to Excel or PDF for compliance",
      "keywords": ["export", "audit", "log", "excel", "pdf", "download", "compliance", "report"],
      "steps": [
        { "text": "Open <strong>Audit Logs</strong> and apply any filters needed." },
        { "text": "Click the <strong>Export</strong> button in the top-right." },
        { "text": "Choose your format: <strong>Excel (.xlsx)</strong> or <strong>PDF</strong>." },
        { "text": "The file downloads with all currently filtered log entries." }
      ],
      "note": "Exported logs include all visible columns. Apply filters before exporting to reduce file size.",
      "bullets": null
    },
    {
      "id": "audit-filter",
      "category": "Audit Logs",
      "categoryClass": "cat-audit",
      "title": "Filter and Search Audit Logs",
      "description": "Find specific events in the audit trail using advanced filters",
      "keywords": ["filter", "search", "audit", "log", "find activity", "specific user", "date range"],
      "steps": [
        { "text": "Navigate to <strong>Audit Logs</strong>." },
        { "text": "Click <strong>Filters</strong> to expand the filter panel." },
        { "text": "Filter by: Date Range, User, Action Type (Create/Edit/Delete), or Module." },
        { "text": "Click <strong>Apply Filters</strong> to update the log view." },
        { "text": "Use the keyword search bar to find specific record IDs or names." }
      ],
      "note": null,
      "bullets": null
    }
  ]
};


