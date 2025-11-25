// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt
/* eslint-disable */

frappe.query_reports["Material History Report"] = {
	"filters": [
        {
            "fieldname": "item_code",
            "fieldtype": "Link",
            "options":"Item",
            "label": "Material Code"
        },
	]
};
