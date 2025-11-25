// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('S4 Schedule Of Staff', {
    refresh: function(frm) {
        frm.add_custom_button(__('View Employee'), function () {
           
            frappe.new_doc("Employee");
        });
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

