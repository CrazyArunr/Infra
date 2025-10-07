// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt
frappe.ui.form.on('Work Name Main', {
    before_save: function(frm) {
        frm.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.work_name_main.work_name_main.generate_next_code_alphabetic',
            callback: function(res) {
                if (res.message) {
                    console.log(res.message);
                    frm.set_value('code_alphabetic', res.message);
                }
            }
        });
    }
});
