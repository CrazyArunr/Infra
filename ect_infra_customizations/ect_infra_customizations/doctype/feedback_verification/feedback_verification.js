// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('Feedback Verification', {
    employee: function(frm) {
        if (frm.doc.employee) {
            frm.call({
                method: "ect_infra_customizations.ect_infra_customizations.doctype.feedback_verification.feedback_verification.background_verification",
                args: {
                    employee: frm.doc.employee
                },
                callback: function(res) {
                    if (res.message) {
                        console.log(res.message);
                        frm.set_value("employee_background_verification", res.message);
                    }
                }
			});
			frm.call({
				method: "ect_infra_customizations.ect_infra_customizations.doctype.feedback_verification.feedback_verification.document_verification",
				args: {
					employee: frm.doc.employee
				},
				callback: function(res) {
					if (res.message) {
						console.log(res.message);
						frm.set_value("employee_document_verification", res.message);
					}
				}
			});
			frm.call({
				method: "ect_infra_customizations.ect_infra_customizations.doctype.feedback_verification.feedback_verification.education_verification",
				args: {
					employee: frm.doc.employee
				},
				callback: function(res) {
					if (res.message) {
						console.log(res.message);
						frm.set_value("employee_education_verification", res.message);
					}
				}
			});
        }
    }
});

