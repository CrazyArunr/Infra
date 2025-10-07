frappe.ready(function () {
    frappe.web_form.after_save = () => {
        var totalYears = 0;
        for (var i = 0; i < frappe.web_form.get_value('custom_work_experience_detail').length; i++) {
			var row = frappe.web_form.get_value('custom_work_experience_detail')[i];
			console.log(row)
            totalYears += row.experience_years;
        }
        console.log("Years:",totalYears);
		frappe.web_form.set_value('custom_total', totalYears);
		frappe.msgprint('Successfully');
        return true;
    };
});


