var measurement_list=[]
frappe.ui.form.on('Purchase Invoice', {
    custom_work_order_list_invoice: function (frm) {
        frm.clear_table('items')
        frm.clear_table('custom_purchase_invoice_payment_abstract');
        if (frm.doc.custom_work_order_list_invoice) {
            frm.call({
                method: "ect_infra_customizations.ect_infra_customizations.api.work_order_value",
                args: {
                  work_order : frm.doc.custom_work_order_list_invoice
                },
                callback: function (res) {
                    console.log(res.message)
                    frm.set_value("custom_work_order_value" , res.message)
              }  
            })
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.api.get_workorder_item',
                args: {
                    "invoice": frm.doc.custom_work_order_list_invoice,
                },
                async: false,
                callback: function (res) {
                    if (res.message) {
                        var value = res.message;
                        console.log(value);
                        for (var i = 0; i < value.length; i++) {
                            var row = frm.add_child('items', {
                                purchase_order: value[i].name,
                                item_code: value[i].item_code,
                                item_name: value[i].item_name,
                                description: value[i].description,
                                uom: value[i].uom,
                                gst_hsn_code: value[i].gst_hsn_code,
                                qty: value[i].qty,
                                rate: value[i].rate,
                                amount: value[i].amount,
                                custom_request_type: value[i].custom_request_type,
                                custom_project_type: value[i].custom_project_type,
                                custom_boq_no: value[i].custom_boq_no,
                                custom_reference_doctype: value[i].custom_reference_doctype,
                                custom_cost_family_code: value[i].custom_cost_family_code,
                                custom_cost_package_code: value[i].custom_cost_package_code,
                                custom_cost_group_code: value[i].custom_cost_group_code,
                                custom_project_code: value[i].custom_project_code,
                                custom_cost_type: value[i].custom_cost_type,
                                custom_working_type: value[i].custom_working_type,
                                description: value[i].description,
                                is_ineligible_for_itc: value[i].is_ineligible_for_itc,
                                image: value[i].image,
                                // image_view: value[i].image_view,
                                conversion_factor: value[i].conversion_factor,
                                stock_qty: value[i].stock_qty,
                                expense_account: value[i].expense_account,
                                price_list_rate: value[i].price_list_rate,
                                base_price_list_rate: value[i].base_price_list_rate,
                                margin_type: value[i].margin_type,
                                margin_rate_or_amount: value[i].margin_rate_or_amount,
                                rate_with_margin: value[i].rate_with_margin,
                                discount_percentage: value[i].discount_percentage,
                                discount_amount: value[i].discount_amount,
                                item_tax_template: value[i].item_tax_template,
                                gst_treatment: value[i].gst_treatment,
                                base_rate: value[i].base_rate,
                                base_amount: value[i].base_amount,
                                pricing_rules: value[i].pricing_rules,

                            });
                        }

                
                        frm.refresh_field('items');
                
                    }
                }
            });


                frappe.call({
                    method: 'ect_infra_customizations.ect_infra_customizations.api.get_previous_billqty',
                    args: {
                        "invoice": frm.doc.custom_work_order_list_invoice,
                    },
                    async: false,
                    callback: function (res) {
                            if (res.message) {
                                var value = res.message;
                                var child_table_name = 'items';
                                var child_table = frm.doc[child_table_name];
                                for (var k = 0; k < value.length; k++) {
                                    if (child_table && child_table[k]) {
                                        child_table[k].custom_upto_previous_billed_amount = value[k].total_basic_amount;
                                        child_table[k].custom_upto_previous_billed_qty = value[k].total_quantity;
                                    }
                                }
                                frm.set_value(child_table_name, child_table);
                                frm.refresh_field(child_table_name);
                            }
                    }
                });

            
                        // frappe.call({
                        //     method: 'ect_infra_customizations.ect_infra_customizations.api.get_previous_work_order_amount',
                        //     args: {
                        //         "invoice": frm.doc.custom_work_order_list_invoice,
                        //     },
                        //     async: false,
                        //     callback: function (res) {
                        //         if (res.message) {
                        //             var value = res.message;
                        //             console.log(value);
                        //             for (var i = 0; i < value.length; i++) {
                        //                 var row = frm.add_child('custom_bill_creation_details', {
                        //                     work_order_no: value[i].name,
                        //                     description: value[i].description,
                        //                     uom: value[i].uom,
                        //                     qty: value[i].qty,
                        //                     basic_rate: value[i].rate,
                        //                     basic_amount: value[i].amount,
                        //                     // gst: value[i].gst,
                        //                     // gst_amount: value[i].gst_amount,
                        //                     total_value: value[i].total_value,
                        //                     current_bill_qty: value[i].current_bill_qty,
                        //                     // upto_previouse_billed_qty: value[i].upto_previouse_billed_qty,
                                           
                        //                 });
                        //             }
                        //             frm.refresh_field('custom_bill_creation_details');
                        //         }
                        //     }
                        // });
                      
    
              var list = ["The Estimated amount For the Work Executed", "COS BILL EXECUTED AMOUNT", "Amount reflecting adjusment in Price (For Price Esclation)",
                            "<b>The Total Value Of work Executed after adjusting the Price  esclation</b>", "<b>GST</b>", "SGST", "CGST", "IGST", "<b>TOTAL Value of Work Executed (Including GST)</b>",
                            "Payment recommended for release from Basic value  & __% (A)", "<span style='color: red;'>Amount With Held@ --% (The Estimated Value of Work done for releasing respective report)</span>",
                            "Release of the ----% In respective report", "<b>Advance Payment</b>", "Mobilization of advance Payment -Basic", "Adavance Recovery",
                            "<span style='color: red;'>Recovery against Moblization advance -Basic</span>", "<b>Total Gross Amount Payable</b>", "Taxable Value", "Other Payments", "Releases Of Retention Money",
                            "GST Reimburesment In Change In Law", "<b>Total Other Payments Sum of Total</b>", "Statuary Deductions", "<span style='color: red;'>Income tax</span>","<span style='color: red;'>TDS</span>","<span style='color: red;'>Cess</span>" ,
                            "<b>Total Statuory Deduction In the Sum of Total</b>", "<span style='color: red;'>Retention Amount From Basic</span>", "<span style='color: red;'>Intrest On The Mobilzation Advance</span>",
                            "Total Statuory Deduction In The Sum Of Total", "With Held …....Amount'", "With Held …....Amount'", "Total Amount Of With Held",
                            "Material Recovery Amount", "PF Recovery", "", "Releases", "Amount Release Against With Held Due To", "Amount Release Against With Held Due To",
                            "Total Release", "<b>Net Payable Amount</b>"];
                        var serialno = ["A", "A1", "B", "C", "D", "D", "D", "D", "E", "F", "G", "H", "I", "", "J", "", "K", "", "L", "", "", "M", "N", "N", "N", "N", "N", "N", "N", "O", "P", "P", "Q", "R", "S", "T", "U", "1", "2", "v", "w"];
                        for (var i = 0; i < list.length; i++) {
                            if (list[i] !== "") {
                                var row = frm.add_child('custom_purchase_invoice_payment_abstract', {
                                    description: list[i],
                                    sino: serialno[i]
                                    
                                });
                            }
                        }
                        frm.refresh_field('custom_purchase_invoice_payment_abstract');
        }
    },
    custom_project_code: function (frm) {
        if (frm.doc.custom_project_code) {
            if (frm.doc.custom_order_type == "Service Request") {
                frm.call({
                    method: "ect_infra_customizations.ect_infra_customizations.api.get_supplier",
                    args: {
                        project_code: frm.doc.custom_project_code,
                    },
                    callback: function (res) {
                        var data = res.message;
                    
                        frm.set_query("supplier", () => {
                            return {
                                filters: {
                                    custom_category_of_works: "Contractor",
                                    name: ['in', data]
                                }
                            };
                        });
                    }
                
                });
            }
        }else{
            frappe.msgprint("Please Select a Project Code")    
        }
    },
    supplier: function (frm) {
        if (frm.doc.supplier) {
            var supplier = frm.doc.supplier;
            var project_code = frm.doc.custom_project_code;
            frm.call({
                method: "ect_infra_customizations.ect_infra_customizations.api.get_workorderlist",
                args: {
                    project_code: project_code,
                    supplier: supplier
                },
                async: false,
                callback: function (res) {
                    var docname = res.message;
                    frm.set_query('custom_work_order_list_invoice', function() {
                        return {
                            filters: {
                                custom_order_type: 'Service Request',
                                name: ['in', docname]
                            }
                        };
                    });
                }
            }); 
        }
    },
    refresh: function (frm) {
        // var payment_abstract_details = cur_frm.fields_dict.custom_purchase_invoice_payment_abstract.grid.grid_rows
        // for (var row of payment_abstract_details) {
            
        // }
      
        setTimeout(() => {
          
            frm.page.remove_inner_button('Payment', 'Create');
            frm.page.inner_toolbar.find('[data-label="Payment"]').closest('li').remove();
      
          }, 500);
        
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
        $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class="row-index sortable-handle col"]').attr("style", "pointer-events:none;")

        frm.set_df_property('naming_series','hidden',1)
        if (frm.doc.docstatus == 0) {
            // if (frm.doc.custom_order_type == "Service Request") {
                frm.add_custom_button("Work Order", function () {
                    if (frm.doc.custom_work_order_list_invoice) {
                        var bill_amt = 0;
                        var basic_amt = 0;
            
                        frm.doc.items.forEach(function (row) {
                            bill_amt += row.custom_current_bill_amount;
                            basic_amt += row.amount;
                            console.log(bill_amt);
                        });
            
                        frm.set_value("custom_current_bill_amount", bill_amt);
                        frm.set_value("custom_basic_amount", basic_amt);
                        var child = frm.doc.custom_purchase_invoice_payment_abstract;
                        console.log(child);
                        frappe.model.set_value(child[0].doctype, child[0].name, "current_bill", bill_amt);
                        frm.clear_table('custom_payment_invoice_bill_creation_detail');
                        frm.clear_table('custom_bill_creation_details');
                          
                   

                        frappe.call({
                            method: 'ect_infra_customizations.ect_infra_customizations.api.get_previous_billno',
                            args: {
                                "invoice": frm.doc.custom_work_order_list_invoice,
                            },
                            async: false,
                            callback: function (res) {
                                if (res.message) {
                                    var value = res.message;
                                    console.log(value);
                                    for (var i = 0; i < value.length; i++) {
                                        var row = frm.add_child('custom_bill_creation_details', {
                                            work_order_no: value[i].custom_work_order_list_invoice,
                                            bill_no: value[i].name,
                                            bill_amount: value[i].grand_total,
                                            vendor_invoice_no: value[i].custom_vendor_invoice_no,
                                            vendor_invoice_amount: value[i].custom_vendor_invoice_amount,
                                        });
                                    }
                                    frm.refresh_field('custom_bill_creation_details');
                                }
                            }
                        });
                        
        
        
            
                        frappe.call({
                            method: 'ect_infra_customizations.ect_infra_customizations.api.previous_payment_invoice',
                            args: {
                                "invoice": frm.doc.custom_work_order_list_invoice,
                            },
                            async: false,
                            callback: function (res) {
                                if (res.message) {
                                    var value = res.message;
                                    var child_table_name = 'custom_purchase_invoice_payment_abstract';
                                    var child_table = frm.doc[child_table_name];
                                    for (var k = 0; k < value.length; k++) {
                                        if (child_table && child_table[k]) {
                                            child_table[k].previous_bill = value[k].total;
                                            if (child_table[k].current_bill) {
                                                child_table[k].total_value_upto_this_bill = child_table[k].previous_bill + child_table[k].current_bill;
                                            }
                                                
                                        }
                                    }
                                    frm.set_value(child_table_name, child_table);
                                    frm.refresh_field(child_table_name);
                                }
                            }
                        });
                    }
                    else {
                        frappe.msgprint("Need To set the work Order Value")
                    }
                })
            // }
	    }


        if (frm.doc.docstatus == 1) {
            frm.add_custom_button(("Sales Order"), function () {
                let d = new frappe.ui.Dialog({
                    title: 'Enter Customer details',
                    fields: [
                        {
                            label: 'Customer',
                            fieldname: 'customer',
                            fieldtype: 'Link',
                            options:'Customer',
                            reqd:1
                        },
                    ],
                    size: 'small', // small, large, extra-large 
                    primary_action_label: 'Submit',
                    primary_action(values) {
                        frappe.call({
                            method: "ect_infra_customizations.ect_infra_customizations.api.create_sales_order",
                            args: {
                                doc: frm.doc,
                                customer:values.customer
                            },
                            async: false,
                            callback: function (r) {
                                if (r.message) {
                                    change_route(frm, r.message.doctype, r.message.so_id)
                                }
                            }
                        });
                        d.hide()
                    }
                })
                d.show()
            }, __("Create")).addClass("btn-primary")
        }
        /*
        if (frm.doc.custom_purchase_invoice_measurement_entry.length == 0 && !frm.doc.__islocal && measurement_list) {
            if (frm.doc.items) {
                var project_type = 0
                for (var item of frm.doc.items) {
                    if (item.custom_project_type) {
                        project_type = project_type + 1
                    }
                }
                if (project_type > 0) {
                    frappe.call({
                        method: 'ect_infra_customizations.ect_infra_customizations.api.get_measurement_details',
                        args: {
                            doc: frm.doc,
                        },
                        async: false,
                        callback: function (r) {
                            console.log("get_measurement_details",r.message);
                            if (r.message) {
                                var len = r.message.length
                                var index = 0
                                for (var row of r.message){
                                    if (index < len) {
                                        row["idx"] = index
                                        measurement_list.push(row)
                                        index = index + 1
                                    }
                                }
                            }
                            setTimeout(() => {
                                frm.refresh_field("get_measurement_details")
                                // frm.save('Update')
                            }, 500);
                            // frm.dirty()
                        }
                    })

                }
            }
        }
        */
         
        if (frm.doc.workflow_state == "Waiting For Approval") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.api.set_Statebill',
                args: {
                    "docname": frm.doc.name,
                },
                callback: function (res) {
                    if (res.message) {
                    
                    }
                }
            });
        }
        if (frm.doc.workflow_state == "Rejected") {
           
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.api.set_Rejectedbill',
                args: {
                    "docname": frm.doc.name,
                },
                callback: function (res) {
                    if (res.message) {
                        
                    }
                }
            });
        }
        if (frm.doc.workflow_state == "Resent") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.api.set_Resentbill',
                args: {
                    "docname": frm.doc.name,
                },
                callback: function (res) {
                    if (res.message) {
                    
                    }
                }
            });
        }
        if (frm.doc.workflow_state == "Authorized") {
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.api.set_Approvedbill',
                args: {
                    "docname": frm.doc.name,
                },
                callback: function (res) {
                    if (res.message) {
                       
                    }
                }
            });
    
        }
        
    },

    
    after_save: function (frm) {
        frm.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.create_billregister',
            args: {
                 "docname": frm.doc.name,
                  "creator": frm.doc.owner,
            },
            async:false,
            callback: function (response) {
                // console.log("response", response);
                if (response.message) {
                    // console.log("success");
                }
            }
        });
       
            
            
    },
    before_save: function(frm) {
       
    let child_table = frm.doc.custom_purchase_invoice_payment_abstract;

    if (child_table && child_table.length > 8) {
        let amt = child_table[8].current_bill;
        console.log("Current Bill:", amt);

        frm.set_value("custom_vendor_invoice_amount", amt);
        frm.refresh_field("custom_vendor_invoice_amount")
    }
        update_reference_items(frm)
    },
    
  
    before_submit:function(frm){
        measurement_list=[]
    },
       custom_order_type:function(frm){
        set_fields(frm)
    },
     
       

})
function set_fields(frm){
    if(frm.doc.custom_order_type=='Asset Request'){
        
        frm.set_query("item_code","items",()=>{
            return{
                filters:{
                    is_fixed_asset:1
                }
            }
        })
    }
    if(frm.doc.custom_order_type=="Purchase Request"){
        
        frm.set_query("item_code","items",()=>{
            return{
                filters:{
                    is_stock_item:1
                }
            }
        })

        // frm.set_query("supplier", () => {
        //     return {
        //         filters: {
        //             custom_category_of_works: "Contractor",
                   
        //         }
        //     };
        // });
    }
    if(frm.doc.custom_order_type=="Service Request"){
        $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class="btn btn-xs btn-secondary grid-add-row"]').css("display", "none");
        $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class="btn btn-xs btn-danger grid-remove-rows"]').css("display", "none");
        frm.set_query("item_code","items",()=>{
            return{
                filters:{
                    is_stock_item:0,
                    is_fixed_asset:0
                }
            }
        })
        frm.set_query('supplier', function() {
            return {
                filters: {
                    custom_category_of_works: 'Contractor',
                }
            };
        });
        frm.set_query('custom_work_order_list_invoice', function() {
            return {
                filters: {
                    custom_order_type: 'Service Request',
                }
            };
        });
    
       
    }
   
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
frappe.ui.form.on("Invoice Bill Abstract", {
    
        current_bill_qty: function (frm, cdt, cdn) {
            var d = locals[cdt][cdn];
            var qty = d.current_bill_qty + d.upto_previous_billed_qty;
            frappe.model.set_value(cdt, cdn, 'total_qty', qty);
        
        },
        
        current_bill_amount: function (frm, cdt, cdn) {
            var d = locals[cdt][cdn];
            var amount = d.current_bill_amount + d.upto_previous_billed_amount;
            frappe.model.set_value(cdt, cdn, 'total_amount', amount);
            
        },
 
     
})

