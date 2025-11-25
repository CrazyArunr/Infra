// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('Surplus Quantity', {
	refresh: function(frm) {
		// frm.set_query("item","surplus_quantity_detail",()=>{
        //     return{
        //         filters:{
        //             is_stock_item: 1,
        //             is_fixed_asset:1
        //         }
        //     }
        // })
	}
});
frappe.ui.form.on('Surplus Quantity Detail', {






    surplus_quantity_detail_add: function (frm) {
        frm.call({
            method: "ect_infra_customizations.ect_infra_customizations.doctype.surplus_quantity.surplus_quantity.get_items",
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    frm.set_query("item", "surplus_quantity_detail", () => {
                        return {
                            filters: {
                                name: ["in", res.message]
                            }
                        }
                    });
                }
            }
        });
    },  




    rate: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        console.log(child);

        var qty = child.qty;
        console.log(qty);

        var rate = child.rate;
        console.log(rate);

        var amount = qty * rate;
        console.log(amount);

        frappe.model.set_value(cdt, cdn, "amount", amount);
	},
	qty: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        console.log(child);

        var qty = child.qty;
        console.log(qty);

        var rate = child.rate;
        console.log(rate);

        var amount = qty * rate;
        console.log(amount);

        frappe.model.set_value(cdt, cdn, "amount", amount);
	},
	
    item: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        console.log(child);
        var item = child.item;
        console.log(item);
        var site = frm.doc.site;
        console.log(site);

        frm.call({
            method: "ect_infra_customizations.ect_infra_customizations.doctype.surplus_quantity.surplus_quantity.purchase_amount",
            args: {
                item: item,
                warehouse: site
            },
            callback: function (res) {
                if (res.message) {
					console.log(res.message);
					frappe.model.set_value(cdt, cdn, "purchased_amount", res.message)
                }
            }
        });
    }


});
