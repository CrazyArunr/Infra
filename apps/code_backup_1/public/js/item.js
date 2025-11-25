frappe.ui.form.on('Item', {
    before_save: function (frm) {

        if (frm.doc.custom_is_boq_item == 0) {
            if (frm.doc.is_stock_item == 1) {
                var material_code = frm.doc.custom_material_code;
                frm.set_value("item_code", material_code);
            }

            else {
                var service_code = frm.doc.custom_service_code;
                frm.set_value("item_code", service_code);
            }
        }
    }
});
