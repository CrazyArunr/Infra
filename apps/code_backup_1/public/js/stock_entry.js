frappe.ui.form.on('Stock Entry', {
    refresh: function(frm){
        if (frm.doc.stock_entry_type == "Material Transfer") {
            if(frm.doc.docstatus == 1) {
            frm.add_custom_button('Delivery Note', () => {
                frappe.model.open_mapped_doc({
                    method: 'ect_infra_customizations.ect_infra_customizations.api.delivery_note_data',
                    frm: cur_frm
                })
            })
            console.log("res.message");
        }
        }
    },
    stock_entry_type: function (frm) {
        frm.set_query('custom_wo_order', function () {
			return {
				filters: {
					custom_order_type: "Service Request"
				}
			};
		});
    }
});
