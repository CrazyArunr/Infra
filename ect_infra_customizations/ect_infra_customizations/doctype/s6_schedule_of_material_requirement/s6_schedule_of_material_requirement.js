// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('S6 Schedule Of Material Requirement', {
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
frappe.ui.form.on('S6 Schedule Of Material Requirement Detail', {
	s6_schedule_of_material_requirement_detail_add: function (frm, cdt, cdn) {
			var child = locals[cdt][cdn];
			frm.set_query('item', 's6_schedule_of_material_requirement_detail', () => {
				return {
					filters: {
					
						item_group: 'Material Group',
					}
				};
			});
	
	}
})