frappe.ui.form.on("Purchase Invoice Measurement Entry", {
    
    quantity(frm,cdt,cdn){
        var row = locals[cdt][cdn];
        var index=(row.idx)-1
        // console.log("index",index);
        if (measurement_list){
            // console.log("meas",measurement_list);
            for (var item of measurement_list){
                // console.log("for mea");
                if(item['idx']==index){
                    // console.log("if mea");
                    if(!item['quantity']){
                        item['quantity']=0
                        if (!((item['quantity']) <= (row.quantity) && (item['quantity']+5) >=(row.quantity))){
                            cur_frm.doc.custom_purchase_invoice_measurement_entry[index].quantity=item['quantity']
                            frm.refresh_field('custom_purchase_invoice_measurement_entry')
                            frappe.throw(`Measurement Quantity <b> Should be in between</b> <b>${item['quantity']}</b> and <b>${item['quantity']+5}</b> `)
                        }
                    }
                    else{
                        if (!((item['quantity']-5) <= (row.quantity) && (item['quantity']+5) >=(row.quantity))){
                            cur_frm.doc.custom_purchase_invoice_measurement_entry[index].quantity=item['quantity']
                            frm.refresh_field('custom_purchase_invoice_measurement_entry')
                            frappe.throw(`Measurement Quantity <b> Should be in between</b> <b>${item['quantity']-5}</b> and <b>${item['quantity']+5}</b> `)
                        }
                    }
                }
            }
        }
    }

})
var change_route = function(frm,doctype,docname) {
	frappe.set_route("Form",doctype,docname);
}


