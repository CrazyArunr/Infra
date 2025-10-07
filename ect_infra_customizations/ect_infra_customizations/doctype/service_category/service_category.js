// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('Service Category', {
	after_save: function (frm) {
		var category = frm.doc.name
		console.log(category)
		var des = frm.doc.service_category_name
		console.log(des)
		var combine = category + ':' + des
		frm.set_value('final_output', combine)
		frm.save()

	}
});
