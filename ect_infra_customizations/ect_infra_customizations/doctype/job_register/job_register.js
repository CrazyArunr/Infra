// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('Job Register', {
    after_save: function(frm) {
		if (frm.doc.status == "Resend") {
			console.log("status")
			frappe.call({
				method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_register.job_register.set_status',
				args: {
					"docname": frm.doc.name,
					

				},
				callback: function (res) {
					if (res.message) {
						console.log("succeed");
					}
				}
			});
		}
	// 		if (frm.doc.status == "Resend") {
	// 		console.log("status")
	// 		frappe.call({
	// 			method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_register.job_register.set_job_mis_status',
	// 			args: {
	// 				"docname": frm.doc.name,
					

	// 			},
	// 			callback: function (res) {
	// 				if (res.message) {
	// 					console.log("succeed");
	// 				}
	// 			}
	// 		});
	// 		}
	// 		if (frm.doc.status == "Resend") {
	// 		console.log("status")
	// 		frappe.call({
	// 			method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_register.job_register.set_job_warehouse_status',
	// 			args: {
	// 				"docname": frm.doc.name,
					

	// 			},
	// 			callback: function (res) {
	// 				if (res.message) {
	// 					console.log("succeed");
	// 				}
	// 			}
	// 		});
	// 	}
    
    
	}
	
});

