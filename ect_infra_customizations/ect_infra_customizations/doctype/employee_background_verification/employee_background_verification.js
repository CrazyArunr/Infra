// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('Employee Background Verification', {
	refresh: function (frm) {
		
		if (frm.doc.__islocal == 1) {
			var list = ["Name", "Company", "Employee ID", "Joining Date", "Relieving Date", "Designation",
				"Department", "Salary", "Completion of Exit Formalities", "Are The Attached Documents Genuine ",
				"Reason For Leaving","Additional Comments","Name & Designation Of The Verifying Authority"
			];
			for (var i = 0; i < list.length; i++) {
				frm.add_child('employee_background_verification_detail', {
					details: list[i]
				});
			}
			frm.refresh_field('employee_background_verification_detail');
		}
	}
});