frappe.ui.form.on('Purchase Invoice Payment Abstract', {
    current_bill: function(frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var idx = child.idx;

        var previous = child.previous_bill ? child.previous_bill : 0;
        var current = child.current_bill ? child.current_bill : 0;
        var total = previous + current;

        frappe.model.set_value(cdt, cdn, "total_value_upto_this_bill", total);

        function update_row(indexes, target_index) {
            let current_sum = 0;
            let previous_sum = 0;
            let total_sum = 0;

            indexes.forEach(i => {
                let row = frm.doc.custom_purchase_invoice_payment_abstract[i];
                current_sum += row.current_bill ? row.current_bill : 0;
                previous_sum += row.previous_bill ? row.previous_bill : 0;
                total_sum += row.total_value_upto_this_bill ? row.total_value_upto_this_bill : 0;
            });

            let target_row = frm.doc.custom_purchase_invoice_payment_abstract[target_index];
            target_row.current_bill = current_sum;
            target_row.previous_bill = previous_sum;
            target_row.total_value_upto_this_bill = total_sum;

            frm.refresh_field('custom_purchase_invoice_payment_abstract');

            // Console log for the updated row
            // console.log(`Updated row ${target_index}:`, {
            //     current_bill: target_row.current_bill,
            //     previous_bill: target_row.previous_bill,
            //     total_value_upto_this_bill: target_row.total_value_upto_this_bill
            // });
        }

        if ([1,2,3].includes(idx)) {
            update_row([0, 1, 2], 3);
        } else if ([3,4,5,6,7,8].includes(idx)) {
            update_row([3, 4, 5, 6, 7], 8);
        } else if ([9,10,15,16].includes(idx)) {
            update_row([9, 10, 15], 16);
        }
        else if ([17,18,19,20,21].includes(idx)) {
            update_row([17, 18, 19, 20], 21);
        }
        else if ([23,24,25,26].includes(idx)) {
            update_row([23, 24, 25], 26);
        }
        else if ([27,28,29].includes(idx)) {
            update_row([27, 28], 29);
        }
        else if ([30,31,32].includes(idx)) {
            update_row([30, 31], 32);
        }
        else if ([36,38].includes(idx)) {
            update_row([36], 38);
        }
        else if ([16,21,26,30,32,33,38,39].includes(idx)) {
            update_row([16, 21, 26, 29, 32, 33, 30, 38], 39);
        }
        
            
        // else if (idx == 9) { 
        //     var row3 = frm.doc.custom_purchase_invoice_payment_abstract[3]; 
        //     var row8 = frm.doc.custom_purchase_invoice_payment_abstract[8];
        //     var val = row8 - row3
        //     console.log('Row 9 current_bill:', val);
        //     frappe.model.set_value(cdt, cdn, "current_bill", val);
        // }
    },
    
   
  per: function(frm, cdt, cdn) {
    var child = locals[cdt][cdn];
    var idx = child.idx;
    var percentage = child.per;

    if (percentage) {
        // if (idx == 5) {
        //     var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
        //     if (row) {
        //         var val = row.current_bill;
        //         console.log('Fourth row current_bill:', val);
        //         var cal = val * percentage / 100;
        //         console.log(cal);
        //         frappe.model.set_value(cdt, cdn, "current_bill", cal);
        //     }
        // }
        if (idx == 6) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                var cal = val * percentage / 100;
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 7) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                var cal = val * percentage / 100;
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 8) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                var cal = val * percentage / 100;
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 10) {
            console.log("Row 10 triggered for current_bill calculation, idx:", idx);
        
            var row3 = frm.doc.custom_purchase_invoice_payment_abstract[3];
            var row8 = frm.doc.custom_purchase_invoice_payment_abstract[8];
            var row17 = frm.doc.custom_purchase_invoice_payment_abstract[17];
        
            if (row3 && row8 && row17) {
                var val = flt(row8.current_bill) - flt(row3.current_bill);
                console.log('Row 10 calculated current_bill:', val);
        
                frappe.model.set_value(row17.doctype, row17.name, "current_bill", val);
            } else {
                console.warn("Row 3, 8, or 17 is undefined.");
            }
        }
        
        
        if (idx == 10) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[0];
            if (row) {
                var val = row.current_bill;
                var cal = val * percentage / 100;
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
             console.log("Row 10 triggered for current_bill calculation, idx:", idx);
        
            var row3 = frm.doc.custom_purchase_invoice_payment_abstract[3];
            var row8 = frm.doc.custom_purchase_invoice_payment_abstract[8];
            var row17 = frm.doc.custom_purchase_invoice_payment_abstract[17];
        
            if (row3 && row8 && row17) {
                var val = flt(row8.current_bill) - flt(row3.current_bill);
                console.log('Row 10 calculated current_bill:', val);
        
                frappe.model.set_value(row17.doctype, row17.name, "current_bill", val);
            }
        }
        if (idx == 11) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                var cal = -val * percentage / 100;
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 14) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            console.log("row", row);
            var basicamount = frm.doc.custom_basic_amount;
            console.log(basicamount);
            if (row) {
                var val = row.current_bill;
                var cal = percentage * basicamount / 100;
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 16) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                var cal = -val * percentage / 100;
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 24) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                var cal = -val * percentage / 100;
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 25) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                var cal = -val * percentage / 100;
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 26) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                var cal = -val * percentage / 100;
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 28) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                var cal = -val * percentage / 100;
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 29) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                var cal = -val * percentage / 100;
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
    }
},
});

