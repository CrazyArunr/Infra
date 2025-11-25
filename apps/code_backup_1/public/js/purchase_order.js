frappe.ui.form.on('Purchase Order', {

    project: function (frm) {
        if (frm.doc.project) {
            
            frm.call({
                method: "ect_infra_customizations.ect_infra_customizations.api.get_project_code",
                args: {
                    project: frm.doc.project
                },
                callback: function (res) {
                    if (res.message) {
                        console.log(res.message);
                        frm.set_value("custom_project_code", res.message);
                        frm.refresh_field("custom_project_code");
                    }
                }
            });
        }
    },

    custom_job_code: function (frm) {
        // if (frm.doc.project) {
            var code = frm.doc.custom_job_code;
            console.log(code);

            var des = frm.doc.custom_project_code_name;
            console.log(des);

            var combine = code + "-" + des;
            console.log(combine);
            frm.set_value("custom_job_no", combine);
            if(frm.doc.custom_job_code){
                frm.call({
                    method: "ect_infra_customizations.ect_infra_customizations.api.get_project_type",
                    args: {
                        code: frm.doc.custom_job_code
                    },
                    callback: function (res) {
                        if (res.message) {
                            console.log(res.message);
                            frm.set_value("custom_type", res.message)
                        }
                    }
                });
            }
            frm.refresh_fields()
        // }
        // else {
        //     frappe.throw("Please Select a Project Code") 
        // }
           
    },
    custom_supplier_shipping_address:function(frm){
        frm.set_value("custom_supplier_shipping_address_details","")
        frm.set_value("custom_supplier_shipping_gstin","")
        frm.set_value("custom_supplier_shipping_gst_category","")
        frm.refresh_fields()
        if(frm.doc.custom_supplier_shipping_address){
            frappe.call({
                method: "ect_infra_customizations.ect_infra_customizations.api.get_supplier_shipping_details",
                args: {
                    shipping_address: frm.doc.custom_supplier_shipping_address
                },
                async:false,
                callback: (r) => {
                    console.log(r);
                    frm.set_value("custom_supplier_shipping_address_details",r.message.address_details)
                    frm.set_value("custom_supplier_shipping_gstin",r.message.gstin)
                    frm.set_value("custom_supplier_shipping_gst_category",r.message.gst_category)
                    frm.refresh_fields()
                }
            });

        }
    },

    refresh: function (frm) {
        // Customize Material Request dialog to show Item Name
        if (frm.doc.doctype === "Purchase Order") {
            // Override the standard "Get Items from Material Request" button
            frm.custom_buttons["Material Request"]?.remove();
            
            // Add our custom version with item name column
            frm.add_custom_button(__('Material Request'), function() {
                // Create the custom dialog with item name
                create_custom_material_request_dialog(frm);
            }, __("Get Items From"));
        }
        frm.set_df_property('naming_series', 'hidden', 1)
        setTimeout(() => {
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
                        custom_job_code:frm.doc.custom_project_code,
                    }
                }
            })
            frm.set_query('custom_supplier_shipping_address', () => {
                return {
                    filters: {
                        link_doctype: 'Supplier',
                        link_name : frm.doc.supplier,
                        address_type:"Shipping"
                    }
                }
            })
            frm.set_query('supplier', function() {
                return {
                    filters: {
                        workflow_state: "Authorized"
                    }
                };
            });
        }, 10);
        if(frm.doc.__islocal){
            set_fields(frm)
        }
        if (frm.doc.workflow_state == "Waiting For Approval") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.api.create_order_register',
                args: {
                    "docname": frm.doc.name,
                    },
                callback: function (res) {
                    if (res.message) {
                    }
                }
            });
		}
		if(frm.doc.workflow_state == "Rejected") {
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.api.set_rejected_order',
                args: {
                    "docname": frm.doc.name,
                },
                callback: function (res) {
                    if (res.message) {
                    }
                }
            });
		 }
	    if(frm.doc.workflow_state == "Resent") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.api.set_resent_order',
                args: {
                    "docname": frm.doc.name,
                    },
                callback: function (res) {
                    if (res.message) {
                    
                    }
                }
            });
        }
        if(frm.doc.workflow_state == "Authorized") {
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.api.set_approved_order',
                args: {
                    "docname": frm.doc.name,
                },
                callback: function (res) {
                    if (res.message) {
                    }
                }
            });
            if(frm.doc.custom_project_code){
                frappe.call({
                    method: 'ect_infra_customizations.ect_infra_customizations.api.total_direct_purchase',
                    args: {
                        "job_code": frm.doc.custom_project_code,
                    },
                    async: false,
                    callback: function (res) {
                        if (res.message) {
                        }
                    }
                });
            }
            
            if(frappe.user.has_role('Approval Manager III')) {
                console.log("role", frappe.user.has_role('Approval Manager III'));
                $('.btn.ellipsis.btn-primary').hide();
            }

        }

        if(frm.doc.custom_project_code && frm.doc.custom_request_type ){
            var request_types=['Service','Work Order']
            if(request_types.includes(frm.doc.custom_request_type)){
                frappe.call({
                    method:"ect_infra_customizations.ect_infra_customizations.api.get_service_work_details",
                    args:{
                        project_code:frm.doc.custom_project_code,
                        request_type:frm.doc.custom_request_type
                    },
                    callback:(r)=>{
                        console.log(r)
                        if(r.message.function=='Success'){
                            var statutory_details_job_child=cur_frm.add_child("custom_statutory_details_job");
                            // statutory_details_job_child.cin=r.message.value.
                        }
                    }
                })
            }
        }
        if(frm.doc.custom_order_type === "Service Request")
        {
            setTimeout(() => {
                frm.set_df_property('custom_purchase__group','label','Service / Work Order Group');
                frm.set_df_property('custom_po_details','label','Service / Work Order Details');
                frm.set_df_property('custom_purchase__group','label','Service / Work Order Group');
                frm.set_df_property('custom_purchase_created_by','label','Service / Work Order Created By');
                frm.set_df_property('custom_type','label','Service / Work Order Type');
                frm.set_df_property('supplier','label','Supplier / Contractor');
                frm.set_df_property('custom_delivery_period_start_date','label','Service / Work Order Period Start Date');
                frm.set_df_property('custom_delivery_period_end_date','label','Service / Work Order Period End Date');
                frm.set_df_property('custom_direct_supply_to_client','hidden',1);
                frm.set_df_property('custom_advance_shipment_note_asn','hidden',1);
                frm.set_df_property('custom_transport_work_order','hidden',1);
                frm.set_df_property('custom_delivery_terms','hidden',1);
                frm.set_df_property('custom_service_group','hidden',1);
                frm.set_df_property('taxes_and_charges','label','Service Taxes and Charges Template');
                frm.set_df_property('taxes','label','Service Taxes and Charges');
                frm.set_df_property('custom_order_date','hidden',1);
                frm.set_df_property('custom_project_type','hidden',1);
            }, 50);
        }
    },
    custom_order_type:function(frm){
        set_fields(frm)
        if(frm.doc.custom_order_type === "Service Request")
        {
            setTimeout(() => {
                frm.set_df_property('custom_purchase__group','label','Service / Work Order Group');
                frm.set_df_property('custom_po_details','label','Service / Work Order Details');
                frm.set_df_property('custom_purchase__group','label','Service / Work Order Group');
                frm.set_df_property('custom_purchase_created_by','label','Service / Work Order Created By');
                frm.set_df_property('custom_type','label','Service / Work Order Type');
                frm.set_df_property('supplier','label','Supplier / Contractor');
                frm.set_df_property('custom_delivery_period_start_date','label','Service / Work Order Period Start Date');
                frm.set_df_property('custom_delivery_period_end_date','label','Service / Work Order Period End Date');
                frm.set_df_property('custom_direct_supply_to_client','hidden',1);
                frm.set_df_property('custom_advance_shipment_note_asn','hidden',1);
                frm.set_df_property('custom_transport_work_order','hidden',1);
                frm.set_df_property('custom_delivery_terms','hidden',1);
                frm.set_df_property('custom_service_group','hidden',1);
                frm.set_df_property('custom_order_date','hidden',1);
                frm.set_df_property('taxes_and_charges','label','Service Taxes and Charges Template');
                frm.set_df_property('taxes','label','Service Taxes and Charges');
                frm.set_df_property('custom_project_type','hidden',1);
            }, 50);
        }
    },
    before_save:function(frm){
        update_reference_items(frm)
        frm.clear_table('custom_statutory_details_job');
        if (frm.doc.custom_order_type === "Service Request" && frm.doc.custom_job_code ) {
            frm.call({
                method: "ect_infra_customizations.ect_infra_customizations.api.getjobmis",
                args: {
                    project_code: frm.doc.custom_job_code
                },
                callback: function (res) {
                    console.log(res.message);
                    res.message.forEach(value => {
                        frm.add_child('custom_statutory_details_job', {
                            gst_no: value.gstin,
                            gst_state: value.gst_state,
                            pan: value.pan_no,
                            vertical: value.company_name,
                        });
                    });
                    frm.refresh_field('custom_statutory_details_job');
                }
            });
        }
        if (frm.doc.amended_from) {
            var currentDate = new Date();
            var day = currentDate.getDate().toString().padStart(2, '0');
            var month = (currentDate.getMonth() + 1).toString().padStart(2, '0');
            var year = currentDate.getFullYear();
            var formattedDate = `${year}-${month}-${day}`;
            console.log(formattedDate);
            frm.set_value("custom_amendment_date", formattedDate);
        }

    },
    // custom_order_type:function(frm){
    //     set_fields(frm)
    // },
    custom_project_code:function(frm){
        set_fields(frm)
    },
});

