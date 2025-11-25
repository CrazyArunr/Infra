// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('S3 Schedule Of Plant  Machinery Requirement', {
	refresh: function(frm) {
    frm.set_query("job_no", function() {
        return {
            filters: {
                "status": "Authorized",
                "status_mis": "Authorized",
                "status_warehouse": "Authorized",
            }
        };
    }); 
}
});
