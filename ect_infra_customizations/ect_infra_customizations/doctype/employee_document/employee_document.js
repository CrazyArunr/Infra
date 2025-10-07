// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('Employee Document', {
	refresh: function (frm) {
		
		if (frm.doc.__islocal == 1) {
			var list = ["Signed Copy Of The Application Letter", "Two Passport Size Photographs", "Provident Fund Account Number (UAN)",
				"Photocopy Of Self-Attested PAN Card", "Photocopy Of Self-Attested Aadhar Card",
				"Proof Of Date Of Birth / SSLC Certificate", "Diploma / ITI Certificate",
				"Under Graduation With Mark Sheet", "Post-Graduation Degree Certificate With Mark Sheet",
				"Relieving Letter From Your Previous Employer", "Experience Certificates",
				"Last Received compensation offer letter", "Form 16 from previous employer",
				"Last 3 Month Salary Credited WEith Bankstatement/Salary Certificate",
				"Bank Passbook copy", "Employee Profile Form"
			];
			for (var i = 0; i < list.length; i++) {
				frm.add_child('detail', {
					list_of_documents: list[i]
				});
			}
			frm.refresh_field('detail');
		}
	}
});
