var mockAccessData = {
    "success": true,
    "content": {
        "Result": true,
        "Message": "List Loaded Success",
        "role_id": [{ "id": "0" }],
        "Data": {
            "lists": [
                {
                    "main_id": "3",
                    "main_code": "2J58us",
                    "name": "Software Development Life Cycle (SDLC)",
                    "sub_menu": [
                        { "sub_id": "3", "sub_code": "cY0fBU", "name": "Requirement IT", "controller": "requirements", "auth_key": "" },
                        { "sub_id": "4", "sub_code": "E3jdez", "name": "Analysis", "controller": "planning", "auth_key": "" },
                        { "sub_id": "5", "sub_code": "3mfEKe", "name": "Design (Views)", "controller": "requests/feviews", "auth_key": "" },
                        { "sub_id": "6", "sub_code": "EYGxYz", "name": "Controls(FE)", "controller": "requests/fecontrols", "auth_key": "" },
                        { "sub_id": "7", "sub_code": "lJDkyN", "name": "Requests(FE)", "controller": "requests/ferequests", "auth_key": "" },
                        { "sub_id": "8", "sub_code": "64UbBL", "name": "Apis or Links (BE)", "controller": "api_links", "auth_key": "" },
                        { "sub_id": "9", "sub_code": "67hjGR", "name": "Services", "controller": "services", "auth_key": "" },
                        { "sub_id": "10", "sub_code": "QJp3P4", "name": "DLC Status", "controller": "documentation", "auth_key": "" },
                        { "sub_id": "48", "sub_code": "Yqq5kJ", "name": "Update log", "controller": "upload_log", "auth_key": "" },
                        { "sub_id": "101", "sub_code": "6DAfD0", "name": "Project Dashboard*", "controller": "admin/project_details", "auth_key": "" },
                        { "sub_id": "105", "sub_code": "gfQxSc", "name": "File Manager", "controller": "file_manager", "auth_key": "" },
                        { "sub_id": "106", "sub_code": "6YNCHE", "name": "Config", "controller": "file_manager/config", "auth_key": "" },
                        { "sub_id": "109", "sub_code": "cLNyEA", "name": "Registrations", "controller": "registrations", "auth_key": "" },
                        { "sub_id": "128", "sub_code": "pCMttr", "name": "Ftp Files", "controller": "requests/ftp_files", "auth_key": "" }
                    ]
                },
                {
                    "main_id": "4",
                    "main_code": "gCmOSo",
                    "name": "Task Management",
                    "sub_menu": [
                        { "sub_id": "11", "sub_code": "wTSzOE", "name": "Summary Ticket", "controller": "tasks/summary", "auth_key": "" },
                        { "sub_id": "13", "sub_code": "oMA9Dy", "name": "Tickets", "controller": "tasks", "auth_key": "" }
                    ]
                },
                {
                    "main_id": "10",
                    "main_code": "6VrbLj",
                    "name": "Accounts & Finance",
                    "sub_menu": [
                        { "sub_id": "26", "sub_code": "2MN07B", "name": "Vouchers", "controller": "accounts", "auth_key": "" },
                        { "sub_id": "56", "sub_code": "6ubUfW", "name": "Books of Accounts", "controller": "accounts/bankbook", "auth_key": "" },
                        { "sub_id": "57", "sub_code": "gdTnhT", "name": "Reconciliations *", "controller": "accounts/reconcil", "auth_key": "" },
                        { "sub_id": "58", "sub_code": "wwN1aE", "name": "Reports of Accounts *", "controller": "accounts/soa", "auth_key": "" },
                        { "sub_id": "59", "sub_code": "2OeIAm", "name": "Statutory Reports *", "controller": "accounts/sat_reports", "auth_key": "" },
                        { "sub_id": "100", "sub_code": "MpKlka", "name": "Statement of Accounts", "controller": "accounts/soa", "auth_key": "" }
                    ]
                },
                {
                    "main_id": "11",
                    "main_code": "cG4YP7",
                    "name": "Address Book",
                    "sub_menu": [
                        { "sub_id": "27", "sub_code": "gLujmw", "name": "Ledgers", "controller": "k_ledgers", "auth_key": "" },
                        { "sub_id": "54", "sub_code": "6qXztH", "name": "Address", "controller": "k_ledgers/address", "auth_key": "" },
                        { "sub_id": "55", "sub_code": "AdGrg4", "name": "Contacts", "controller": "k_ledgers/contacts", "auth_key": "" },
                        { "sub_id": "62", "sub_code": "gD54QH", "name": "Approved Vendors", "controller": "k_ledgers/app_ven", "auth_key": "" },
                        { "sub_id": "63", "sub_code": "Ib5q83", "name": "Sub Contractors *", "controller": "k_ledgers/contractors", "auth_key": "" },
                        { "sub_id": "126", "sub_code": "ASdfbQ", "name": "Summary of Vendors", "controller": "k_ledgers/summary", "auth_key": "" }
                    ]
                },
                {
                    "main_id": "12",
                    "main_code": "cVLisd",
                    "name": "HR & Admin",
                    "sub_menu": [
                        { "sub_id": "28", "sub_code": "A1W2RY", "name": "Employee Details", "controller": "payroll/employee_details", "auth_key": "" },
                        { "sub_id": "29", "sub_code": "IiPOpv", "name": "HR Management", "controller": "payroll/hr_management", "auth_key": "" },
                        { "sub_id": "30", "sub_code": "cVOouS", "name": "Dailylogs", "controller": "payroll/log_details", "auth_key": "" },
                        { "sub_id": "31", "sub_code": "AhJosN", "name": "Payroll Statutory", "controller": "payroll/payroll_statutory", "auth_key": "" },
                        { "sub_id": "120", "sub_code": "suFuwL", "name": "Leave Details", "controller": "payroll/hr_leaves", "auth_key": "" },
                        { "sub_id": "125", "sub_code": "MwssHa", "name": "Summary of HR & Admin", "controller": "payroll/summary", "auth_key": "" },
                        { "sub_id": "170", "sub_code": "IeYRGC", "name": "Salary Statement", "controller": "payroll/salary_statement", "auth_key": "" }
                    ]
                },
                {
                    "main_id": "13",
                    "main_code": "YABPC0",
                    "name": "Inventory",
                    "sub_menu": [
                        { "sub_id": "33", "sub_code": "sV1Vnj", "name": "Master Worktypes", "controller": "inventory/worktypes", "auth_key": "" },
                        { "sub_id": "49", "sub_code": "o853ki", "name": "Units", "controller": "inventory/units", "auth_key": "" },
                        { "sub_id": "50", "sub_code": "kja3un", "name": "Groups", "controller": "inventory/groups", "auth_key": "" },
                        { "sub_id": "52", "sub_code": "6daqJQ", "name": "Sizes", "controller": "inventory/sizes", "auth_key": "" },
                        { "sub_id": "60", "sub_code": "onHN1n", "name": "Reports", "controller": "inventory/mm", "auth_key": "" },
                        { "sub_id": "61", "sub_code": "YekN4i", "name": "Master Products", "controller": "inventory", "auth_key": "" },
                        { "sub_id": "90", "sub_code": "vInRoz", "name": "Daily Log Material Movement *", "controller": "inventory/dailylmm", "auth_key": "" }
                    ]
                },
                {
                    "main_id": "15",
                    "main_code": "QlMkC7",
                    "name": "Business Development",
                    "sub_menu": [
                        { "sub_id": "35", "sub_code": "gG25hy", "name": "Summary of BD", "controller": "bd", "auth_key": "" },
                        { "sub_id": "87", "sub_code": "E4DaGq", "name": "Leads Details", "controller": "bd/leads", "auth_key": "" },
                        { "sub_id": "88", "sub_code": "E6oeCQ", "name": "Negotiation *", "controller": "bd/nego", "auth_key": "" },
                        { "sub_id": "96", "sub_code": "Ayk0Fa", "name": "Requirement BD", "controller": "bd/requirements", "auth_key": "" },
                        { "sub_id": "110", "sub_code": "QPKTqY", "name": "Sales Analysis", "controller": "bd/sales_analysis", "auth_key": "" },
                        { "sub_id": "180", "sub_code": "oa8aIt", "name": "Customer Engagement", "controller": "bd/customerengagement", "auth_key": "" },
                        { "sub_id": "181", "sub_code": "2CTqRP", "name": "Scouting", "controller": "bd/scouting", "auth_key": "" }
                    ]
                },
                {
                    "main_id": "17",
                    "main_code": "QNB4PR",
                    "name": "Project Management",
                    "sub_menu": [
                        { "sub_id": "47", "sub_code": "gx2TwK", "name": "Work Types (SAC)", "controller": "inventory/worktypes", "auth_key": "" },
                        { "sub_id": "71", "sub_code": "wm6X9k", "name": "Summary *", "controller": "bd/summary", "auth_key": "" },
                        { "sub_id": "72", "sub_code": "kxY0x0", "name": "Timeline", "controller": "bd/act_projects", "auth_key": "" },
                        { "sub_id": "73", "sub_code": "ciEOsp", "name": "Completed Projects", "controller": "bd/in_act_projects", "auth_key": "" },
                        { "sub_id": "89", "sub_code": "QlQFIB", "name": "Design Uploads", "controller": "bd/designs_upload", "auth_key": "" },
                        { "sub_id": "92", "sub_code": "Qqqn5J", "name": "Project Activities", "controller": "project_activity", "auth_key": "" },
                        { "sub_id": "94", "sub_code": "kkvpVW", "name": "Purta Client Dashboard*", "controller": "admin/project_details", "auth_key": "" },
                        { "sub_id": "99", "sub_code": "66c6b6", "name": "Costing", "controller": "project_activity/costing", "auth_key": "" },
                        { "sub_id": "102", "sub_code": "cgmu8L", "name": "Archives", "controller": "project_activity/archives", "auth_key": "" },
                        { "sub_id": "103", "sub_code": "2JoFv5", "name": "Archive types", "controller": "project_activity/archive_types", "auth_key": "" }
                    ]
                }
            ],
            "designations": [
                { "id": "10", "des_code": "EScIqV", "name": "Account" },
                { "id": "59", "des_code": "UuIUvH", "name": "ADMIN ASST" },
                { "id": "13", "des_code": "gNGp4o", "name": "Admin Executive" },
                { "id": "65", "des_code": "ckEX0K", "name": "ASST MGR OPS" },
                { "id": "25", "des_code": "gDR1hL", "name": "Back End Developer" },
                { "id": "23", "des_code": "kjFCzI", "name": "CEO" },
                { "id": "5", "des_code": "sCLSZT", "name": "Commercial Manager" },
                { "id": "41", "des_code": "k7W0RO", "name": "Consultant - Auditor" },
                { "id": "19", "des_code": "o9i180", "name": "Consultant - BD" },
                { "id": "15", "des_code": "A80yRK", "name": "Consultant - HR" },
                { "id": "1", "des_code": "wR3u7I", "name": "Driver" },
                { "id": "29", "des_code": "sqbBle", "name": "Founder & CEO" },
                { "id": "3", "des_code": "2FAqfc", "name": "Front End Developer" },
                { "id": "46", "des_code": "MjvyKQ", "name": "Full Stack Developer" },
                { "id": "68", "des_code": "oc093r", "name": "HR MANAGER" },
                { "id": "30", "des_code": "MT7u6S", "name": "HR Recruiter" },
                { "id": "28", "des_code": "cQwy7B", "name": "Internship" },
                { "id": "4", "des_code": "Y3rYpa", "name": "Jr. Back End Developer" },
                { "id": "57", "des_code": "MefQMM", "name": "OFFICE ASSISTANT" },
                { "id": "69", "des_code": "gNBg3A", "name": "OFFICE MANAGER" },
                { "id": "11", "des_code": "6ikOIs", "name": "Procurement" },
                { "id": "22", "des_code": "YaCcKm", "name": "Project Coordinator" },
                { "id": "6", "des_code": "EFEF36", "name": "Site Engineer" }
            ]
        }
    }
};