// Function to create custom Material Request dialog with Item Name
function create_custom_material_request_dialog(frm) {
    erpnext.utils.map_current_doc({
        method: "erpnext.stock.doctype.material_request.material_request.make_purchase_order",
        source_doctype: "Material Request",
        target: me.frm,
        setters: {
            schedule_date: undefined,
        },
        get_query_filters: {
            material_request_type: "Purchase",
            docstatus: 1,
            status: ["!=", "Stopped"],
            per_ordered: ["<", 100],
            company: me.frm.doc.company,
        },
        allow_child_item_selection: true,
        child_fieldname: "items",
        child_columns: ["item_code","item_name", "qty", "ordered_qty"],
    });
    // let d = new frappe.ui.form.MultiSelectDialog({
    //     doctype: "Material Request",
    //     target: frm,
    //     setters: [
    //         {
    //             fieldtype: "Link",
    //             label: __("Material Request"),
    //             fieldname: "parent",
    //             options: "Material Request",
    //             get_query: function() {
    //                 return {
    //                     filters: [
    //                         ["Material Request", "material_request_type", "=", "Purchase"],
    //                         ["Material Request", "docstatus", "=", 1],
    //                         ["Material Request", "status", "!=", "Stopped"],
    //                         ["Material Request", "per_ordered", "<", 100],
    //                         ["Material Request", "company", "=", frm.doc.company]
    //                     ]
    //                 };
    //             }
    //         },
    //         {
    //             fieldtype: "Link",
    //             label: __("Item Code"),
    //             fieldname: "item_code",
    //             options: "Item",
    //             get_query: function() {
    //                 return {
    //                     query: "erpnext.controllers.queries.item_query"
    //                 };
    //             }
    //         }
    //     ],
    //     columns: [
    //         {fieldname: "parent", fieldtype: "Link", options: "Material Request", label: __("Material Request")},
    //         {fieldname: "item_code", fieldtype: "Link", options: "Item", label: __("Item Code")},
    //         {fieldname: "item_name", fieldtype: "Data", label: __("Item Name")}, // Added Item Name column
    //         {fieldname: "qty", fieldtype: "Float", label: __("Qty")},
    //         {fieldname: "warehouse", fieldtype: "Link", options: "Warehouse", label: __("Warehouse")}
    //     ],
    //     get_query() {
    //         return {
    //             filters: [
    //                 ["Material Request", "docstatus", "=", 1],
    //                 ["Material Request Item", "qty", ">", 0],
    //                 ["Material Request Item", "ordered_qty", "<", "qty"]
    //             ]
    //         };
    //     },
    //     action(selections) {
    //         if (selections.length === 0) {
    //             frappe.msgprint(__("Please select items to add"));
    //             return;
    //         }
            
    //         frappe.call({
    //             method: "erpnext.stock.doctype.material_request.material_request.make_purchase_order_based_on_supplier",
    //             args: {
    //                 source_name: selections,
    //                 target_doc: frm.doc
    //             },
    //             freeze: true,
    //             callback: function(r) {
    //                 if (r.message) {
    //                     frappe.model.sync(r.message);
    //                     frm.refresh();
    //                 }
    //             }
    //         });
    //         d.dialog.hide();
    //     }
    // });
}

