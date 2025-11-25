frappe.ui.form.on('Request for Quotation', {
    refresh: function (frm) {
        if (frm.doc.__islocal) {
            frm.clear_table("suppliers")
            frm.refresh_fields("suppliers")
        }
        frm.set_df_property('naming_series', 'hidden', 1)
        frm.set_query("custom_project_code",()=>{
			return{
				filters:{
					company:frm.doc.company,
				}
			}
		})
        // if (frm.doc.workflow_state == "Authorized") {
        //     if (frappe.user.has_role('Approval Manager III')) {
        //         $('.btn.ellipsis.btn-primary').hide();
        //     }
        // }
    },
    before_save:function(frm){
        update_reference_items(frm)
    }

})
frappe.ui.form.on("Request for Quotation Supplier", {
    suppliers_add: function (frm, cdt, cdn) {
        frm.set_query("supplier", "suppliers", function () {
            return {
                filters: {
                    workflow_state: "Authorized"
                }
            };
        });
    }
});

frappe.ui.form.on("Request for Quotation Item",{
    qty:function(frm,cdt,cdn){
        var d=locals[cdt][cdn]
        d.custom_modified_qty=d.qty
        update_reference_items(frm)
        frm.refresh_field("items")
    },
    // rate:function(frm,cdt,cdn){
    //     var d=locals[cdt][cdn]
    //     d.custom_modified_rate=d.rate
    //     if(d.item_code && d.qty && d.rate){
    //         var amount=d.qty * d.rate
    //         d.custom_modified_amount=amount
    //         update_reference_items(frm)
    //     }
    //     frm.refresh_field("items")
    // },
    items_add(frm,cdt,cdn){
        var d=locals [cdt][cdn]
        if(frm.doc.custom_project_code){
            d.custom_project_code=frm.doc.custom_project_code
        }
        frm.refresh_field("items")
    },
    before_items_remove(frm,cdt,cdn){
        var d=locals[cdt][cdn]
        update_reference_items(frm)
		var deleted_row = frappe.get_doc(cdt, cdn);
        if(deleted_row.custom_original_qty && deleted_row.custom_original_amount){
            var item_obj={
                "project_code":deleted_row.custom_project_code,
                "project_type":deleted_row.custom_project_type,
                "cost_type":deleted_row.custom_cost_type,
                "amount":deleted_row.custom_original_amount,
                "quantity":deleted_row.custom_original_qty
            }
            if(deleted_row.custom_cost_family_code){
                item_obj["cost_family_code"]=deleted_row.custom_cost_family_code
            }
            if(deleted_row.custom_cost_group_code){
                item_obj["cost_group_code"]=deleted_row.custom_cost_group_code
            }
            if(deleted_row.custom_working_type){
                item_obj["working_type"]=deleted_row.custom_working_type
            }
            if(deleted_row.custom_boq_no){
                item_obj["boq_no"]=deleted_row.custom_boq_no
            }
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.api.parse_str_to_obj',
                args: {
                    "item": item_obj,
                    "qty_add":"",
                    "qty_remove":"Yes",
                    "amount_add":"",
                    "amount_remove":"Yes",
                },
                async:false,
                callback: function (r) {
                    frm.refresh_field("items")
                    frm.save()
                }
            })
        }
	},
})

function update_reference_items(frm){
    if(frm.doc.items.length>0){
        var ref_list=[]
        var ref_obj
        for(let item of frm.doc.items){
            if(!ref_list){
                ref_obj={}
                ref_obj['item_code']=item.item_code
                ref_obj['item_name']=item.item_name
                ref_obj['qty']=item.qty
                ref_obj['rate']=item.rate
                ref_obj['amount']=item.amount
                ref_list.push(ref_obj)
            }
            else{
                var ref_count=0
                for(let ref of ref_list){
                    if(ref['item_code']==item['item_code']){
                        var total_qty=ref['qty']+item['qty']
                        ref['qty']=total_qty
                        ref['amount']=total_qty *ref['rate']
                        ref_count=ref_count+1   
                    }
                }
                if(ref_count==0){
                    ref_obj={}
                    ref_obj['item_code']=item.item_code
                    ref_obj['item_name']=item.item_name
                    ref_obj['qty']=item.qty
                    ref_obj['rate']=item.rate
                    ref_obj['amount']=item.amount
                    ref_list.push(ref_obj)
                }
            }

        }
        if(ref_list){
            frm.set_value("custom_reference_items",[])
            frm.refresh_field('custom_reference_items')
            for(let item of ref_list){
                var row=frm.add_child('custom_reference_items',{})
                row.item_code=item['item_code']
                row.item_name=item['item_name']
                row.qty=item['qty']
                row.rate=item['rate']
                row.amount=item['amount']
            }
        }
        frm.refresh_field('custom_reference_items')
    }
}