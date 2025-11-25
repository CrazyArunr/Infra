frappe.ui.form.on('Purchase Receipt', {
    refresh: function (frm) {
         frm.set_query('supplier', function() {
            return {
                filters: {
                    workflow_state: "Authorized"
                }
            };
        });
        frm.set_query("custom_project_code",()=>{
			return{
				filters:{
					company:frm.doc.company,
				}
			}
		})
        frm.set_query("cost_center",()=>{
			return{
				filters:{
					company:frm.doc.company,
					custom_job_code:frm.doc.custom_job_code,
				}
			}
		})
        frm.toggle_display("naming_series", false);
        frm.set_df_property('naming_series', 'hidden', 1)
        if (frm.doc.custom_is_general_supplier) {
            frm.set_query('supplier', function() {
                return {
                    filters: {
                        workflow_state: "Authorized",
                        custom_is_general_supplier: 1
                    }
                };
            });
            
        }
    
    },
    custom_project_code:function(frm){
        var fieldnames=["custom_project_name"]
		clear_field_names(frm,fieldnames)
		if(frm.doc.custom_project_code && frm.doc.custom_is_direct_purchase == 1){
			frappe.call({
				method: 'ect_infra_customizations.ect_infra_customizations.doctype.request_creation.request_creation.get_project_name',
				args: {
					"project_code": frm.doc.custom_project_code,
				},
				async:false,
				callback: function (r) {
					if (r.message) {
						if(r.message.function=='Success'){
							frm.set_value("custom_project_name",r.message.value)
						}
						if(r.message.function=='Failed'){
							frm.set_value("custom_project_code","")
							frm.refresh_field("custom_project_code")
							frm.set_value("custom_project_name","")
							frm.refresh_field("custom_project_name")
							frappe.throw({ message: `${r.message.value}`, indicator: "red" }, 5)
						}
					}
				}
			});
		}
		frm.refresh_field("custom_project_name")
    },
    custom_is_general_supplier: function (frm) {
        if (frm.doc.custom_is_general_supplier) {
            frm.set_query('supplier', function() {
                return {
                    filters: {
                        workflow_state: "Authorized",
                        custom_is_general_supplier: 1
                    }
                };
            });
            frm.set_value("supplier", "");
            frm.refresh_field('supplier');
        }
        else {
            frm.set_query('supplier', function() {
                return {
                    filters: {
                        workflow_state: "Authorized"
                    }
                };
            });
           
            frm.set_value("supplier", "");
            frm.refresh_field("supplier");

        }
    },
    before_save:function(frm){
        update_reference_items(frm)
    },
    custom_location:function(frm){
        if(frm.doc.custom_location){
            if(frm.doc.items.length>0){
                update_child_table(frm)
            }
        }
    },
    
})

frappe.ui.form.on('Purchase Receipt Item',{
    items_add(frm,cdt,cdn){
        var d=locals [cdt][cdn]
        if(frm.doc.custom_project_code){
            d.custom_project_code=frm.doc.custom_project_code
        }
        frm.refresh_field("items")
    },
    qty:function(frm,cdt,cdn){
        var d=locals[cdt][cdn]
        d.custom_modified_qty=d.qty
        if(d.qty && d.rate){
            var amount=d.qty * d.rate
            d.custom_modified_amount=amount
            update_reference_items(frm)
        }
        frm.refresh_field("items")
    },
    rate: function (frm, cdt, cdn) {
        var d=locals[cdt][cdn]
        d.custom_modified_rate=d.rate
        if(d.item_code && d.qty && d.rate){
            var amount=d.qty * d.rate
            d.custom_modified_amount=amount
            update_reference_items(frm)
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
                    "qty_remove":"Yes",
                    "qty_add":"",
                    "amount_remove":"Yes",
                    "amount_add":"",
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

function update_child_table(frm){
    for(let item of frm.doc.items){
        if(!item.asset_location){
            item.asset_location=frm.doc.custom_location
        }
    }
    frm.refresh_field("items")   
}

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

function clear_field_names(frm,fieldnames){
	for(let field of fieldnames){
		frm.set_value(`${field}`,"")
		frm.refresh_field(`${field}`)
	}
}