function set_fields(frm){
    if(frm.doc.custom_order_type=='Asset Request'){
        var series=`.${frm.doc.custom_company_name}.-.${frm.doc.custom_bussiness_unit}.-.YYYY.-AO.-.${frm.doc.custom_job_code}.-.###`
        frm.set_query("item_code","items",()=>{
            return{
                filters:{
                    is_fixed_asset:1
                }
            }
        })
    }
    if(frm.doc.custom_order_type=="Purchase Request"){
        var series=`.${frm.doc.custom_company_name}.-.${frm.doc.custom_bussiness_unit}.-.YYYY.-PO.-.${frm.doc.custom_job_code}.-.###`
        frm.set_query("item_code","items",()=>{
            return{
                filters:{
                    is_stock_item:1
                }
            }
        })
    }
    if(frm.doc.custom_order_type=="Service Request"){
        var series=`.${frm.doc.custom_company_name}.-.${frm.doc.custom_bussiness_unit}.-.YYYY.-SO.-.${frm.doc.custom_job_code}.-.###`
        frm.set_query("item_code","items",()=>{
            return{
                filters:{
                    is_stock_item:0,
                    is_fixed_asset:0
                }
            }
        })
        frm.set_query("supplier",()=>{
            return{
                filters:{
                    custom_category_of_works:"Contractor"
                }
            }
        })
    }
    frm.set_value("naming_series",series)
    frm.refresh_field("naming_series")
}


frappe.ui.form.on('Purchase Order Item',{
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
        var type = frm.doc.custom_order_type;
        if (type == "Purchase Request") {
            var d = locals[cdt][cdn];
            var rate = d.rate;
            if (rate) {
                frappe.call({
                    method: "ect_infra_customizations.ect_infra_customizations.api.purchase_order_validations",
                    args: {
                        rate: rate,
                        code: d.item_code
                    },
                    callback: (r) => {
                        console.log(r);
                    }
                });
            }
        }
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