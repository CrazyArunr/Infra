// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('Material Group', {
		after_save: function (frm) {
		var category = frm.doc.name
		console.log(category)
		var des = frm.doc.category_description
		console.log(des)
		var combine = category + '-' + des
		frm.set_value('material_category_code', combine)
		frm.save()

	}
});
