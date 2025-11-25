frappe.ui.form.on('Material Request', {
    refresh: function (frm) {
        frm.set_df_property('naming_series', 'hidden', true);
        frm.set_df_property('naming_series', 'reqd', false);
        // frm.page.wrapper.find('.indicator-pill').addClass('hide');
        $('[class="ellipsis title-text"]').addClass('hide');

        // frm.toggle_display("naming_series", false);
        $('[data-label="Create"]').on("click",function(){
            if(frm.doc.custom_order_type == "Service Request"){
                setTimeout(() => {
                    $('[data-label="Request%20for%20Quotation"]').css('display','none')
                    $('[data-label="Supplier%20Quotation"]').css('display','none')
                },100);
            }
        })
        frm.set_query("custom_project_code",()=>{
			return{
				filters:{
					company:frm.doc.company,
				}
			}
		})
        if(frm.doc.__islocal){
            set_fields(frm)
        } 
        /*  
        if (frm.doc.workflow_state == "Budget Resent" && !frm.doc.custom_is_budget_resent) {
            frm.call({
                method: 'ect_infra_customizations.ect_infra_customizations.api.resend_budget_in_material_request',
                args: {
                    "docname": frm.doc.name,
                },
                callback: function (r) {
                   
                }
            });
        }
        if (frm.doc.workflow_state == "Waiting For Approval") {
            frm.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.create_porequest_register',
            args: {
                 "docname": frm.doc.name,
                  "creator": frm.doc.owner,
                },
            callback: function (response) {
                console.log("response", response);
                if (response.message) {
                    console.log("success");
                }
            }
        });
        }
        if (frm.doc.workflow_state == "Rejected") {
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.api.set_rejected_porequest',
                args: {
                    "docname": frm.doc.name,
                },
                async: false,
                callback: function (res) {
                    if (res.message) {
                        
                    }
                }
            });
        }
        if (frm.doc.workflow_state == "Resent") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.api.set_resent_porequest',
                args: {
                    "docname": frm.doc.name,
                },
                async: false,
                callback: function (res) {
                    if (res.message) {
                    
                    }
                }
            });
        }
        if (frm.doc.workflow_state == "Authorized") {
           
            console.log(frm.doc.workflow_state);
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.api.set_approved_porequest',
                args: {
                    "docname": frm.doc.name,
                },
                async: false,
                callback: function (res) {
                    if (res.message) {
                    
                    }
                }
            });
            // if (frappe.user.has_role('Approval Manager III')) {
            //     $('.btn.ellipsis.btn-primary').hide();
            // }
           
        }
        */
    },
    // before_save: function (frm) {
    //     update_reference_items(frm)
    // },
    custom_order_type:function(frm){
        set_fields(frm)
    },
    custom_project_code:function(frm){
        set_fields(frm)
    }
});

function set_fields(frm){
    if(frm.doc.custom_order_type=='Asset Request'){
        frm.set_value("material_request_type","Purchase")
        var series=`.${frm.doc.custom_company_name}.-.${frm.doc.custom_bussiness_unit}.-.YYYY.-ARC.-.${frm.doc.custom_job_code}.-.###`
        frm.set_query("item_code","items",()=>{
            return{
                filters:{
                    is_fixed_asset:1
                }
            }
        })
    }
    if(frm.doc.custom_order_type=="Purchase Request"){
        frm.set_value("material_request_type","Purchase")
        var series=`.${frm.doc.custom_company_name}.-.${frm.doc.custom_bussiness_unit}.-.YYYY.-PRC.-.${frm.doc.custom_job_code}.-.###`
        frm.set_query("item_code","items",()=>{
            return{
                filters:{
                    is_stock_item:1
                }
            }
        })
    }
    if(frm.doc.custom_order_type=="Service Request"){
        frm.set_value("material_request_type","Purchase")
        var series=`.${frm.doc.custom_company_name}.-.${frm.doc.custom_bussiness_unit}.-.YYYY.-SRC.-.${frm.doc.custom_job_code}.-.###`
        frm.set_query("item_code","items",()=>{
            return{
                filters:{
                    is_stock_item:0,
                    is_fixed_asset:0
                }
            }
        })
    }
    if(frm.doc.custom_project_code && frm.doc.items){
        for(let item of frm.doc.items){
            item.custom_project_code=frm.doc.custom_project_code
        }
        frm.refresh_field("items")
    }
    frm.set_value("naming_series",series)
    frm.refresh_field("naming_series")
    frm.refresh_field("material_request_type")
}
frappe.ui.form.on('Material Request Item', {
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
    rate:function(frm,cdt,cdn){
        var d=locals[cdt][cdn]
        d.custom_modified_rate=d.rate
        if(d.item_code && d.qty && d.rate){
            var amount=d.qty * d.rate
            d.custom_modified_amount=amount
            update_reference_items(frm)
        }
        frm.refresh_field("items")
    },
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