function update_row(row_indices, value) {
    row_indices.forEach(function(row_idx) {
        var child = frm.doc.custom_purchase_invoice_payment_abstract[row_idx];
        if (child) {
            frappe.model.set_value(child.doctype, child.name, "current_bill", value);
        }
    });
}

   


// let row_4 = frm.doc.custom_purchase_invoice_payment_abstract[3];
            // frappe.model.set_value(row_4.doctype, row_4.name, "current_bill", row4);

frappe.ui.form.on('Purchase Invoice Item', {
    custom_gst: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var gst = child.custom_gst;
        var amount = child.amount;
        var gst_amount = amount * gst / 100;
        frappe.model.set_value(cdt, cdn, 'custom_gst_amount', gst_amount);
        var total_value = amount + gst_amount;
        frappe.model.set_value(cdt, cdn, 'custom_total_value', total_value);
        frappe.model.set_value(cdt, cdn, 'custom_current_bill_amount', total_value);
        var qty = child.qty;
        frappe.model.set_value(cdt, cdn, 'custom_current_bill_qty', qty);
        var pre_qty = child.custom_upto_previous_billed_qty;
        var total_qty = qty + pre_qty;
        frappe.model.set_value(cdt, cdn, 'custom_total_qty', total_qty)
        var previous_bill_amount = child.custom_upto_previous_billed_amount;
        var total_amount = total_value + previous_bill_amount;
        frappe.model.set_value(cdt, cdn, 'custom_total_amount', total_amount)

    },
    form_render: function (frm, cdt, cdn) {
        var order_type = frm.doc.custom_order_type;
        console.log(order_type);
        if (order_type == "Service Request") {
            var child = locals[cdt][cdn];
            cur_frm.fields_dict.items.grid.grid_rows[child.idx - 1].docfields.filter(items => items.fieldname === 'custom_gst')[0].hidden = 0
            cur_frm.fields_dict.items.grid.grid_rows[child.idx - 1].docfields.filter(items => items.fieldname === 'custom_gst_amount')[0].hidden = 0
            cur_frm.fields_dict.items.grid.grid_rows[child.idx-1].docfields.filter(items => items.fieldname === 'custom_total_value')[0].hidden = 0
            cur_frm.fields_dict.items.grid.grid_rows[child.idx-1].docfields.filter(items => items.fieldname === 'custom_current_bill_qty')[0].hidden = 0
            cur_frm.fields_dict.items.grid.grid_rows[child.idx - 1].docfields.filter(items => items.fieldname === 'custom_upto_previous_billed_qty')[0].hidden = 0
            cur_frm.fields_dict.items.grid.grid_rows[child.idx - 1].docfields.filter(items => items.fieldname === 'custom_total_amount')[0].hidden = 0
            cur_frm.fields_dict.items.grid.grid_rows[child.idx - 1].docfields.filter(items => items.fieldname === 'custom_description')[0].hidden = 0
            cur_frm.refresh_field('items')
        }
        if (order_type == "Purchase Request") { 
			var child = locals[cdt][cdn];
            cur_frm.fields_dict.items.grid.grid_rows[child.idx - 1].docfields.filter(items => items.fieldname === 'custom_gst')[0].hidden = 1
            cur_frm.fields_dict.items.grid.grid_rows[child.idx - 1].docfields.filter(items => items.fieldname === 'custom_gst_amount')[0].hidden = 1
            cur_frm.fields_dict.items.grid.grid_rows[child.idx-1].docfields.filter(items => items.fieldname === 'custom_total_value')[0].hidden = 1
            cur_frm.fields_dict.items.grid.grid_rows[child.idx-1].docfields.filter(items => items.fieldname === 'custom_current_bill_qty')[0].hidden = 1
            cur_frm.fields_dict.items.grid.grid_rows[child.idx - 1].docfields.filter(items => items.fieldname === 'custom_upto_previous_billed_qty')[0].hidden = 1
            cur_frm.fields_dict.items.grid.grid_rows[child.idx - 1].docfields.filter(items => items.fieldname === 'custom_total_amount')[0].hidden = 1
            cur_frm.fields_dict.items.grid.grid_rows[child.idx - 1].docfields.filter(items => items.fieldname === 'custom_description')[0].hidden = 1
			cur_frm.refresh_field('items')
        }
        if (order_type == "Asset Request") {
			var child = locals[cdt][cdn];
            cur_frm.fields_dict.items.grid.grid_rows[child.idx - 1].docfields.filter(items => items.fieldname === 'custom_gst')[0].hidden = 1
            cur_frm.fields_dict.items.grid.grid_rows[child.idx - 1].docfields.filter(items => items.fieldname === 'custom_gst_amount')[0].hidden = 1
            cur_frm.fields_dict.items.grid.grid_rows[child.idx-1].docfields.filter(items => items.fieldname === 'custom_total_value')[0].hidden = 1
            cur_frm.fields_dict.items.grid.grid_rows[child.idx-1].docfields.filter(items => items.fieldname === 'custom_current_bill_qty')[0].hidden = 1
            cur_frm.fields_dict.items.grid.grid_rows[child.idx - 1].docfields.filter(items => items.fieldname === 'custom_upto_previous_billed_qty')[0].hidden = 1
            cur_frm.fields_dict.items.grid.grid_rows[child.idx - 1].docfields.filter(items => items.fieldname === 'custom_total_amount')[0].hidden = 1
            cur_frm.fields_dict.items.grid.grid_rows[child.idx - 1].docfields.filter(items => items.fieldname === 'custom_description')[0].hidden = 1
			cur_frm.refresh_field('items')
        }
}
// frm.fields_dict['child_table_name'].grid.toggle_display('custom_gst', True);
            // child.set_df_property('custom_gst','hidden', 1)
            // var df = frappe.meta.get_docfield("Purchase Invoice Item", "custom_gst", cur_frm.doc.name);
            // df.hidden = 1;

    })































































	//    frappe.call({
        //     method: 'ect_infra_customizations.ect_infra_customizations.api.payment_abstract_invoice',
        //     args: {
        //         "invoice": frm.doc.custom_work_order_list_invoice,
        //     },
        //     callback: function (res) {
        //         if (res.message) {
        //             var value = res.message;
        //             console.log(value);
        //             var payment = frm.doc.custom_purchase_invoice_payment_abstract;
        //             console.log(payment)
        //             for (var i = 0; i < value.length; i++) {
        //                 console.log(i)
        //                 for (var j = 0; j < payment.length; j++) {
        //                       console.log(j)
        //                     if (i == j) {
        //                         var row = frm.add_child('custom_purchase_invoice_payment_abstract', {
        //                             total_value_upto_this_bill: value[i].total,
        //                         });
        //                     }
        //                     frm.refresh_field('custom_purchase_invoice_payment_abstract');
        //                 }
        //             }
        //         }
        //     }
        // });
       
            
//      var list = ["The Estimated amount For the Work Executed", "COS BILL EXECUTED AMOUNT", "Amount reflecting adjusment in Price (For Price Esclation)",
//     "The Total Value Of work Executed after adjusting the Price  esclation", "GST", "SGST", "CGST", "IGST",
//     "TOTAL Value of Work Executed (Including GST)", "Payment recommended for release from Basic value  & __% (A)",
//     "Amount With Held@ --% (The Estimated Value of Work done for releasing  respective  report )",
//     "Release of the ----% In respective report", "Advance Payment", "Mobilization of advance Payment -Basic",
//     "Adavance Recovery", "Recovery against Moblization advance -Basic", "Total Gross Amount Payable",
//     "Taxable Value", "Other Payments", "Releases Of Retention Money", "GST Reimburesment In Change In Law",
//     "Total Other Payments Sum of Total", "Statuary Deductions", "Income tax", "TDS", "Cess", "Total Statuory Deduction In the Sum of Total",
//     "Retention Amount From Basic", "Intrest On The Mobilzation Advance", "Total Statuory Deduction In The Sum Of Total",
//     "With Held …....Amount'", "With Held …....Amount'", "Total Amount Of With Held", "Material Recovery Amount", "PF Recovery",
//     "", "Releases", "Amount Release Against With Held Due To", "Amount Release Against With Held Due To", "Total Release",
//     "Net Payable Amount"
// ];
// console.log(list.length);
// var serialno = ["A", "A1", "B", "C", "D", "D", "D", "D", "E", "F", "G", "H", "I", "", "J", "", "K", "", "L", "", "", "M", "N", "N", "N", "N", "N", "N", "N", "O", "P", "P", "Q", "R", "S", "T", "U", "1", "2", "v", "w"];

// frappe.call({
//     method: 'ect_infra_customizations.ect_infra_customizations.api.payment_abstract_invoice',
//     args: {
//         "invoice": frm.doc.custom_work_order_list_invoice,
//     },
//     callback: function (res) {
//         if (res.message) {
//             var value = res.message;
//             console.log(value);

//             frappe.call({
//                 method: 'ect_infra_customizations.ect_infra_customizations.api.previous_payment_invoice',
//                 args: {
//                     "invoice": frm.doc.custom_work_order_list_invoice,
//                 },
//                 callback: function (res2) {
//                     if (res2.message) {
//                         var values = res2.message;
//                         console.log(values);

//                         for (var i = 0; i < list.length; i++) {
                            
//                             for (var j = 0; j < value.length; j++) {
//                                 for (var k = 0; k < values.length; k++) {
//                                     if (i === j && j === k) {
//                                         var row = frm.add_child('custom_purchase_invoice_payment_abstract', {
//                                             total_value_upto_this_bill: value[j].total,
//                                             description: list[i],
//                                             sino: serialno[i],
//                                             previous_bill: values[k].total
//                                         });
//                                     }
//                                 }
//                             }
//                         }
//                         frm.refresh_field('custom_purchase_invoice_payment_abstract');
//                     }
//                 }
//             });
//         }
//     }
// });