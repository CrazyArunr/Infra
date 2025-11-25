/* var measurement_list=[]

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
        } else {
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

    //  UPDATED - DYNAMIC NAMING SERIES + set_fields
    custom_order_type: function(frm) {
        // Dynamic Naming Series Set
        set_dynamic_naming_series(frm);
        
        // Existing set_fields logic
        set_fields(frm);
    },

    refresh: function (frm) {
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

        //  DYNAMIC NAMING SERIES BASED ON ORDER TYPE (Initial Load)
        set_dynamic_naming_series(frm);

        if (frm.doc.docstatus == 0) {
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
                } else {
                    frappe.msgprint("Need To set the work Order Value")
                }
            })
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
                    size: 'small',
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

        if (frm.doc.workflow_state == "Waiting For Approval") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.api.set_Statebill',
                args: {
                    "docname": frm.doc.name,
                },
                callback: function (res) {
                    if (res.message) {}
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
                    if (res.message) {}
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
                    if (res.message) {}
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
                    if (res.message) {}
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
                if (response.message) {}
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
});

// NEW FUNCTION - DYNAMIC NAMING SERIES
function set_dynamic_naming_series(frm) {
    if (!frm.doc.custom_order_type) {
        // if Order Type not present hide it by default 
        frm.set_df_property('naming_series', 'hidden', 1);
        return;
    }

    // Order Type based Naming Series pattern
    let naming_series = '';
    switch(frm.doc.custom_order_type) {
        case 'Service Request':
            naming_series = '{custom_company_letter}.-.{custom_bussiness_unit}.-.YYYY.-.SCBILL.-.{custom_job_code}.-.###';
            break;
        case 'Purchase Request':
            naming_series = '{custom_company_letter}.-.{custom_bussiness_unit}.-.YYYY.-.PCBILL.-.{custom_job_code}.-.###';
            break;
        case 'Asset Request':
            naming_series = '{custom_company_letter}.-.{custom_bussiness_unit}.-.YYYY.-.ACBILL.-.{custom_job_code}.-.###';
            break;
        default:
            naming_series = '';
    }

    // show Naming Series field and set values for it
    frm.set_df_property('naming_series', 'hidden', 0);  // SHOW (0)
    frm.set_df_property('naming_series', 'read_only', 1);  // READ ONLY
    frm.set_value('naming_series', naming_series);
    
    console.log(`Order Type: ${frm.doc.custom_order_type}, Naming Series: ${naming_series}`);
}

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
            if(!ref_list.length){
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
        if(ref_list.length){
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
        if (measurement_list){
            for (var item of measurement_list){
                if(item['idx']==index){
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
    },

    per: function(frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var idx = child.idx;
        var percentage = child.per;

        if (percentage) {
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
}); */


//without tax upto general abstract and item table based on Measurement entry working code 14-11-25 (current)
/*
var measurement_list = [];
frappe.ui.form.on('Purchase Invoice', {
    custom_work_order_list_invoice: function (frm) {
        // CLEAR ALL RELEVANT CHILD TABLES
        [
            'items',
            'custom_purchase_invoice_payment_abstract',
            'custom_bill_creation_details',
            'custom_pi', // Measurement Entry
            'custom_invoice_abstract' // Invoice Abstract
        ].forEach(t => {
            frm.clear_table(t);
            frm.refresh_field(t);
        });
     
        if (!frm.doc.custom_work_order_list_invoice) return;
        const wo = frm.doc.custom_work_order_list_invoice;
     
        // Work Order Value
        frm.call({
            method: "ect_infra_customizations.ect_infra_customizations.api.work_order_value",
            args: { work_order: wo },
            callback: r => r && r.message && frm.set_value("custom_work_order_value", r.message)
        });
     
        // Items + Measurement Entry + Invoice Abstract
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.get_workorder_item',
            args: { invoice: wo },
            async: false,
            callback: function (res) {
                if (!res || !res.message) return;
             
                console.log("Items received from API:", res.message);

                // Store the workorder items for later use in sync
                frm.workorder_items = res.message;
             
                res.message.forEach((itm, index) => {
                    console.log(`\n--- Processing Item ${index + 1} ---`);
                    console.log("Raw Item Data:", itm);

                    const pi_row = frm.add_child('custom_pi', {
                        service_code: itm.item_code,
                        description: itm.description,
                        uom: itm.uom,
                        nos: '',
                        breadth: '',
                        length: '',
                        depth: '',
                        total_qty: '',
                        current_billed_qty: '',
                        previous_billed_qty: 0,
                        cumulative_billed_qty: ''
                    });
                 
                    console.log("Measurement Row Added:", pi_row);
                    // Invoice Abstract Row (custom_invoice_abstract) - SIMILAR FIELD NAMES
                    console.log("Adding to 'custom_invoice_abstract' child table...");
                    const abstract_row = frm.add_child('custom_invoice_abstract', {
                        service_code: itm.item_code,
                        description: itm.description,
                        uom: itm.uom,
                        total_qty: itm.rate,
                        sac_code: itm.gst_hsn_code,
                        wo_qty: itm.qty,
                        previous_qty: 0 // Set to 0 initially
                    });
                 
                    console.log("Invoice Abstract Row Added:", abstract_row);
                });
             
                //frm.refresh_field('items');
                frm.refresh_field('custom_pi');
                frm.refresh_field('custom_invoice_abstract');
                //Sync measurement to abstract + calculate total current bill amount
                setTimeout(() => {
                    sync_measurement_to_abstract(frm);
                    update_total_current_bill_amount(frm);
                    update_total_previous_bill_amount(frm);
                }, 500);
            }
        });
        // Payment Abstract (unchanged)
        const descs = [
            "The Estimated amount For the Work Executed",
            "Amount reflecting adjusment in Price (For Price Esclation)",
            "<b><span style='color: green;'>The Total Value Of work Executed after adjusting the Price esclation</span></b>",
            "SGST","CGST","IGST",
            "<b><span style='color: green;'>TAX VALUE</span></b>",
            "<b><span style='color: green;'>TOTAL Value of Work Executed (Including GST)</span></b>",
            "TDS","Professional Charges","Cess","Other Taxes",
            "<b><span style='color: red;'>TOTAL STATUARY DEDUCTIONS</span></b>",
            "TCS","Other Taxes",
            "<b><span style='color: green;'>TOTAL OTHER TAXES</span></b>",
            "<b><span style='color: green;'>Gross Total incl. of all Taxes</span></b>",
            "Payment recommended for release from Basic value & __% (A)",
            "Mobilization of advance Payment",
            "Payment Hold Basic value",
            "Recovery against Moblization advance -Basic",
            "Recovery against Moblization advance -Tax",
            "Retention amount from Basic",
            "Interest on the Mobilzation advance",
            "PF - Deductions",
            "Material Issued on Deduction Basis",
            "Recovery from Bills Towards Machinery Damage / Service Charges",
            "Deduction from Bills for Non-Compliance with Safety / Quality Standards",
            "Recovery of Material Loss from Agency Bills",
            "Deduction from Bills Towards Machinery Hire Charges",
            "Payment Hold - GST of Running Bills",
            "Payment Hold change of scope",
            "Payment Hold Price Esclation", "Payment Deductions Against Running Bills",
            "<b><span style='color: red;'>TOTAL BASIC DEDUCTIONS</span></b>",
            "Amount Release against Hold-up Amount",
            "Amount Release against Running Bill Balance Amount",
            "Amount Release against Material Hold Amount",
            "Amount Release against Service Hold Amount",
            "Amount Release against PF Hold Amount",
            "Amount Release against Compliance with Safety / Quality Standards",
            "Amount Release against Vendor Performance",
            "Amount Release against Change of scope",
            "Amount Release against GST Hold-up Amount",
            "Amount Release against Price Esclation",
            "<b><span style='color: green;'>Total Release</span></b>",
            "<b><span style='color: green;'>Net Amount</span></b>",
            "<b><span style='color: green;'>Net Payable Amount</span></b>"
        ];
        const sinos = ["A","B","C","D1","D2","D3","D","E","F1","F2","F3","F4","F","G1","G2","G","H","I","J","K1","K2","K3","K4","K5","K6","K7","K8","K9","K10","K11","K12","K13","K14","K15","K",
                       "L1","L2","L3","L4","L5","L6","L7","L8","L9","L10","L","M","N"];
        descs.forEach((d,i) => d && frm.add_child('custom_purchase_invoice_payment_abstract', {description:d, sino:sinos[i]}));
        frm.refresh_field('custom_purchase_invoice_payment_abstract');
     
        // Previous Bill Nos (unchanged)
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.get_previous_billno',
            args: { invoice: wo },
            async: false,
            callback: function (res) {
                if (!res || !res.message) return;
                res.message.forEach(b => {
                    if (b.name && b.name !== frm.doc.name) {
                        frm.add_child('custom_bill_creation_details', {
                            work_order_no: b.custom_work_order_list_invoice,
                            bill_no: b.name,
                            bill_amount: b.grand_total,
                            vendor_invoice_no: b.custom_vendor_invoice_no,
                            vendor_invoice_amount: b.custom_vendor_invoice_amount
                        });
                    }
                });
                frm.refresh_field('custom_bill_creation_details');
                
                // Calculate cumulative previous billed qty and amount from all previous bills
                const previous_bills = res.message || [];
                let qty_map = {};
                let amount_map = {};
                previous_bills.forEach(b => {
                    if (b.name && b.name !== frm.doc.name) {
                        frappe.call({
                            method: "frappe.client.get",
                            args: {
                                doctype: "Purchase Invoice",
                                name: b.name
                            },
                            async: false,
                            callback: function(r) {
                                if (r.message) {
                                    const prev_doc = r.message;
                                    prev_doc.items.forEach(it => {
                                        const code = it.item_code;
                                        if (!qty_map[code]) qty_map[code] = 0;
                                        qty_map[code] += flt(it.qty) || 0;
                                        if (!amount_map[code]) amount_map[code] = 0;
                                        amount_map[code] += flt(it.amount) || 0;
                                    });
                                }
                            }
                        });
                    }
                });
                // Apply the cumulative sums to the current form
                const meas = frm.doc.custom_pi || [];
                const abstracts = frm.doc.custom_invoice_abstract || [];
                meas.forEach(mea => {
                    const code = mea.service_code;
                    mea.previous_billed_qty = qty_map[code] || 0;
                });
                abstracts.forEach(abs => {
                    const code = abs.service_code;
                    abs.previous_qty = qty_map[code] || 0;
                });
                frm.refresh_field('items');
                frm.refresh_field('custom_pi');
                frm.refresh_field('custom_invoice_abstract');
                // Re-sync after previous billed qty is updated
                setTimeout(() => {
                    sync_measurement_to_abstract(frm);
                    update_total_current_bill_amount(frm);
                    update_total_previous_bill_amount(frm);
                }, 500);
            }
        });
    },
 
    // Other handlers unchanged...
    custom_project_code: function (frm) {
        if (frm.doc.custom_project_code && frm.doc.custom_order_type === "Service Request") {
            frm.call({
                method: "ect_infra_customizations.ect_infra_customizations.api.get_supplier",
                args: { project_code: frm.doc.custom_project_code },
                callback: r => r && r.message && frm.set_query("supplier", () => ({
                    filters: { custom_category_of_works: "Contractor", name: ['in', r.message] }
                }))
            });
        } else if (!frm.doc.custom_project_code) {
            frappe.msgprint(__("Please Select a Project Code"));
        }
    },
 
    supplier: function (frm) {
        if (frm.doc.supplier && frm.doc.custom_project_code) {
            frm.call({
                method: "ect_infra_customizations.ect_infra_customizations.api.get_workorderlist",
                args: { project_code: frm.doc.custom_project_code, supplier: frm.doc.supplier },
                async: false,
                callback: r => r && r.message && frm.set_query('custom_work_order_list_invoice', () => ({
                    filters: { custom_order_type: 'Service Request', name: ['in', r.message] }
                }))
            });
        }
    },
 
    custom_order_type: function (frm) {
        set_dynamic_naming_series(frm);
        set_fields(frm);
    },
 
    refresh: function (frm) {
        setTimeout(() => {
            frm.page.remove_inner_button('Payment', 'Create');
            frm.page.inner_toolbar.find('[data-label="Payment"]').closest('li').remove();
        }, 500);
        frm.set_query('supplier', () => ({ filters: { workflow_state: "Authorized" } }));
        frm.set_query("custom_project_code", () => ({ filters: { company: frm.doc.company } }));
        $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class="row-index sortable-handle col"]').css("pointer-events","none");
        set_dynamic_naming_series(frm);
        set_fields(frm);
     
        if (frm.doc.docstatus === 0) {
            frm.add_custom_button(__("Work Order"), function () {
                if (!frm.doc.custom_work_order_list_invoice) {
                    frappe.msgprint(__("Need To set the work Order Value"));
                    return;
                }
                let bill_amt = 0, basic_amt = 0;
                frm.doc.items.forEach(r => {
                    bill_amt += flt(r.custom_current_bill_amount);
                    basic_amt += flt(r.amount);
                });
                frm.set_value("custom_current_bill_amount", bill_amt);
                frm.set_value("custom_basic_amount", basic_amt);
                const abs = frm.doc.custom_purchase_invoice_payment_abstract;
                if (abs && abs[0]) frappe.model.set_value(abs[0].doctype, abs[0].name, "current_bill", bill_amt);
                frappe.call({
                    method: 'ect_infra_customizations.ect_infra_customizations.api.previous_payment_invoice',
                    args: { invoice: frm.doc.custom_work_order_list_invoice },
                    async: false,
                    callback: r => {
                        if (r && r.message) {
                            const prev = r.message;
                            const child = frm.doc.custom_purchase_invoice_payment_abstract;
                            prev.forEach((p,i) => {
                                if (child && child[i]) {
                                    child[i].previous_bill = p.total;
                                    if (child[i].current_bill) {
                                        child[i].total_value_upto_this_bill = flt(child[i].previous_bill) + flt(child[i].current_bill);
                                    }
                                }
                            });
                            frm.refresh_field('custom_purchase_invoice_payment_abstract');
                        }
                    }
                });
            });
        }
     
        if (frm.doc.docstatus === 1) {
            frm.add_custom_button(__("Sales Order"), function () {
                let d = new frappe.ui.Dialog({
                    title: __('Enter Customer details'),
                    fields: [{ label: __('Customer'), fieldname: 'customer', fieldtype: 'Link', options: 'Customer', reqd: 1 }],
                    size: 'small',
                    primary_action_label: __('Submit'),
                    primary_action: v => {
                        frappe.call({
                            method: "ect_infra_customizations.ect_infra_customizations.api.create_sales_order",
                            args: { doc: frm.doc, customer: v.customer },
                            async: false,
                            callback: r => r && r.message && change_route(frm, r.message.doctype, r.message.so_id)
                        });
                        d.hide();
                    }
                });
                d.show();
            }, __("Create")).addClass("btn-primary");
        }
     
        const wf = frm.doc.workflow_state;
        const map = { "Waiting For Approval":"set_Statebill","Rejected":"set_Rejectedbill","Resent":"set_Resentbill","Authorized":"set_Approvedbill" };
        if (map[wf]) {
            frappe.call({
                method: `ect_infra_customizations.ect_infra_customizations.api.${map[wf]}`,
                args: { docname: frm.doc.name },
                callback: () => {}
            });
        }
    },
 
    after_save: function (frm) {
        frm.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.create_billregister',
            args: { docname: frm.doc.name, creator: frm.doc.owner },
            async: false,
            callback: () => {}
        });
    },
 
    before_save: function (frm) {
        const abs = frm.doc.custom_purchase_invoice_payment_abstract;
        if (abs && abs.length > 8) frm.set_value("custom_vendor_invoice_amount", abs[8].current_bill);
        update_reference_items(frm);
    },
 
    before_submit: function () { measurement_list = []; }
});
// NEW: SYNC MEASUREMENT → ABSTRACT
function sync_measurement_to_abstract(frm) {
    const meas_rows = frm.doc.custom_pi || [];
    const abs_rows = frm.doc.custom_invoice_abstract || [];
    if (!meas_rows.length || !abs_rows.length) return;
    meas_rows.forEach((meas, i) => {
        const abs = abs_rows[i];
        if (!abs) return;
        frappe.model.set_value(abs.doctype, abs.name, "current_qty", flt(meas.current_billed_qty) || 0);
        frappe.model.set_value(abs.doctype, abs.name, "previous_qty", flt(meas.previous_billed_qty) || 0);
        frappe.model.set_value(abs.doctype, abs.name, "cumulative_qty", flt(meas.cumulative_billed_qty) || 0);
    });
    frm.refresh_field('custom_invoice_abstract');
    console.log("Synced Measurement → Invoice Abstract (Current/Previous/Cumulative Qty)");
}
// TOTAL CURRENT BILL AMOUNT (sum of current_amount)
function update_total_current_bill_amount(frm) {
    const rows = frm.doc.custom_invoice_abstract || [];
    let total = 0;
    rows.forEach(r => total += flt(r.current_amount) || 0);
    frm.set_value("custom_total_current_bill_amount", total);
    console.log(`Total Current Bill Amount = ${total}`);
    // ---- NEW: push the total into Payment Abstract (first row) ----
    const pay_rows = frm.doc.custom_purchase_invoice_payment_abstract || [];
    if (pay_rows[0]) {
        frappe.model.set_value(pay_rows[0].doctype, pay_rows[0].name, "current_bill", total);
        frm.refresh_field('custom_purchase_invoice_payment_abstract');
    }
}
// TOTAL PREVIOUS BILL AMOUNT (sum of previous_amount)
function update_total_previous_bill_amount(frm) {
    const rows = frm.doc.custom_invoice_abstract || [];
    let total = 0;
    rows.forEach(r => total += flt(r.previous_amount) || 0);
    frm.set_value("custom_total_previous_bill_amount", total);
    console.log(`Total Previous Bill Amount = ${total}`);
    const pay_rows = frm.doc.custom_purchase_invoice_payment_abstract || [];
    if (pay_rows[0]) {
        frappe.model.set_value(pay_rows[0].doctype, pay_rows[0].name, "previous_bill", total);
        frm.refresh_field('custom_purchase_invoice_payment_abstract');
    }
}
//frappe.ui.form.on('Purchase Invoice Measurement Entry', {
frappe.ui.form.on('PI', {
    // ✅ CORRECT: This targets the custom_pi child table fields
    nos: function(frm, cdt, cdn) {
        console.log("Nos changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    },
 
    length: function(frm, cdt, cdn) {
        console.log("Length changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    },
 
    breadth: function(frm, cdt, cdn) {
        console.log("Breadth changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    },
 
    depth: function(frm, cdt, cdn) {
        console.log("Depth changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    }
});
// MAIN CALCULATION + VALIDATION (TOTAL QTY vs WO QTY)
function calculate_measurement_qty(frm, cdt, cdn) {
    const row = locals[cdt][cdn];
    if (!row) return;
    console.log("=== MEASUREMENT CALCULATION START ===");
    console.log("Row Data:", row);
    // PREVENT OVER-WRITE WHILE USER IS TYPING 
    const enteredFields = ['nos', 'length', 'breadth', 'depth'];
    const anyEmpty = enteredFields.some(f => row[f] === '' || row[f] === null);
    if (anyEmpty) {
        return;
    }

    // ---- INPUT VALUES ----
    const nos = flt(row.nos) || 0;
    const length= flt(row.length) || 0;
    const breadth=flt(row.breadth) || 0;
    const depth = flt(row.depth) || 0;
    const previous_billed_qty = flt(row.previous_billed_qty) || 0;
    // ---- PROPOSED TOTAL QTY ----
    const proposed_total_qty = nos * length * breadth * depth;
    // ---- WORK ORDER QTY (from IOW Abstract) ----
    const idx = row.idx - 1; // 0-based index
    const abs_rows = frm.doc.custom_invoice_abstract || [];
    const abs_row = abs_rows[idx];
    if (!abs_row) {
        console.warn("No corresponding abstract row found");
        return;
    }
    const work_order_qty = flt(abs_row.wo_qty) || 0;
    // ---- VALIDATION: TOTAL QTY MUST NOT EXCEED WORK ORDER QTY ----
    if (proposed_total_qty > work_order_qty) {
        const msg = __("Total Qty exceeds the work order quantity.");
        // 1. Normal pop-up alert
        frappe.msgprint(msg);
        // 2. Persistent green indicator at the bottom of the page
        frappe.show_alert({
            message: msg,
            indicator: 'red'
        }, 8); // stays for 8 seconds (optional – set 0 for indefinite)
        console.log(`Validation failed: Proposed total_qty ${proposed_total_qty} > Work order qty ${work_order_qty}`);
        // Reset the field that triggered the calculation (keeps UI clean)
        const field = frappe.utils.get_field_name_from_event(cur_frm, cdt, cdn);
        if (field) {
            frappe.model.set_value(cdt, cdn, field, flt(row[field]) || 0);
        }
        return; // BLOCK FURTHER CALCULATION
    }
    // ---- UPDATE MEASUREMENT FIELDS ----
    frappe.model.set_value(cdt, cdn, "total_qty", proposed_total_qty);
    frappe.model.set_value(cdt, cdn, "current_billed_qty", proposed_total_qty);
    frappe.model.set_value(cdt, cdn, "cumulative_billed_qty", proposed_total_qty + previous_billed_qty);
    frm.refresh_field("custom_pi");
    console.log(`Updated Total Qty: ${proposed_total_qty} | Current: ${proposed_total_qty} | Cumulative: ${proposed_total_qty + previous_billed_qty}`);
    //sync_with_items_table(frm, row);
    // ---- Sync with Items (only this row) ----
    sync_single_measurement_to_items(frm, row);
    setTimeout(() => {
        sync_measurement_to_abstract(frm);
        update_total_current_bill_amount(frm);
        update_total_previous_bill_amount(frm);
    }, 100);
}

// NEW: Sync **only** the edited measurement row to Items table
function sync_single_measurement_to_items(frm, measurement_row) {
    const item_rows = frm.doc.items || [];
    const idx = measurement_row.idx - 1; // 0-based

    // Find original data from API response (stored in abstract)
    const abs_rows = frm.doc.custom_invoice_abstract || [];
    const abs_row = abs_rows[idx];
    if (!abs_row) return;

    // Get original item data from stored workorder_items
    const itm = frm.workorder_items ? frm.workorder_items[idx] : null;
    if (!itm) return;

    const rate = flt(abs_row.total_qty) || 0; // Basic rate
    const previous_billed_qty = flt(measurement_row.previous_billed_qty) || 0;
    const previous_billed_amount = previous_billed_qty * rate;

    // Try to reuse existing item row (same service_code)
    let item_row = item_rows.find(r => r.item_code === measurement_row.service_code);

    if (!item_row) {
        item_row = frm.add_child('items', {
            purchase_order: itm.name,
            item_code: itm.item_code,
            item_name: itm.item_code,
            custom_description: itm.description,
            uom: itm.uom,
            gst_hsn_code: itm.gst_hsn_code,
            rate: itm.rate,
            custom_request_type: itm.custom_request_type,
            custom_project_type: itm.custom_project_type,
            custom_boq_no: itm.custom_boq_no,
            custom_reference_doctype: itm.custom_reference_doctype,
            custom_cost_family_code: itm.custom_cost_family_code,
            custom_cost_package_code: itm.custom_cost_package_code,
            custom_cost_group_code: itm.custom_cost_group_code,
            custom_project_code: itm.custom_project_code,
            custom_cost_type: itm.custom_cost_type,
            custom_working_type: itm.custom_working_type,
            is_ineligible_for_itc: itm.is_ineligible_for_itc,
            image: itm.image,
            conversion_factor: itm.conversion_factor,
            stock_qty: itm.stock_qty,
            expense_account: itm.expense_account,
            price_list_rate: itm.price_list_rate,
            base_price_list_rate: itm.base_price_list_rate,
            margin_type: itm.margin_type,
            margin_rate_or_amount: itm.margin_rate_or_amount,
            rate_with_margin: itm.rate_with_margin,
            discount_percentage: itm.discount_percentage,
            discount_amount: itm.discount_amount,
            item_tax_template: itm.item_tax_template,
            gst_treatment: itm.gst_treatment,
            base_rate: itm.base_rate,
            base_amount: itm.base_amount,
            pricing_rules: itm.pricing_rules,
            qty: 0,
            custom_upto_previous_billed_qty: 0,
            custom_upto_previous_billed_amount: 0
        });
    }

    // Update qty & trigger calculations
    frappe.model.set_value(item_row.doctype, item_row.name, "qty", measurement_row.total_qty);

    // UPDATE PREVIOUS BILLED QTY & AMOUNT
    frappe.model.set_value(item_row.doctype, item_row.name, "custom_upto_previous_billed_qty", previous_billed_qty);
    frappe.model.set_value(item_row.doctype, item_row.name, "custom_upto_previous_billed_amount", previous_billed_amount);

    // Trigger full calculation
    calculate_item_row(frm, item_row.doctype, item_row.name);
    frm.refresh_field('items');
}

// NEW: INVOICE ABSTRACT CALCULATIONS (ALL THREE: WO, CUMULATIVE, CURRENT)
frappe.ui.form.on('IOW Abstract', {
    total_qty: function(frm, cdt, cdn) {
        console.log("Basic Rate (total_qty) changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
 
    wo_qty: function(frm, cdt, cdn) {
        console.log("WO Qty (wo_qty) changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
 
    current_qty: function(frm, cdt, cdn) {
        console.log("Current Qty changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
 
    cumulative_qty: function(frm, cdt, cdn) {
        console.log("Cumulative Qty changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
 
    previous_qty: function(frm, cdt, cdn) {
        console.log("Previous Qty changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
 
    gst: function(frm, cdt, cdn) {
        console.log("GST changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    form_render: function(frm, cdt, cdn) {
        setTimeout(() => {
            update_total_current_bill_amount(frm);
            update_total_previous_bill_amount(frm);
        }, 50);
    }
});
// Row add / remove handlers on the child table itself
frappe.ui.form.on('Purchase Invoice', {
    custom_invoice_abstract_add: function(frm) {
        update_total_current_bill_amount(frm);
        update_total_previous_bill_amount(frm);
    },
    custom_invoice_abstract_remove: function(frm) {
        update_total_current_bill_amount(frm);
        update_total_previous_bill_amount(frm);
    }
});
function calculate_abstract_row(frm, cdt, cdn) {
    const row = locals[cdt][cdn];
    if (!row) {
        console.warn("Row not found for calculation");
        return;
    }
    console.log("=== ABSTRACT CALCULATION START ===");
    console.log("Row Data:", row);
 
    // Get values safely
    const basic_rate = flt(row.total_qty) || 0; // Basic Rate (total_qty)
    const wo_qty = flt(row.wo_qty) || 0;
    const current_qty = flt(row.current_qty) || 0;
    const cumulative_qty = flt(row.cumulative_qty) || 0;
    const previous_qty = flt(row.previous_qty) || 0;
    const gst = flt(row.gst) || 0; // GST percentage (entered manually)
 
    // WO AMOUNT SECTION
    const wo_amount = basic_rate * wo_qty;
    frappe.model.set_value(cdt, cdn, "wo_amount", wo_amount);
    console.log(`WO Amount: ${basic_rate} × ${wo_qty} = ${wo_amount}`);
 
    const wo_gst_amount = wo_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "wo_gst_amount", wo_gst_amount);
    console.log(`WO GST Amount: ${wo_amount} × ${gst}% = ${wo_gst_amount}`);
 
    const wo_net_amount = wo_amount + wo_gst_amount;
    frappe.model.set_value(cdt, cdn, "wo_net_amount", wo_net_amount);
    console.log(`WO Net Amount: ${wo_amount} + ${wo_gst_amount} = ${wo_net_amount}`);
 
    // CUMULATIVE AMOUNT SECTION
    const cumulative_amount = basic_rate * cumulative_qty;
    frappe.model.set_value(cdt, cdn, "cumulative_amount", cumulative_amount);
    console.log(`Cumulative Amount: ${basic_rate} × ${cumulative_qty} = ${cumulative_amount}`);
 
    const cumulative_gst_amount = cumulative_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "cumulative_gst_amount", cumulative_gst_amount);
    console.log(`Cumulative GST Amount: ${cumulative_amount} × ${gst}% = ${cumulative_gst_amount}`);
 
    const cumulative_net_amount = cumulative_amount + cumulative_gst_amount;
    frappe.model.set_value(cdt, cdn, "cumulative_net_amount", cumulative_net_amount);
    console.log(`Cumulative Net Amount: ${cumulative_amount} + ${cumulative_gst_amount} = ${cumulative_net_amount}`);
 
    // PREVIOUS AMOUNT SECTION
    const previous_amount = basic_rate * previous_qty;
    frappe.model.set_value(cdt, cdn, "previous_amount", previous_amount);
    console.log(`Previous Amount: ${basic_rate} × ${previous_qty} = ${previous_amount}`);
 
    const previous_gst_amount = previous_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "previous_gst_amount", previous_gst_amount);
    console.log(`Previous GST Amount: ${previous_amount} × ${gst}% = ${previous_gst_amount}`);
 
    const previous_net_amount = previous_amount + previous_gst_amount;
    frappe.model.set_value(cdt, cdn, "previous_net_amount", previous_net_amount);
    console.log(`Previous Net Amount: ${previous_amount} + ${previous_gst_amount} = ${previous_net_amount}`);
 
    // CURRENT AMOUNT SECTION (NEW)
    const current_amount = basic_rate * current_qty;
    frappe.model.set_value(cdt, cdn, "current_amount", current_amount);
    console.log(`Current Amount: ${basic_rate} × ${current_qty} = ${current_amount}`);
 
    const current_gst_amount = current_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "current_gst_amount", current_gst_amount);
    console.log(`Current GST Amount: ${current_amount} × ${gst}% = ${current_gst_amount}`);
 
    const current_net_amount = current_amount + current_gst_amount;
    frappe.model.set_value(cdt, cdn, "current_net_amount", current_net_amount);
    console.log(`Current Net Amount: ${current_amount} + ${current_gst_amount} = ${current_net_amount}`);
 
    // Refresh custom_invoice_abstract table
    frm.refresh_field("custom_invoice_abstract");
    // Update total current bill amount after every row calculation
    update_total_current_bill_amount(frm);
    update_total_previous_bill_amount(frm);
    console.log("=== ABSTRACT CALCULATION END ===");
}
// HELPER FUNCTIONS (UNCHANGED)
function set_dynamic_naming_series(frm) {
    if (!frm.doc.custom_order_type) { frm.set_df_property('naming_series','hidden',1); return; }
    let s = '';
    switch(frm.doc.custom_order_type){
        case 'Service Request': s='{custom_company_letter}.-.{custom_bussiness_unit}.-.YYYY.-.SCBILL.-.{custom_job_code}.-.###';break;
        case 'Purchase Request': s='{custom_company_letter}.-.{custom_bussiness_unit}.-.YYYY.-.PCBILL.-.{custom_job_code}.-.###';break;
        case 'Asset Request': s='{custom_company_letter}.-.{custom_bussiness_unit}.-.YYYY.-.ACBILL.-.{custom_job_code}.-.###';break;
    }
    frm.set_df_property('naming_series','hidden',0);
    frm.set_df_property('naming_series','read_only',1);
    frm.set_value('naming_series',s);
}
function set_fields(frm){
    if(frm.doc.custom_order_type==='Asset Request'){
        frm.set_query("item_code","items",()=>({filters:{is_fixed_asset:1}}));
    }
    if(frm.doc.custom_order_type==="Purchase Request"){
        frm.set_query("item_code","items",()=>({filters:{is_stock_item:1}}));
    }
    if(frm.doc.custom_order_type==="Service Request"){
        $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class*="grid-add-row"]').hide();
        $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class*="grid-remove-rows"]').hide();
        frm.set_query("item_code","items",()=>({filters:{is_stock_item:0,is_fixed_asset:0}}));
        frm.set_query('supplier',()=>({filters:{custom_category_of_works:'Contractor'}}));
        frm.set_query('custom_work_order_list_invoice',()=>({filters:{custom_order_type:'Service Request'}}));
        frm.set_df_property('custom_pi', 'hidden', 0);
        frm.set_df_property('custom_purchase_invoice_payment_abstract', 'hidden', 0);
        frm.set_df_property('custom_bill_creation_details', 'hidden', 0);
        frm.set_df_property('custom_invoice_abstract', 'hidden', 0);
    } else {
        frm.set_df_property('custom_pi', 'hidden', 1);
        frm.set_df_property('custom_purchase_invoice_payment_abstract', 'hidden', 1);
        frm.set_df_property('custom_bill_creation_details', 'hidden', 1);
        frm.set_df_property('custom_invoice_abstract', 'hidden', 1);
    }
}
function update_reference_items(frm){
    if(!frm.doc.items?.length) return;
    const map={};
    frm.doc.items.forEach(i=>{
        const c=i.item_code;
        if(!map[c]) map[c]={item_code:c,item_name:i.item_name,qty:0,rate:i.rate,amount:0};
        map[c].qty = flt(map[c].qty)+flt(i.qty);
        map[c].amount = map[c].qty*flt(map[c].rate);
    });
    frm.clear_table('custom_reference_items');
    Object.values(map).forEach(r=>{
        const row=frm.add_child('custom_reference_items');
        row.item_code=r.item_code; row.item_name=r.item_name;
        row.qty=r.qty; row.rate=r.rate; row.amount=r.amount;
    });
    frm.refresh_field('custom_reference_items');
}
function calculate_item_row(frm, cdt, cdn) {
    const d = locals[cdt][cdn];
    if (!d) return;
    const amount = flt(d.qty) * flt(d.rate);
    frappe.model.set_value(cdt, cdn, 'amount', amount);
    const gstAmt = amount * flt(d.custom_gst || 0) / 100;
    frappe.model.set_value(cdt, cdn, 'custom_gst_amount', gstAmt);
    const totalVal = amount + gstAmt;
    frappe.model.set_value(cdt, cdn, 'custom_total_value', totalVal);
    frappe.model.set_value(cdt, cdn, 'custom_current_bill_qty', flt(d.qty));
    frappe.model.set_value(cdt, cdn, 'custom_current_bill_amount', totalVal);
    const prevQty = flt(d.custom_upto_previous_billed_qty || 0);
    const prevAmt = flt(d.custom_upto_previous_billed_amount || 0);
    frappe.model.set_value(cdt, cdn, 'custom_total_qty', flt(d.qty) + prevQty);
    frappe.model.set_value(cdt, cdn, 'custom_total_amount', totalVal + prevAmt);
}
// PURCHASE INVOICE ITEM HANDLERS (UNCHANGED)
frappe.ui.form.on('Purchase Invoice Item', {
    qty: function (frm, cdt, cdn) { calculate_item_row(frm, cdt, cdn); },
    rate: function (frm, cdt, cdn) { calculate_item_row(frm, cdt, cdn); },
    custom_gst: function (frm, cdt, cdn) { calculate_item_row(frm, cdt, cdn); },
    form_render: function (frm, cdt, cdn) {
        const ot = frm.doc.custom_order_type;
        const row = locals[cdt][cdn];
        const gridRow = cur_frm.fields_dict.items.grid.grid_rows[row.idx - 1];
        const serviceFields = [
            'custom_gst','custom_gst_amount','custom_total_value',
            'custom_current_bill_qty','custom_upto_previous_billed_qty',
            'custom_total_qty','custom_current_bill_amount',
            'custom_upto_previous_billed_amount','custom_total_amount',
            'custom_description'
        ];
        const hide = f => gridRow.docfields.find(df=>df.fieldname===f).hidden = 1;
        const show = f => gridRow.docfields.find(df=>df.fieldname===f).hidden = 0;
        if (ot === "Service Request") {
            serviceFields.forEach(show);
            ['custom_upto_previous_billed_qty','custom_upto_previous_billed_amount'].forEach(f => {
                const df = gridRow.docfields.find(d=>d.fieldname===f);
                if (df) df.read_only = 1;
            });
        } else {
            serviceFields.forEach(hide);
        }
        cur_frm.refresh_field('items');
    }
});

// PAYMENT ABSTRACT HANDLERS
frappe.ui.form.on('Purchase Invoice Payment Abstract', {
    current_bill: function (frm, cdt, cdn) {
        const child = locals[cdt][cdn];
        const prev = flt(child.previous_bill || 0);
        const cur  = flt(child.current_bill || 0);
        frappe.model.set_value(cdt, cdn, "total_value_upto_this_bill", prev + cur);

        // NEW: Automatically set select_type based on current_bill sign
        if (cur < 0) {
            frappe.model.set_value(cdt, cdn, "select_type", "Deduction");
        } else {
            frappe.model.set_value(cdt, cdn, "select_type", "Addition");
        }

        _recalculate_payment_groups(frm, child.idx);

        if (child.idx === 3) {
            _update_row18_from_c(frm);
            _update_row21_from_row3(frm);
            _update_row23_retention(frm);
        }

        if ([3, 18].includes(child.idx)) {
            _update_row20_current(frm);
        }

        // Update Row 35 if any row 20–34 changes
        if (child.idx >= 20 && child.idx <= 34) {
            _update_row35_total_deductions(frm);
        }

        // Update Row 46 if any row 36–45 changes
        if (child.idx >= 36 && child.idx <= 45) {
            _update_row46_total_release(frm);
        }
    },

    previous_bill: function (frm, cdt, cdn) {
        const child = locals[cdt][cdn];
        const prev = flt(child.previous_bill || 0);
        const cur  = flt(child.current_bill || 0);
        frappe.model.set_value(cdt, cdn, "total_value_upto_this_bill", prev + cur);
        _recalculate_payment_groups(frm, child.idx);

        if (child.idx >= 20 && child.idx <= 34) {
            _update_row35_total_deductions(frm);
        }

        if (child.idx >= 36 && child.idx <= 45) {
            _update_row46_total_release(frm);
        }
    },

    per: function (frm, cdt, cdn) {
        const child = locals[cdt][cdn];
        const pct = flt(child.per);
        const rows = frm.doc.custom_purchase_invoice_payment_abstract;
        const baseRow = rows[6];
        const baseVal = flt(baseRow ? baseRow.current_bill : 0);
        const setCur = v => frappe.model.set_value(cdt, cdn, "current_bill", v);
        const idx = child.idx;

        if ([4,5,6].includes(idx)) setCur(baseVal * pct / 100);
        if (idx === 9) {
            const rowC = rows[2];
            setCur(-flt(rowC ? rowC.current_bill : 0) * pct / 100);
        }
        if (idx === 10) setCur(flt(rows[0] ? rows[0].current_bill : 0) * pct / 100);
        if (idx === 11) setCur(-baseVal * pct / 100);
        if (idx === 12) setCur(pct * flt(frm.doc.custom_basic_amount) / 100);

        if (idx === 18) {
            _update_row18_from_c(frm);
            _update_row20_percentage(frm);
        }

        if (idx === 21) {
            _update_row21_from_row3(frm);
        }

        if ([3, 18, 21].includes(idx)) {
            _update_row20_current(frm);
        }

        if (idx >= 20 && idx <= 34) {
            _update_row35_total_deductions(frm);
        }

        if (idx >= 36 && idx <= 45) {
            _update_row46_total_release(frm);
        }

        if ([9,10,11,12].includes(idx)) _recalculate_payment_groups(frm, idx);
    }
});

// Row 18: % of Row C
function _update_row18_from_c(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 18) return;
    const rowC = rows[2];
    const rowI = rows[17];
    const cCur = flt(rowC ? rowC.current_bill : 0);
    const pct = flt(rowI ? rowI.per : 0);
    const newCur = cCur * pct / 100;
    frappe.model.set_value(rowI.doctype, rowI.name, "current_bill", newCur);
}

// Row 20: 100% - Row 18 %
function _update_row20_percentage(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 20) return;
    const rowI = rows[17];
    const row20 = rows[19];
    const iPct = flt(rowI ? rowI.per : 0);
    const newPct = 100 - iPct;
    frappe.model.set_value(row20.doctype, row20.name, "per", newPct);
}

// Row 20: -(C - I)
function _update_row20_current(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 20) return;
    const rowC = rows[2];
    const rowI = rows[17];
    const row20 = rows[19];
    const cCur = flt(rowC ? rowC.current_bill : 0);
    const iCur = flt(rowI ? rowI.current_bill : 0);
    const newCur = -(cCur - iCur);
    frappe.model.set_value(row20.doctype, row20.name, "current_bill", newCur);
    const prev = flt(row20.previous_bill || 0);
    frappe.model.set_value(row20.doctype, row20.name, "total_value_upto_this_bill", newCur + prev);
}

// Row 21: - (Row 3 × per%)
function _update_row21_from_row3(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 21) return;
    const row3 = rows[2];
    const row21 = rows[20];
    const base = flt(row3 ? row3.current_bill : 0);
    const pct = flt(row21 ? row21.per : 0);
    const newCur = - (base * pct / 100);
    frappe.model.set_value(row21.doctype, row21.name, "current_bill", newCur);
    const prev = flt(row21.previous_bill || 0);
    frappe.model.set_value(row21.doctype, row21.name, "total_value_upto_this_bill", newCur + prev);
}

// Row 23: - (Row 3 × 5%)
function _update_row23_retention(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 23) return;
    const row3 = rows[2];
    const row23 = rows[22];
    const base = flt(row3 ? row3.current_bill : 0);
    const newCur = - (base * 5 / 100);
    frappe.model.set_value(row23.doctype, row23.name, "current_bill", newCur);
    const prev = flt(row23.previous_bill || 0);
    frappe.model.set_value(row23.doctype, row23.name, "total_value_upto_this_bill", newCur + prev);
}

// Row 35 – Total Basic Deductions = Sum(Rows 20 to 34)
function _update_row35_total_deductions(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 35) return;

    let curSum = 0, prevSum = 0, totSum = 0;
    for (let i = 19; i <= 33; i++) {  // idx 20 to 34 → 0-based 19 to 33
        const r = rows[i];
        if (r) {
            curSum += flt(r.current_bill || 0);
            prevSum += flt(r.previous_bill || 0);
            totSum += flt(r.total_value_upto_this_bill || 0);
        }
    }

    const row35 = rows[34]; // idx = 35
    if (row35) {
        frappe.model.set_value(row35.doctype, row35.name, "current_bill", curSum);
        frappe.model.set_value(row35.doctype, row35.name, "previous_bill", prevSum);
        frappe.model.set_value(row35.doctype, row35.name, "total_value_upto_this_bill", totSum);
    }
}

// NEW: Row 46 – Total Release = Sum(Rows 36 to 45)
function _update_row46_total_release(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 46) return;

    let curSum = 0, prevSum = 0, totSum = 0;
    for (let i = 35; i <= 44; i++) {  // idx 36 to 45 → 0-based 35 to 44
        const r = rows[i];
        if (r) {
            curSum += flt(r.current_bill || 0);
            prevSum += flt(r.previous_bill || 0);
            totSum += flt(r.total_value_upto_this_bill || 0);
        }
    }

    const row46 = rows[45]; // idx = 46
    if (row46) {
        frappe.model.set_value(row46.doctype, row46.name, "current_bill", curSum);
        frappe.model.set_value(row46.doctype, row46.name, "previous_bill", prevSum);
        frappe.model.set_value(row46.doctype, row46.name, "total_value_upto_this_bill", totSum);
    }
}

// RECALCULATE GROUPS
function _recalculate_payment_groups(frm, changedIdx) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    const updateGroup = (srcIdxs, tgtIdx) => {
        let curSum = 0, prevSum = 0, totSum = 0;
        srcIdxs.forEach(i => {
            const r = rows[i];
            curSum += flt(r.current_bill || 0);
            prevSum += flt(r.previous_bill || 0);
            totSum += flt(r.total_value_upto_this_bill || 0);
        });
        const tgt = rows[tgtIdx];
        if (tgt) {
            frappe.model.set_value(tgt.doctype, tgt.name, "current_bill", curSum);
            frappe.model.set_value(tgt.doctype, tgt.name, "previous_bill", prevSum);
            frappe.model.set_value(tgt.doctype, tgt.name, "total_value_upto_this_bill", totSum);
        }
    };

    if ([1,2].includes(changedIdx)) updateGroup([0,1], 2);
    if ([4,5,6].includes(changedIdx)) updateGroup([3,4,5], 6);
    if ([3,7].includes(changedIdx)) updateGroup([2,6], 7);
    if ([9,10,11,12].includes(changedIdx)) updateGroup([8,9,10,11], 12);
    if ([14,15].includes(changedIdx)) updateGroup([13,14], 15);
    if ([8,13,16].includes(changedIdx)) updateGroup([7,12,15], 16);
    if ([18,19,20,21].includes(changedIdx)) updateGroup([17,18,19,20], 21);
    if ([24,25,26].includes(changedIdx)) updateGroup([23,24,25], 26);
    if ([28,29].includes(changedIdx)) updateGroup([27,28], 29);
    if ([31,32].includes(changedIdx)) updateGroup([30,31], 32);
    if ([37].includes(changedIdx)) updateGroup([36], 38);
    if ([17,22,27,30,33,34,31,39].includes(changedIdx)) updateGroup([16,21,26,29,32,33,30,38], 39);

    // Row 35 & Row 46 handled separately
    frm.refresh_field('custom_purchase_invoice_payment_abstract');
}

function change_route(frm, doctype, docname){ frappe.set_route("Form", doctype, docname); }
*/

// 15-11-25 General Abstract table values hardcoded backup code
/*
var measurement_list = [];
frappe.ui.form.on('Purchase Invoice', {
    custom_work_order_list_invoice: function (frm) {
        // CLEAR ALL RELEVANT CHILD TABLES
        [
            'items',
            'custom_purchase_invoice_payment_abstract',
            'custom_bill_creation_details',
            'custom_pi', // Measurement Entry
            'custom_invoice_abstract' // Invoice Abstract
        ].forEach(t => {
            frm.clear_table(t);
            frm.refresh_field(t);
        });
    
        if (!frm.doc.custom_work_order_list_invoice) return;
        const wo = frm.doc.custom_work_order_list_invoice;
    
        // Work Order Value
        frm.call({
            method: "ect_infra_customizations.ect_infra_customizations.api.work_order_value",
            args: { work_order: wo },
            callback: r => r && r.message && frm.set_value("custom_work_order_value", r.message)
        });
    
        // Items + Measurement Entry + Invoice Abstract
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.get_workorder_item',
            args: { invoice: wo },
            async: false,
            callback: function (res) {
                if (!res || !res.message) return;
            
                console.log("Items received from API:", res.message);
                // Store the workorder items for later use in sync
                frm.workorder_items = res.message;
            
                res.message.forEach((itm, index) => {
                    console.log(`\n--- Processing Item ${index + 1} ---`);
                    console.log("Raw Item Data:", itm);
                    const pi_row = frm.add_child('custom_pi', {
                        service_code: itm.item_code,
                        description: itm.description,
                        uom: itm.uom,
                        nos: '',
                        breadth: '',
                        length: '',
                        depth: '',
                        total_qty: '',
                        current_billed_qty: '',
                        previous_billed_qty: 0,
                        cumulative_billed_qty: ''
                    });
                
                    console.log("Measurement Row Added:", pi_row);
                    // Invoice Abstract Row (custom_invoice_abstract) - SIMILAR FIELD NAMES
                    console.log("Adding to 'custom_invoice_abstract' child table...");
                    const abstract_row = frm.add_child('custom_invoice_abstract', {
                        service_code: itm.item_code,
                        description: itm.description,
                        uom: itm.uom,
                        total_qty: itm.rate,
                        sac_code: itm.gst_hsn_code,
                        wo_qty: itm.qty,
                        previous_qty: 0 // Set to 0 initially
                    });
                
                    console.log("Invoice Abstract Row Added:", abstract_row);
                });
            
                //frm.refresh_field('items');
                frm.refresh_field('custom_pi');
                frm.refresh_field('custom_invoice_abstract');
                //Sync measurement to abstract + calculate total current bill amount
                setTimeout(() => {
                    sync_measurement_to_abstract(frm);
                    update_total_current_bill_amount(frm);
                    update_total_previous_bill_amount(frm);
                }, 500);
            }
        });
        // Payment Abstract (unchanged)
        const descs = [
            "The Estimated amount For the Work Executed",
            "Amount reflecting adjusment in Price (For Price Esclation)",
            "<b><span style='color: green;'>The Total Value Of work Executed after adjusting the Price esclation</span></b>",
            "SGST","CGST","IGST",
            "<b><span style='color: green;'>TAX VALUE</span></b>",
            "<b><span style='color: green;'>TOTAL Value of Work Executed (Including GST)</span></b>",
            "TDS","Professional Charges","Cess","Other Taxes",
            "<b><span style='color: red;'>TOTAL STATUARY DEDUCTIONS</span></b>",
            "TCS","Other Taxes",
            "<b><span style='color: green;'>TOTAL OTHER TAXES</span></b>",
            "<b><span style='color: green;'>Gross Total incl. of all Taxes</span></b>",
            "Payment recommended for release from Basic value & __% (A)",
            "Mobilization of advance Payment",
            "Payment Hold Basic value",
            "Recovery against Moblization advance -Basic",
            "Recovery against Moblization advance -Tax",
            "Retention amount from Basic",
            "Interest on the Mobilzation advance",
            "PF - Deductions",
            "Material Issued on Deduction Basis",
            "Recovery from Bills Towards Machinery Damage / Service Charges",
            "Deduction from Bills for Non-Compliance with Safety / Quality Standards",
            "Recovery of Material Loss from Agency Bills",
            "Deduction from Bills Towards Machinery Hire Charges",
            "Payment Hold - GST of Running Bills",
            "Payment Hold change of scope",
            "Payment Hold Price Esclation", "Payment Deductions Against Running Bills",
            "<b><span style='color: red;'>TOTAL BASIC DEDUCTIONS</span></b>",
            "Amount Release against Hold-up Amount",
            "Amount Release against Running Bill Balance Amount",
            "Amount Release against Material Hold Amount",
            "Amount Release against Service Hold Amount",
            "Amount Release against PF Hold Amount",
            "Amount Release against Compliance with Safety / Quality Standards",
            "Amount Release against Vendor Performance",
            "Amount Release against Change of scope",
            "Amount Release against GST Hold-up Amount",
            "Amount Release against Price Esclation",
            "<b><span style='color: green;'>Total Release</span></b>",
            "<b><span style='color: green;'>Net Amount</span></b>",
            "<b><span style='color: green;'>Net Payable Amount</span></b>"
        ];
        const sinos = ["A","B","C","D1","D2","D3","D","E","F1","F2","F3","F4","F","G1","G2","G","H","I","J","K1","K2","K3","K4","K5","K6","K7","K8","K9","K10","K11","K12","K13","K14","K15","K",
                       "L1","L2","L3","L4","L5","L6","L7","L8","L9","L10","L","M","N"];
        descs.forEach((d,i) => d && frm.add_child('custom_purchase_invoice_payment_abstract', {description:d, sino:sinos[i]}));
        frm.refresh_field('custom_purchase_invoice_payment_abstract');
    
        // Previous Bill Nos (unchanged)
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.get_previous_billno',
            args: { invoice: wo },
            async: false,
            callback: function (res) {
                if (!res || !res.message) return;
                res.message.forEach(b => {
                    if (b.name && b.name !== frm.doc.name) {
                        frm.add_child('custom_bill_creation_details', {
                            work_order_no: b.custom_work_order_list_invoice,
                            bill_no: b.name,
                            bill_amount: b.grand_total,
                            vendor_invoice_no: b.custom_vendor_invoice_no,
                            vendor_invoice_amount: b.custom_vendor_invoice_amount
                        });
                    }
                });
                frm.refresh_field('custom_bill_creation_details');
                // Calculate cumulative previous billed qty and amount from all previous bills
                const previous_bills = res.message || [];
                let qty_map = {};
                let amount_map = {};
                previous_bills.forEach(b => {
                    if (b.name && b.name !== frm.doc.name) {
                        frappe.call({
                            method: "frappe.client.get",
                            args: {
                                doctype: "Purchase Invoice",
                                name: b.name
                            },
                            async: false,
                            callback: function(r) {
                                if (r.message) {
                                    const prev_doc = r.message;
                                    prev_doc.items.forEach(it => {
                                        const code = it.item_code;
                                        if (!qty_map[code]) qty_map[code] = 0;
                                        qty_map[code] += flt(it.qty) || 0;
                                        if (!amount_map[code]) amount_map[code] = 0;
                                        amount_map[code] += flt(it.amount) || 0;
                                    });
                                }
                            }
                        });
                        // NEW: Fetch corresponding Payment Entry details
                        frappe.call({
                            method: "frappe.client.get_list",
                            args: {
                                doctype: "Payment Entry",
                                filters: [
                                    ["Payment Entry Reference", "reference_doctype", "=", "Purchase Invoice"],
                                    ["Payment Entry Reference", "reference_name", "=", b.name]
                                ],
                                fields: ["name", "total_allocated_amount", "reference_no", "reference_date"],
                                limit: 1  // Assuming one primary Payment Entry per bill; adjust if multiple
                            },
                            async: false,
                            callback: function(pe_r) {
                                if (pe_r.message && pe_r.message.length > 0) {
                                    const pe = pe_r.message[0];
                                    // Find the corresponding row in custom_bill_creation_details
                                    const details = frm.doc.custom_bill_creation_details || [];
                                    const detail_row = details.find(d => d.bill_no === b.name);
                                    if (detail_row) {
                                        frappe.model.set_value(detail_row.doctype, detail_row.name, "total_allocated_amount_inr", flt(pe.total_allocated_amount) || 0);
                                        frappe.model.set_value(detail_row.doctype, detail_row.name, "cheque_reference_no", pe.reference_no || '');
                                        frappe.model.set_value(detail_row.doctype, detail_row.name, "cheque_reference_date", pe.reference_date || '');
                                    }
                                }
                            }
                        });
                    }
                });
                // Apply the cumulative sums to the current form
                const meas = frm.doc.custom_pi || [];
                const abstracts = frm.doc.custom_invoice_abstract || [];
                meas.forEach(mea => {
                    const code = mea.service_code;
                    mea.previous_billed_qty = qty_map[code] || 0;
                });
                abstracts.forEach(abs => {
                    const code = abs.service_code;
                    abs.previous_qty = qty_map[code] || 0;
                });
                frm.refresh_field('items');
                frm.refresh_field('custom_pi');
                frm.refresh_field('custom_invoice_abstract');
                frm.refresh_field('custom_bill_creation_details');  // Refresh after setting payment details
                // Re-sync after previous billed qty is updated
                setTimeout(() => {
                    sync_measurement_to_abstract(frm);
                    update_total_current_bill_amount(frm);
                    update_total_previous_bill_amount(frm);
                }, 500);
            }
        });
    },
    // Other handlers unchanged...
    custom_project_code: function (frm) {
        if (frm.doc.custom_project_code && frm.doc.custom_order_type === "Service Request") {
            frm.call({
                method: "ect_infra_customizations.ect_infra_customizations.api.get_supplier",
                args: { project_code: frm.doc.custom_project_code },
                callback: r => r && r.message && frm.set_query("supplier", () => ({
                    filters: { custom_category_of_works: "Contractor", name: ['in', r.message] }
                }))
            });
        } else if (!frm.doc.custom_project_code) {
            frappe.msgprint(__("Please Select a Project Code"));
        }
    },
    supplier: function (frm) {
        if (frm.doc.supplier && frm.doc.custom_project_code) {
            frm.call({
                method: "ect_infra_customizations.ect_infra_customizations.api.get_workorderlist",
                args: { project_code: frm.doc.custom_project_code, supplier: frm.doc.supplier },
                async: false,
                callback: r => r && r.message && frm.set_query('custom_work_order_list_invoice', () => ({
                    filters: { custom_order_type: 'Service Request', name: ['in', r.message] }
                }))
            });
        }
    },
    custom_order_type: function (frm) {
        set_dynamic_naming_series(frm);
        set_fields(frm);
    },
    refresh: function (frm) {
        setTimeout(() => {
            frm.page.remove_inner_button('Payment', 'Create');
            frm.page.inner_toolbar.find('[data-label="Payment"]').closest('li').remove();
        }, 500);
        frm.set_query('supplier', () => ({ filters: { workflow_state: "Authorized" } }));
        frm.set_query("custom_project_code", () => ({ filters: { company: frm.doc.company } }));
        $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class="row-index sortable-handle col"]').css("pointer-events","none");
        set_dynamic_naming_series(frm);
        set_fields(frm);
    
        if (frm.doc.docstatus === 0) {
            frm.add_custom_button(__("Work Order"), function () {
                if (!frm.doc.custom_work_order_list_invoice) {
                    frappe.msgprint(__("Need To set the work Order Value"));
                    return;
                }
                let bill_amt = 0, basic_amt = 0;
                frm.doc.items.forEach(r => {
                    bill_amt += flt(r.custom_current_bill_amount);
                    basic_amt += flt(r.amount);
                });
                frm.set_value("custom_current_bill_amount", bill_amt);
                frm.set_value("custom_basic_amount", basic_amt);
                const abs = frm.doc.custom_purchase_invoice_payment_abstract;
                if (abs && abs[0]) frappe.model.set_value(abs[0].doctype, abs[0].name, "current_bill", bill_amt);
                frappe.call({
                    method: 'ect_infra_customizations.ect_infra_customizations.api.previous_payment_invoice',
                    args: { invoice: frm.doc.custom_work_order_list_invoice },
                    async: false,
                    callback: r => {
                        if (r && r.message) {
                            const prev = r.message;
                            const child = frm.doc.custom_purchase_invoice_payment_abstract;
                            prev.forEach((p,i) => {
                                if (child && child[i]) {
                                    child[i].previous_bill = p.total;
                                    if (child[i].current_bill) {
                                        child[i].total_value_upto_this_bill = flt(child[i].previous_bill) + flt(child[i].current_bill);
                                    }
                                }
                            });
                            frm.refresh_field('custom_purchase_invoice_payment_abstract');
                        }
                    }
                });
            });
        }
    
        if (frm.doc.docstatus === 1) {
            frm.add_custom_button(__("Sales Order"), function () {
                let d = new frappe.ui.Dialog({
                    title: __('Enter Customer details'),
                    fields: [{ label: __('Customer'), fieldname: 'customer', fieldtype: 'Link', options: 'Customer', reqd: 1 }],
                    size: 'small',
                    primary_action_label: __('Submit'),
                    primary_action: v => {
                        frappe.call({
                            method: "ect_infra_customizations.ect_infra_customizations.api.create_sales_order",
                            args: { doc: frm.doc, customer: v.customer },
                            async: false,
                            callback: r => r && r.message && change_route(frm, r.message.doctype, r.message.so_id)
                        });
                        d.hide();
                    }
                });
                d.show();
            }, __("Create")).addClass("btn-primary");
        }
    
        const wf = frm.doc.workflow_state;
        const map = { "Waiting For Approval":"set_Statebill","Rejected":"set_Rejectedbill","Resent":"set_Resentbill","Authorized":"set_Approvedbill" };
        if (map[wf]) {
            frappe.call({
                method: `ect_infra_customizations.ect_infra_customizations.api.${map[wf]}`,
                args: { docname: frm.doc.name },
                callback: () => {}
            });
        }
    },
    after_save: function (frm) {
        frm.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.create_billregister',
            args: { docname: frm.doc.name, creator: frm.doc.owner },
            async: false,
            callback: () => {}
        });
    },
    before_save: function (frm) {
        const abs = frm.doc.custom_purchase_invoice_payment_abstract;
        if (abs && abs.length > 8) frm.set_value("custom_vendor_invoice_amount", abs[8].current_bill);
        update_reference_items(frm);
    },
    before_submit: function () { measurement_list = []; }
});
// NEW: SYNC MEASUREMENT → ABSTRACT
function sync_measurement_to_abstract(frm) {
    const meas_rows = frm.doc.custom_pi || [];
    const abs_rows = frm.doc.custom_invoice_abstract || [];
    if (!meas_rows.length || !abs_rows.length) return;
    meas_rows.forEach((meas, i) => {
        const abs = abs_rows[i];
        if (!abs) return;
        frappe.model.set_value(abs.doctype, abs.name, "current_qty", flt(meas.current_billed_qty) || 0);
        frappe.model.set_value(abs.doctype, abs.name, "previous_qty", flt(meas.previous_billed_qty) || 0);
        frappe.model.set_value(abs.doctype, abs.name, "cumulative_qty", flt(meas.cumulative_billed_qty) || 0);
    });
    frm.refresh_field('custom_invoice_abstract');
    console.log("Synced Measurement → Invoice Abstract (Current/Previous/Cumulative Qty)");
}
// TOTAL CURRENT BILL AMOUNT (sum of current_amount)
function update_total_current_bill_amount(frm) {
    const rows = frm.doc.custom_invoice_abstract || [];
    let total = 0;
    rows.forEach(r => total += flt(r.current_amount) || 0);
    frm.set_value("custom_total_current_bill_amount", total);
    console.log(`Total Current Bill Amount = ${total}`);
    // ---- NEW: push the total into Payment Abstract (first row) ----
    const pay_rows = frm.doc.custom_purchase_invoice_payment_abstract || [];
    if (pay_rows[0]) {
        frappe.model.set_value(pay_rows[0].doctype, pay_rows[0].name, "current_bill", total);
        frm.refresh_field('custom_purchase_invoice_payment_abstract');
    }
}
// TOTAL PREVIOUS BILL AMOUNT (sum of previous_amount)
function update_total_previous_bill_amount(frm) {
    const rows = frm.doc.custom_invoice_abstract || [];
    let total = 0;
    rows.forEach(r => total += flt(r.previous_amount) || 0);
    frm.set_value("custom_total_previous_bill_amount", total);
    console.log(`Total Previous Bill Amount = ${total}`);
    const pay_rows = frm.doc.custom_purchase_invoice_payment_abstract || [];
    if (pay_rows[0]) {
        frappe.model.set_value(pay_rows[0].doctype, pay_rows[0].name, "previous_bill", total);
        frm.refresh_field('custom_purchase_invoice_payment_abstract');
    }
}
//frappe.ui.form.on('Purchase Invoice Measurement Entry', {
frappe.ui.form.on('PI', {
    // ✅ CORRECT: This targets the custom_pi child table fields
    nos: function(frm, cdt, cdn) {
        console.log("Nos changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    },
    length: function(frm, cdt, cdn) {
        console.log("Length changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    },
    breadth: function(frm, cdt, cdn) {
        console.log("Breadth changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    },
    depth: function(frm, cdt, cdn) {
        console.log("Depth changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    }
});
// MAIN CALCULATION + VALIDATION (TOTAL QTY vs WO QTY)
function calculate_measurement_qty(frm, cdt, cdn) {
    const row = locals[cdt][cdn];
    if (!row) return;
    console.log("=== MEASUREMENT CALCULATION START ===");
    console.log("Row Data:", row);
    // ---- PREVENT OVER-WRITE WHILE USER IS TYPING 
    const enteredFields = ['nos', 'length', 'breadth', 'depth'];
    const anyEmpty = enteredFields.some(f => row[f] === '' || row[f] === null);
    if (anyEmpty) {
        //  At least one dimension is still blank → user is entering data.
        //    Do NOT calculate yet – just exit. 
        return;
    }
    // ---- INPUT VALUES ----
    const nos = flt(row.nos) || 0;
    const length= flt(row.length) || 0;
    const breadth=flt(row.breadth) || 0;
    const depth = flt(row.depth) || 0;
    const previous_billed_qty = flt(row.previous_billed_qty) || 0;
    // ---- PROPOSED TOTAL QTY ----
    const proposed_total_qty = nos * length * breadth * depth;
    // ---- WORK ORDER QTY (from IOW Abstract) ----
    const idx = row.idx - 1; // 0-based index
    const abs_rows = frm.doc.custom_invoice_abstract || [];
    const abs_row = abs_rows[idx];
    if (!abs_row) {
        console.warn("No corresponding abstract row found");
        return;
    }
    const work_order_qty = flt(abs_row.wo_qty) || 0;
    // ---- VALIDATION: TOTAL QTY MUST NOT EXCEED WORK ORDER QTY ----
    if (proposed_total_qty > work_order_qty) {
        const msg = __("Total Qty exceeds the work order quantity.");
        // 1. Normal pop-up alert
        frappe.msgprint(msg);
        // 2. Persistent green indicator at the bottom of the page
        frappe.show_alert({
            message: msg,
            indicator: 'red'
        }, 8); // stays for 8 seconds (optional – set 0 for indefinite)
        console.log(`Validation failed: Proposed total_qty ${proposed_total_qty} > Work order qty ${work_order_qty}`);
        // Reset the field that triggered the calculation (keeps UI clean)
        const field = frappe.utils.get_field_name_from_event(cur_frm, cdt, cdn);
        if (field) {
            frappe.model.set_value(cdt, cdn, field, flt(row[field]) || 0);
        }
        return; // BLOCK FURTHER CALCULATION
    }
    // ---- UPDATE MEASUREMENT FIELDS ----
    frappe.model.set_value(cdt, cdn, "total_qty", proposed_total_qty);
    frappe.model.set_value(cdt, cdn, "current_billed_qty", proposed_total_qty);
    frappe.model.set_value(cdt, cdn, "cumulative_billed_qty", proposed_total_qty + previous_billed_qty);
    frm.refresh_field("custom_pi");
    console.log(`Updated Total Qty: ${proposed_total_qty} | Current: ${proposed_total_qty} | Cumulative: ${proposed_total_qty + previous_billed_qty}`);
    //sync_with_items_table(frm, row);
    // ---- Sync with Items (only this row) ----
    sync_single_measurement_to_items(frm, row);
    setTimeout(() => {
        sync_measurement_to_abstract(frm);
        update_total_current_bill_amount(frm);
        update_total_previous_bill_amount(frm);
    }, 100);
}
// NEW: Sync **only** the edited measurement row to Items table
function sync_single_measurement_to_items(frm, measurement_row) {
    const item_rows = frm.doc.items || [];
    const idx = measurement_row.idx - 1; // 0-based
    // Find original data from API response (stored in abstract)
    const abs_rows = frm.doc.custom_invoice_abstract || [];
    const abs_row = abs_rows[idx];
    if (!abs_row) return;
    // Get original item data from stored workorder_items
    const itm = frm.workorder_items ? frm.workorder_items[idx] : null;
    if (!itm) return;
    const rate = flt(abs_row.total_qty) || 0; // Basic rate
    const previous_billed_qty = flt(measurement_row.previous_billed_qty) || 0;
    const previous_billed_amount = previous_billed_qty * rate;
    // Try to reuse existing item row (same service_code)
    let item_row = item_rows.find(r => r.item_code === measurement_row.service_code);
    if (!item_row) {
        item_row = frm.add_child('items', {
            purchase_order: itm.name,
            item_code: itm.item_code,
            item_name: itm.item_code,
            custom_description: itm.description,
            uom: itm.uom,
            gst_hsn_code: itm.gst_hsn_code,
            rate: itm.rate,
            custom_request_type: itm.custom_request_type,
            custom_project_type: itm.custom_project_type,
            custom_boq_no: itm.custom_boq_no,
            custom_reference_doctype: itm.custom_reference_doctype,
            custom_cost_family_code: itm.custom_cost_family_code,
            custom_cost_package_code: itm.custom_cost_package_code,
            custom_cost_group_code: itm.custom_cost_group_code,
            custom_project_code: itm.custom_project_code,
            custom_cost_type: itm.custom_cost_type,
            custom_working_type: itm.custom_working_type,
            is_ineligible_for_itc: itm.is_ineligible_for_itc,
            image: itm.image,
            conversion_factor: itm.conversion_factor,
            stock_qty: itm.stock_qty,
            expense_account: itm.expense_account,
            price_list_rate: itm.price_list_rate,
            base_price_list_rate: itm.base_price_list_rate,
            margin_type: itm.margin_type,
            margin_rate_or_amount: itm.margin_rate_or_amount,
            rate_with_margin: itm.rate_with_margin,
            discount_percentage: itm.discount_percentage,
            discount_amount: itm.discount_amount,
            item_tax_template: itm.item_tax_template,
            gst_treatment: itm.gst_treatment,
            base_rate: itm.base_rate,
            base_amount: itm.base_amount,
            pricing_rules: itm.pricing_rules,
            qty: 0,
            custom_upto_previous_billed_qty: 0,
            custom_upto_previous_billed_amount: 0
        });
    }
    // Update qty & trigger calculations
    frappe.model.set_value(item_row.doctype, item_row.name, "qty", measurement_row.total_qty);
    // UPDATE PREVIOUS BILLED QTY & AMOUNT
    frappe.model.set_value(item_row.doctype, item_row.name, "custom_upto_previous_billed_qty", previous_billed_qty);
    frappe.model.set_value(item_row.doctype, item_row.name, "custom_upto_previous_billed_amount", previous_billed_amount);
    // Trigger full calculation
    calculate_item_row(frm, item_row.doctype, item_row.name);
    frm.refresh_field('items');
}
// NEW: INVOICE ABSTRACT CALCULATIONS (ALL THREE: WO, CUMULATIVE, CURRENT)
frappe.ui.form.on('IOW Abstract', {
    total_qty: function(frm, cdt, cdn) {
        console.log("Basic Rate (total_qty) changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    wo_qty: function(frm, cdt, cdn) {
        console.log("WO Qty (wo_qty) changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    current_qty: function(frm, cdt, cdn) {
        console.log("Current Qty changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    cumulative_qty: function(frm, cdt, cdn) {
        console.log("Cumulative Qty changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    previous_qty: function(frm, cdt, cdn) {
        console.log("Previous Qty changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    gst: function(frm, cdt, cdn) {
        console.log("GST changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    form_render: function(frm, cdt, cdn) {
        setTimeout(() => {
            update_total_current_bill_amount(frm);
            update_total_previous_bill_amount(frm);
        }, 50);
    }
});
// Row add / remove handlers on the child table itself
frappe.ui.form.on('Purchase Invoice', {
    custom_invoice_abstract_add: function(frm) {
        update_total_current_bill_amount(frm);
        update_total_previous_bill_amount(frm);
    },
    custom_invoice_abstract_remove: function(frm) {
        update_total_current_bill_amount(frm);
        update_total_previous_bill_amount(frm);
    }
});
function calculate_abstract_row(frm, cdt, cdn) {
    const row = locals[cdt][cdn];
    if (!row) {
        console.warn("Row not found for calculation");
        return;
    }
    console.log("=== ABSTRACT CALCULATION START ===");
    console.log("Row Data:", row);
    // Get values safely
    const basic_rate = flt(row.total_qty) || 0; // Basic Rate (total_qty)
    const wo_qty = flt(row.wo_qty) || 0;
    const current_qty = flt(row.current_qty) || 0;
    const cumulative_qty = flt(row.cumulative_qty) || 0;
    const previous_qty = flt(row.previous_qty) || 0;
    const gst = flt(row.gst) || 0; // GST percentage (entered manually)
    // WO AMOUNT SECTION
    const wo_amount = basic_rate * wo_qty;
    frappe.model.set_value(cdt, cdn, "wo_amount", wo_amount);
    console.log(`WO Amount: ${basic_rate} × ${wo_qty} = ${wo_amount}`);
    const wo_gst_amount = wo_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "wo_gst_amount", wo_gst_amount);
    console.log(`WO GST Amount: ${wo_amount} × ${gst}% = ${wo_gst_amount}`);
    const wo_net_amount = wo_amount + wo_gst_amount;
    frappe.model.set_value(cdt, cdn, "wo_net_amount", wo_net_amount);
    console.log(`WO Net Amount: ${wo_amount} + ${wo_gst_amount} = ${wo_net_amount}`);
    // CUMULATIVE AMOUNT SECTION
    const cumulative_amount = basic_rate * cumulative_qty;
    frappe.model.set_value(cdt, cdn, "cumulative_amount", cumulative_amount);
    console.log(`Cumulative Amount: ${basic_rate} × ${cumulative_qty} = ${cumulative_amount}`);
    const cumulative_gst_amount = cumulative_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "cumulative_gst_amount", cumulative_gst_amount);
    console.log(`Cumulative GST Amount: ${cumulative_amount} × ${gst}% = ${cumulative_gst_amount}`);
    const cumulative_net_amount = cumulative_amount + cumulative_gst_amount;
    frappe.model.set_value(cdt, cdn, "cumulative_net_amount", cumulative_net_amount);
    console.log(`Cumulative Net Amount: ${cumulative_amount} + ${cumulative_gst_amount} = ${cumulative_net_amount}`);
    // PREVIOUS AMOUNT SECTION
    const previous_amount = basic_rate * previous_qty;
    frappe.model.set_value(cdt, cdn, "previous_amount", previous_amount);
    console.log(`Previous Amount: ${basic_rate} × ${previous_qty} = ${previous_amount}`);
    const previous_gst_amount = previous_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "previous_gst_amount", previous_gst_amount);
    console.log(`Previous GST Amount: ${previous_amount} × ${gst}% = ${previous_gst_amount}`);
    const previous_net_amount = previous_amount + previous_gst_amount;
    frappe.model.set_value(cdt, cdn, "previous_net_amount", previous_net_amount);
    console.log(`Previous Net Amount: ${previous_amount} + ${previous_gst_amount} = ${previous_net_amount}`);
    // CURRENT AMOUNT SECTION (NEW)
    const current_amount = basic_rate * current_qty;
    frappe.model.set_value(cdt, cdn, "current_amount", current_amount);
    console.log(`Current Amount: ${basic_rate} × ${current_qty} = ${current_amount}`);
    const current_gst_amount = current_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "current_gst_amount", current_gst_amount);
    console.log(`Current GST Amount: ${current_amount} × ${gst}% = ${current_gst_amount}`);
    const current_net_amount = current_amount + current_gst_amount;
    frappe.model.set_value(cdt, cdn, "current_net_amount", current_net_amount);
    console.log(`Current Net Amount: ${current_amount} + ${current_gst_amount} = ${current_net_amount}`);
    // Refresh custom_invoice_abstract table
    frm.refresh_field("custom_invoice_abstract");
    // Update total current bill amount after every row calculation
    update_total_current_bill_amount(frm);
    update_total_previous_bill_amount(frm);
    console.log("=== ABSTRACT CALCULATION END ===");
}
// HELPER FUNCTIONS (UNCHANGED)
function set_dynamic_naming_series(frm) {
    if (!frm.doc.custom_order_type) { frm.set_df_property('naming_series','hidden',1); return; }
    let s = '';
    switch(frm.doc.custom_order_type){
        case 'Service Request': s='{custom_company_letter}.-.{custom_bussiness_unit}.-.YYYY.-.SCBILL.-.{custom_job_code}.-.###';break;
        case 'Purchase Request': s='{custom_company_letter}.-.{custom_bussiness_unit}.-.YYYY.-.PCBILL.-.{custom_job_code}.-.###';break;
        case 'Asset Request': s='{custom_company_letter}.-.{custom_bussiness_unit}.-.YYYY.-.ACBILL.-.{custom_job_code}.-.###';break;
    }
    frm.set_df_property('naming_series','hidden',0);
    frm.set_df_property('naming_series','read_only',1);
    frm.set_value('naming_series',s);
}
function set_fields(frm){
    if(frm.doc.custom_order_type==='Asset Request'){
        frm.set_query("item_code","items",()=>({filters:{is_fixed_asset:1}}));
    }
    if(frm.doc.custom_order_type==="Purchase Request"){
        frm.set_query("item_code","items",()=>({filters:{is_stock_item:1}}));
    }
    if(frm.doc.custom_order_type==="Service Request"){
        $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class*="grid-add-row"]').hide();
        $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class*="grid-remove-rows"]').hide();
        frm.set_query("item_code","items",()=>({filters:{is_stock_item:0,is_fixed_asset:0}}));
        frm.set_query('supplier',()=>({filters:{custom_category_of_works:'Contractor'}}));
        frm.set_query('custom_work_order_list_invoice',()=>({filters:{custom_order_type:'Service Request'}}));
        frm.set_df_property('custom_pi', 'hidden', 0);
        frm.set_df_property('custom_purchase_invoice_payment_abstract', 'hidden', 0);
        frm.set_df_property('custom_bill_creation_details', 'hidden', 0);
        frm.set_df_property('custom_invoice_abstract', 'hidden', 0);
    } else {
        frm.set_df_property('custom_pi', 'hidden', 1);
        frm.set_df_property('custom_purchase_invoice_payment_abstract', 'hidden', 1);
        frm.set_df_property('custom_bill_creation_details', 'hidden', 1);
        frm.set_df_property('custom_invoice_abstract', 'hidden', 1);
    }
}
function update_reference_items(frm){
    if(!frm.doc.items?.length) return;
    const map={};
    frm.doc.items.forEach(i=>{
        const c=i.item_code;
        if(!map[c]) map[c]={item_code:c,item_name:i.item_name,qty:0,rate:i.rate,amount:0};
        map[c].qty = flt(map[c].qty)+flt(i.qty);
        map[c].amount = map[c].qty*flt(map[c].rate);
    });
    frm.clear_table('custom_reference_items');
    Object.values(map).forEach(r=>{
        const row=frm.add_child('custom_reference_items');
        row.item_code=r.item_code; row.item_name=r.item_name;
        row.qty=r.qty; row.rate=r.rate; row.amount=r.amount;
    });
    frm.refresh_field('custom_reference_items');
}
function calculate_item_row(frm, cdt, cdn) {
    const d = locals[cdt][cdn];
    if (!d) return;
    const amount = flt(d.qty) * flt(d.rate);
    frappe.model.set_value(cdt, cdn, 'amount', amount);
    const gstAmt = amount * flt(d.custom_gst || 0) / 100;
    frappe.model.set_value(cdt, cdn, 'custom_gst_amount', gstAmt);
    const totalVal = amount + gstAmt;
    frappe.model.set_value(cdt, cdn, 'custom_total_value', totalVal);
    frappe.model.set_value(cdt, cdn, 'custom_current_bill_qty', flt(d.qty));
    frappe.model.set_value(cdt, cdn, 'custom_current_bill_amount', totalVal);
    const prevQty = flt(d.custom_upto_previous_billed_qty || 0);
    const prevAmt = flt(d.custom_upto_previous_billed_amount || 0);
    frappe.model.set_value(cdt, cdn, 'custom_total_qty', flt(d.qty) + prevQty);
    frappe.model.set_value(cdt, cdn, 'custom_total_amount', totalVal + prevAmt);
}
// PURCHASE INVOICE ITEM HANDLERS (UNCHANGED)
frappe.ui.form.on('Purchase Invoice Item', {
    qty: function (frm, cdt, cdn) { calculate_item_row(frm, cdt, cdn); },
    rate: function (frm, cdt, cdn) { calculate_item_row(frm, cdt, cdn); },
    custom_gst: function (frm, cdt, cdn) { calculate_item_row(frm, cdt, cdn); },
    form_render: function (frm, cdt, cdn) {
        const ot = frm.doc.custom_order_type;
        const row = locals[cdt][cdn];
        const gridRow = cur_frm.fields_dict.items.grid.grid_rows[row.idx - 1];
        const serviceFields = [
            'custom_gst','custom_gst_amount','custom_total_value',
            'custom_current_bill_qty','custom_upto_previous_billed_qty',
            'custom_total_qty','custom_current_bill_amount',
            'custom_upto_previous_billed_amount','custom_total_amount',
            'custom_description'
        ];
        const hide = f => gridRow.docfields.find(df=>df.fieldname===f).hidden = 1;
        const show = f => gridRow.docfields.find(df=>df.fieldname===f).hidden = 0;
        if (ot === "Service Request") {
            serviceFields.forEach(show);
            ['custom_upto_previous_billed_qty','custom_upto_previous_billed_amount'].forEach(f => {
                const df = gridRow.docfields.find(d=>d.fieldname===f);
                if (df) df.read_only = 1;
            });
        } else {
            serviceFields.forEach(hide);
        }
        cur_frm.refresh_field('items');
    }
});
// PAYMENT ABSTRACT HANDLERS
frappe.ui.form.on('Purchase Invoice Payment Abstract', {
    current_bill: function (frm, cdt, cdn) {
        const child = locals[cdt][cdn];
        const prev = flt(child.previous_bill || 0);
        const cur = flt(child.current_bill || 0);
        frappe.model.set_value(cdt, cdn, "total_value_upto_this_bill", prev + cur);
        // NEW: Automatically set select_type based on current_bill sign
        if (cur < 0) {
            frappe.model.set_value(cdt, cdn, "select_type", "Deduction");
        } else {
            frappe.model.set_value(cdt, cdn, "select_type", "Addition");
        }
        _recalculate_payment_groups(frm, child.idx);
        if (child.idx === 3) {
            _update_row18_from_c(frm);
            _update_row21_from_row3(frm);
            _update_row23_retention(frm);
        }
        if ([3, 18].includes(child.idx)) {
            _update_row20_current(frm);
        }
        // Update Row 35 if any row 20–34 changes
        if (child.idx >= 20 && child.idx <= 34) {
            _update_row35_total_deductions(frm);
        }
        // Update Row 46 if any row 36–45 changes
        if (child.idx >= 36 && child.idx <= 45) {
            _update_row46_total_release(frm);
        }
    },
    previous_bill: function (frm, cdt, cdn) {
        const child = locals[cdt][cdn];
        const prev = flt(child.previous_bill || 0);
        const cur = flt(child.current_bill || 0);
        frappe.model.set_value(cdt, cdn, "total_value_upto_this_bill", prev + cur);
        _recalculate_payment_groups(frm, child.idx);
        if (child.idx >= 20 && child.idx <= 34) {
            _update_row35_total_deductions(frm);
        }
        if (child.idx >= 36 && child.idx <= 45) {
            _update_row46_total_release(frm);
        }
    },
    per: function (frm, cdt, cdn) {
        const child = locals[cdt][cdn];
        const pct = flt(child.per);
        const rows = frm.doc.custom_purchase_invoice_payment_abstract;
        const baseRow = rows[6];
        const baseVal = flt(baseRow ? baseRow.current_bill : 0);
        const setCur = v => frappe.model.set_value(cdt, cdn, "current_bill", v);
        const idx = child.idx;
        if ([4,5,6].includes(idx)) setCur(baseVal * pct / 100);
        if (idx === 9) {
            const rowC = rows[2];
            setCur(-flt(rowC ? rowC.current_bill : 0) * pct / 100);
        }
        if (idx === 10) setCur(flt(rows[0] ? rows[0].current_bill : 0) * pct / 100);
        if (idx === 11) setCur(-baseVal * pct / 100);
        if (idx === 12) setCur(pct * flt(frm.doc.custom_basic_amount) / 100);
        if (idx === 18) {
            _update_row18_from_c(frm);
            _update_row20_percentage(frm);
        }
        if (idx === 21) {
            _update_row21_from_row3(frm);
        }
        if ([3, 18, 21].includes(idx)) {
            _update_row20_current(frm);
        }
        if (idx >= 20 && idx <= 34) {
            _update_row35_total_deductions(frm);
        }
        if (idx >= 36 && idx <= 45) {
            _update_row46_total_release(frm);
        }
        if ([9,10,11,12].includes(idx)) _recalculate_payment_groups(frm, idx);
    }
});
// Row 18: % of Row C
function _update_row18_from_c(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 18) return;
    const rowC = rows[2];
    const rowI = rows[17];
    const cCur = flt(rowC ? rowC.current_bill : 0);
    const pct = flt(rowI ? rowI.per : 0);
    const newCur = cCur * pct / 100;
    frappe.model.set_value(rowI.doctype, rowI.name, "current_bill", newCur);
}
// Row 20: 100% - Row 18 %
function _update_row20_percentage(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 20) return;
    const rowI = rows[17];
    const row20 = rows[19];
    const iPct = flt(rowI ? rowI.per : 0);
    const newPct = 100 - iPct;
    frappe.model.set_value(row20.doctype, row20.name, "per", newPct);
}
// Row 20: -(C - I)
function _update_row20_current(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 20) return;
    const rowC = rows[2];
    const rowI = rows[17];
    const row20 = rows[19];
    const cCur = flt(rowC ? rowC.current_bill : 0);
    const iCur = flt(rowI ? rowI.current_bill : 0);
    const newCur = -(cCur - iCur);
    frappe.model.set_value(row20.doctype, row20.name, "current_bill", newCur);
    const prev = flt(row20.previous_bill || 0);
    frappe.model.set_value(row20.doctype, row20.name, "total_value_upto_this_bill", newCur + prev);
}
// Row 21: - (Row 3 × per%)
function _update_row21_from_row3(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 21) return;
    const row3 = rows[2];
    const row21 = rows[20];
    const base = flt(row3 ? row3.current_bill : 0);
    const pct = flt(row21 ? row21.per : 0);
    const newCur = - (base * pct / 100);
    frappe.model.set_value(row21.doctype, row21.name, "current_bill", newCur);
    const prev = flt(row21.previous_bill || 0);
    frappe.model.set_value(row21.doctype, row21.name, "total_value_upto_this_bill", newCur + prev);
}
// Row 23: - (Row 3 × 5%)
function _update_row23_retention(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 23) return;
    const row3 = rows[2];
    const row23 = rows[22];
    const base = flt(row3 ? row3.current_bill : 0);
    const newCur = - (base * 5 / 100);
    frappe.model.set_value(row23.doctype, row23.name, "current_bill", newCur);
    const prev = flt(row23.previous_bill || 0);
    frappe.model.set_value(row23.doctype, row23.name, "total_value_upto_this_bill", newCur + prev);
}
// Row 35 – Total Basic Deductions = Sum(Rows 20 to 34)
function _update_row35_total_deductions(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 35) return;
    let curSum = 0, prevSum = 0, totSum = 0;
    for (let i = 19; i <= 33; i++) { // idx 20 to 34 → 0-based 19 to 33
        const r = rows[i];
        if (r) {
            curSum += flt(r.current_bill || 0);
            prevSum += flt(r.previous_bill || 0);
            totSum += flt(r.total_value_upto_this_bill || 0);
        }
    }
    const row35 = rows[34]; // idx = 35
    if (row35) {
        frappe.model.set_value(row35.doctype, row35.name, "current_bill", curSum);
        frappe.model.set_value(row35.doctype, row35.name, "previous_bill", prevSum);
        frappe.model.set_value(row35.doctype, row35.name, "total_value_upto_this_bill", totSum);
    }
}
// NEW: Row 46 – Total Release = Sum(Rows 36 to 45)
function _update_row46_total_release(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 46) return;
    let curSum = 0, prevSum = 0, totSum = 0;
    for (let i = 35; i <= 44; i++) { // idx 36 to 45 → 0-based 35 to 44
        const r = rows[i];
        if (r) {
            curSum += flt(r.current_bill || 0);
            prevSum += flt(r.previous_bill || 0);
            totSum += flt(r.total_value_upto_this_bill || 0);
        }
    }
    const row46 = rows[45]; // idx = 46
    if (row46) {
        frappe.model.set_value(row46.doctype, row46.name, "current_bill", curSum);
        frappe.model.set_value(row46.doctype, row46.name, "previous_bill", prevSum);
        frappe.model.set_value(row46.doctype, row46.name, "total_value_upto_this_bill", totSum);
    }
}
// RECALCULATE GROUPS
function _recalculate_payment_groups(frm, changedIdx) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    const updateGroup = (srcIdxs, tgtIdx) => {
        let curSum = 0, prevSum = 0, totSum = 0;
        srcIdxs.forEach(i => {
            const r = rows[i];
            curSum += flt(r.current_bill || 0);
            prevSum += flt(r.previous_bill || 0);
            totSum += flt(r.total_value_upto_this_bill || 0);
        });
        const tgt = rows[tgtIdx];
        if (tgt) {
            frappe.model.set_value(tgt.doctype, tgt.name, "current_bill", curSum);
            frappe.model.set_value(tgt.doctype, tgt.name, "previous_bill", prevSum);
            frappe.model.set_value(tgt.doctype, tgt.name, "total_value_upto_this_bill", totSum);
        }
    };
    if ([1,2].includes(changedIdx)) updateGroup([0,1], 2);
    if ([4,5,6].includes(changedIdx)) updateGroup([3,4,5], 6);
    if ([3,7].includes(changedIdx)) updateGroup([2,6], 7);
    if ([9,10,11,12].includes(changedIdx)) updateGroup([8,9,10,11], 12);
    if ([14,15].includes(changedIdx)) updateGroup([13,14], 15);
    if ([8,13,16].includes(changedIdx)) updateGroup([7,12,15], 16);
    if ([18,19,20,21].includes(changedIdx)) updateGroup([17,18,19,20], 21);
    if ([24,25,26].includes(changedIdx)) updateGroup([23,24,25], 26);
    if ([28,29].includes(changedIdx)) updateGroup([27,28], 29);
    if ([31,32].includes(changedIdx)) updateGroup([30,31], 32);
    if ([37].includes(changedIdx)) updateGroup([36], 38);
    if ([17,22,27,30,33,34,31,39].includes(changedIdx)) updateGroup([16,21,26,29,32,33,30,38], 39);
    // Row 35 & Row 46 handled separately
    frm.refresh_field('custom_purchase_invoice_payment_abstract');
}
function change_route(frm, doctype, docname){ frappe.set_route("Form", doctype, docname); }
*/


// newly added 3 rows
/* var measurement_list = [];
frappe.ui.form.on('Purchase Invoice', {
    custom_work_order_list_invoice: function (frm) {
        // CLEAR ALL RELEVANT CHILD TABLES
        [
            'items',
            'custom_purchase_invoice_payment_abstract',
            'custom_bill_creation_details',
            'custom_pi', // Measurement Entry
            'custom_invoice_abstract' // Invoice Abstract
        ].forEach(t => {
            frm.clear_table(t);
            frm.refresh_field(t);
        });
   
        if (!frm.doc.custom_work_order_list_invoice) return;
        const wo = frm.doc.custom_work_order_list_invoice;
   
        // Work Order Value
        frm.call({
            method: "ect_infra_customizations.ect_infra_customizations.api.work_order_value",
            args: { work_order: wo },
            callback: r => r && r.message && frm.set_value("custom_work_order_value", r.message)
        });
   
        // Items + Measurement Entry + Invoice Abstract
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.get_workorder_item',
            args: { invoice: wo },
            async: false,
            callback: function (res) {
                if (!res || !res.message) return;
           
                console.log("Items received from API:", res.message);
                // Store the workorder items for later use in sync
                frm.workorder_items = res.message;
           
                res.message.forEach((itm, index) => {
                    console.log(`\n--- Processing Item ${index + 1} ---`);
                    console.log("Raw Item Data:", itm);
                    const pi_row = frm.add_child('custom_pi', {
                        service_code: itm.item_code,
                        description: itm.description,
                        uom: itm.uom,
                        nos: '',
                        breadth: '',
                        length: '',
                        depth: '',
                        total_qty: '',
                        current_billed_qty: '',
                        previous_billed_qty: 0,
                        cumulative_billed_qty: ''
                    });
               
                    console.log("Measurement Row Added:", pi_row);
                    // Invoice Abstract Row (custom_invoice_abstract) - SIMILAR FIELD NAMES
                    console.log("Adding to 'custom_invoice_abstract' child table...");
                    const abstract_row = frm.add_child('custom_invoice_abstract', {
                        service_code: itm.item_code,
                        description: itm.description,
                        uom: itm.uom,
                        total_qty: itm.rate,
                        sac_code: itm.gst_hsn_code,
                        wo_qty: itm.qty,
                        previous_qty: 0 // Set to 0 initially
                    });
               
                    console.log("Invoice Abstract Row Added:", abstract_row);
                });
           
                //frm.refresh_field('items');
                frm.refresh_field('custom_pi');
                frm.refresh_field('custom_invoice_abstract');
                //Sync measurement to abstract + calculate total current bill amount
                setTimeout(() => {
                    sync_measurement_to_abstract(frm);
                    update_total_current_bill_amount(frm);
                    update_total_previous_bill_amount(frm);
                }, 500);
            }
        });
        // Payment Abstract (unchanged)
        const descs = [
            "The Estimated amount For the Work Executed",
            "Amount reflecting adjusment in Price (For Price Esclation)",
            "<b><span style='color: green;'>The Total Value Of work Executed after adjusting the Price esclation</span></b>",
            "SGST","CGST","IGST",
            "<b><span style='color: green;'>TAX VALUE</span></b>",
            "<b><span style='color: green;'>TOTAL Value of Work Executed (Including GST)</span></b>",
            "TDS","Professional Charges","Cess","Other Taxes",
            "<b><span style='color: red;'>TOTAL STATUARY DEDUCTIONS</span></b>",
            "TCS","Other Taxes",
            "<b><span style='color: green;'>TOTAL OTHER TAXES</span></b>",
            "<b><span style='color: green;'>Gross Total incl. of all Taxes</span></b>",
            "Payment recommended for release from Basic value & __% (A)",
            "Mobilization of advance Payment",
            "Payment Hold Basic value",
            "Recovery against Moblization advance -Basic",
            "Recovery against Moblization advance -Tax",
            "Retention amount from Basic",
            "Interest on the Mobilzation advance",
            "PF - Deductions",
            "Material Issued on Deduction Basis",
            "Recovery from Bills Towards Machinery Damage / Service Charges",
            "Deduction from Bills for Non-Compliance with Safety / Quality Standards",
            "Recovery of Material Loss from Agency Bills",
            "Deduction from Bills Towards Machinery Hire Charges",
            "Payment Hold - GST of Running Bills",
            "Payment Hold change of scope",
            "Payment Hold Price Esclation", "Payment Deductions Against Running Bills",
            "<b><span style='color: red;'>TOTAL BASIC DEDUCTIONS</span></b>",
            "Amount Release against Hold-up Amount",
            "Amount Release against Running Bill Balance Amount",
            "Amount Release against Material Hold Amount",
            "Amount Release against Service Hold Amount",
            "Amount Release against PF Hold Amount",
            "Amount Release against Compliance with Safety / Quality Standards",
            "Amount Release against Vendor Performance",
            "Amount Release against Change of scope",
            "Amount Release against GST Hold-up Amount",
            "Amount Release against Price Esclation",
            "Amount Release against Retention",
            "Amount Release against Machinery Damage rectification by vendor",
            "Amount Release against interest recovery",
            "<b><span style='color: green;'>Total Release</span></b>",
            "<b><span style='color: green;'>Net Amount</span></b>",
            "<b><span style='color: green;'>Net Payable Amount</span></b>"
        ];
        const sinos = ["A","B","C","D1","D2","D3","D","E","F1","F2","F3","F4","F","G1","G2","G","H","I","J","K1","K2","K3","K4","K5","K6","K7","K8","K9","K10","K11","K12","K13","K14","K15","K",
                       "L1","L2","L3","L4","L5","L6","L7","L8","L9","L10","L11","L12","L13","L","M","N"];
        descs.forEach((d,i) => d && frm.add_child('custom_purchase_invoice_payment_abstract', {description:d, sino:sinos[i]}));
        frm.refresh_field('custom_purchase_invoice_payment_abstract');
   
        // Previous Bill Nos (unchanged)
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.get_previous_billno',
            args: { invoice: wo },
            async: false,
            callback: function (res) {
                if (!res || !res.message) return;
                res.message.forEach(b => {
                    if (b.name && b.name !== frm.doc.name) {
                        frm.add_child('custom_bill_creation_details', {
                            work_order_no: b.custom_work_order_list_invoice,
                            bill_no: b.name,
                            bill_amount: b.grand_total,
                            vendor_invoice_no: b.custom_vendor_invoice_no,
                            vendor_invoice_amount: b.custom_vendor_invoice_amount
                        });
                    }
                });
                frm.refresh_field('custom_bill_creation_details');
                // Calculate cumulative previous billed qty and amount from all previous bills
                const previous_bills = res.message || [];
                let qty_map = {};
                let amount_map = {};
                previous_bills.forEach(b => {
                    if (b.name && b.name !== frm.doc.name) {
                        frappe.call({
                            method: "frappe.client.get",
                            args: {
                                doctype: "Purchase Invoice",
                                name: b.name
                            },
                            async: false,
                            callback: function(r) {
                                if (r.message) {
                                    const prev_doc = r.message;
                                    prev_doc.items.forEach(it => {
                                        const code = it.item_code;
                                        if (!qty_map[code]) qty_map[code] = 0;
                                        qty_map[code] += flt(it.qty) || 0;
                                        if (!amount_map[code]) amount_map[code] = 0;
                                        amount_map[code] += flt(it.amount) || 0;
                                    });
                                }
                            }
                        });
                        // NEW: Fetch corresponding Payment Entry details
                        frappe.call({
                            method: "frappe.client.get_list",
                            args: {
                                doctype: "Payment Entry",
                                filters: [
                                    ["Payment Entry Reference", "reference_doctype", "=", "Purchase Invoice"],
                                    ["Payment Entry Reference", "reference_name", "=", b.name]
                                ],
                                fields: ["name", "total_allocated_amount", "reference_no", "reference_date"],
                                limit: 1 // Assuming one primary Payment Entry per bill; adjust if multiple
                            },
                            async: false,
                            callback: function(pe_r) {
                                if (pe_r.message && pe_r.message.length > 0) {
                                    const pe = pe_r.message[0];
                                    // Find the corresponding row in custom_bill_creation_details
                                    const details = frm.doc.custom_bill_creation_details || [];
                                    const detail_row = details.find(d => d.bill_no === b.name);
                                    if (detail_row) {
                                        frappe.model.set_value(detail_row.doctype, detail_row.name, "total_allocated_amount_inr", flt(pe.total_allocated_amount) || 0);
                                        frappe.model.set_value(detail_row.doctype, detail_row.name, "cheque_reference_no", pe.reference_no || '');
                                        frappe.model.set_value(detail_row.doctype, detail_row.name, "cheque_reference_date", pe.reference_date || '');
                                    }
                                }
                            }
                        });
                    }
                });
                // Apply the cumulative sums to the current form
                const meas = frm.doc.custom_pi || [];
                const abstracts = frm.doc.custom_invoice_abstract || [];
                meas.forEach(mea => {
                    const code = mea.service_code;
                    mea.previous_billed_qty = qty_map[code] || 0;
                });
                abstracts.forEach(abs => {
                    const code = abs.service_code;
                    abs.previous_qty = qty_map[code] || 0;
                });
                frm.refresh_field('items');
                frm.refresh_field('custom_pi');
                frm.refresh_field('custom_invoice_abstract');
                frm.refresh_field('custom_bill_creation_details'); // Refresh after setting payment details
                // Re-sync after previous billed qty is updated
                setTimeout(() => {
                    sync_measurement_to_abstract(frm);
                    update_total_current_bill_amount(frm);
                    update_total_previous_bill_amount(frm);
                }, 500);
            }
        });
    },
    // Other handlers unchanged...
    custom_project_code: function (frm) {
        if (frm.doc.custom_project_code && frm.doc.custom_order_type === "Service Request") {
            frm.call({
                method: "ect_infra_customizations.ect_infra_customizations.api.get_supplier",
                args: { project_code: frm.doc.custom_project_code },
                callback: r => r && r.message && frm.set_query("supplier", () => ({
                    filters: { custom_category_of_works: "Contractor", name: ['in', r.message] }
                }))
            });
        } else if (!frm.doc.custom_project_code) {
            frappe.msgprint(__("Please Select a Project Code"));
        }
    },
    supplier: function (frm) {
        if (frm.doc.supplier && frm.doc.custom_project_code) {
            frm.call({
                method: "ect_infra_customizations.ect_infra_customizations.api.get_workorderlist",
                args: { project_code: frm.doc.custom_project_code, supplier: frm.doc.supplier },
                async: false,
                callback: r => r && r.message && frm.set_query('custom_work_order_list_invoice', () => ({
                    filters: { custom_order_type: 'Service Request', name: ['in', r.message] }
                }))
            });
        }
    },
    custom_order_type: function (frm) {
        set_dynamic_naming_series(frm);
        set_fields(frm);
    },
    refresh: function (frm) {
        setTimeout(() => {
            frm.page.remove_inner_button('Payment', 'Create');
            frm.page.inner_toolbar.find('[data-label="Payment"]').closest('li').remove();
        }, 500);
        frm.set_query('supplier', () => ({ filters: { workflow_state: "Authorized" } }));
        frm.set_query("custom_project_code", () => ({ filters: { company: frm.doc.company } }));
        $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class="row-index sortable-handle col"]').css("pointer-events","none");
        set_dynamic_naming_series(frm);
        set_fields(frm);
   
        if (frm.doc.docstatus === 0) {
            frm.add_custom_button(__("Work Order"), function () {
                if (!frm.doc.custom_work_order_list_invoice) {
                    frappe.msgprint(__("Need To set the work Order Value"));
                    return;
                }
                let bill_amt = 0, basic_amt = 0;
                frm.doc.items.forEach(r => {
                    bill_amt += flt(r.custom_current_bill_amount);
                    basic_amt += flt(r.amount);
                });
                frm.set_value("custom_current_bill_amount", bill_amt);
                frm.set_value("custom_basic_amount", basic_amt);
                const abs = frm.doc.custom_purchase_invoice_payment_abstract;
                if (abs && abs[0]) frappe.model.set_value(abs[0].doctype, abs[0].name, "current_bill", bill_amt);
                frappe.call({
                    method: 'ect_infra_customizations.ect_infra_customizations.api.previous_payment_invoice',
                    args: { invoice: frm.doc.custom_work_order_list_invoice },
                    async: false,
                    callback: r => {
                        if (r && r.message) {
                            const prev = r.message;
                            const child = frm.doc.custom_purchase_invoice_payment_abstract;
                            prev.forEach((p,i) => {
                                if (child && child[i]) {
                                    child[i].previous_bill = p.total;
                                    if (child[i].current_bill) {
                                        child[i].total_value_upto_this_bill = flt(child[i].previous_bill) + flt(child[i].current_bill);
                                    }
                                }
                            });
                            frm.refresh_field('custom_purchase_invoice_payment_abstract');
                        }
                    }
                });
            });
        }
   
        if (frm.doc.docstatus === 1) {
            frm.add_custom_button(__("Sales Order"), function () {
                let d = new frappe.ui.Dialog({
                    title: __('Enter Customer details'),
                    fields: [{ label: __('Customer'), fieldname: 'customer', fieldtype: 'Link', options: 'Customer', reqd: 1 }],
                    size: 'small',
                    primary_action_label: __('Submit'),
                    primary_action: v => {
                        frappe.call({
                            method: "ect_infra_customizations.ect_infra_customizations.api.create_sales_order",
                            args: { doc: frm.doc, customer: v.customer },
                            async: false,
                            callback: r => r && r.message && change_route(frm, r.message.doctype, r.message.so_id)
                        });
                        d.hide();
                    }
                });
                d.show();
            }, __("Create")).addClass("btn-primary");
        }
   
        const wf = frm.doc.workflow_state;
        const map = { "Waiting For Approval":"set_Statebill","Rejected":"set_Rejectedbill","Resent":"set_Resentbill","Authorized":"set_Approvedbill" };
        if (map[wf]) {
            frappe.call({
                method: `ect_infra_customizations.ect_infra_customizations.api.${map[wf]}`,
                args: { docname: frm.doc.name },
                callback: () => {}
            });
        }
    },
    after_save: function (frm) {
        frm.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.create_billregister',
            args: { docname: frm.doc.name, creator: frm.doc.owner },
            async: false,
            callback: () => {}
        });
    },
    before_save: function (frm) {
        const abs = frm.doc.custom_purchase_invoice_payment_abstract;
        if (abs && abs.length > 8) frm.set_value("custom_vendor_invoice_amount", abs[8].current_bill);
        update_reference_items(frm);
    },
    before_submit: function () { measurement_list = []; }
});
// NEW: SYNC MEASUREMENT → ABSTRACT
function sync_measurement_to_abstract(frm) {
    const meas_rows = frm.doc.custom_pi || [];
    const abs_rows = frm.doc.custom_invoice_abstract || [];
    if (!meas_rows.length || !abs_rows.length) return;
    meas_rows.forEach((meas, i) => {
        const abs = abs_rows[i];
        if (!abs) return;
        frappe.model.set_value(abs.doctype, abs.name, "current_qty", flt(meas.current_billed_qty) || 0);
        frappe.model.set_value(abs.doctype, abs.name, "previous_qty", flt(meas.previous_billed_qty) || 0);
        frappe.model.set_value(abs.doctype, abs.name, "cumulative_qty", flt(meas.cumulative_billed_qty) || 0);
    });
    frm.refresh_field('custom_invoice_abstract');
    console.log("Synced Measurement → Invoice Abstract (Current/Previous/Cumulative Qty)");
}
// TOTAL CURRENT BILL AMOUNT (sum of current_amount)
function update_total_current_bill_amount(frm) {
    const rows = frm.doc.custom_invoice_abstract || [];
    let total = 0;
    rows.forEach(r => total += flt(r.current_amount) || 0);
    frm.set_value("custom_total_current_bill_amount", total);
    console.log(`Total Current Bill Amount = ${total}`);
    // ---- NEW: push the total into Payment Abstract (first row) ----
    const pay_rows = frm.doc.custom_purchase_invoice_payment_abstract || [];
    if (pay_rows[0]) {
        frappe.model.set_value(pay_rows[0].doctype, pay_rows[0].name, "current_bill", total);
        frm.refresh_field('custom_purchase_invoice_payment_abstract');
    }
}
// TOTAL PREVIOUS BILL AMOUNT (sum of previous_amount)
function update_total_previous_bill_amount(frm) {
    const rows = frm.doc.custom_invoice_abstract || [];
    let total = 0;
    rows.forEach(r => total += flt(r.previous_amount) || 0);
    frm.set_value("custom_total_previous_bill_amount", total);
    console.log(`Total Previous Bill Amount = ${total}`);
    const pay_rows = frm.doc.custom_purchase_invoice_payment_abstract || [];
    if (pay_rows[0]) {
        frappe.model.set_value(pay_rows[0].doctype, pay_rows[0].name, "previous_bill", total);
        frm.refresh_field('custom_purchase_invoice_payment_abstract');
    }
}
//frappe.ui.form.on('Purchase Invoice Measurement Entry', {
frappe.ui.form.on('PI', {
    // ✅ CORRECT: This targets the custom_pi child table fields
    nos: function(frm, cdt, cdn) {
        console.log("Nos changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    },
    length: function(frm, cdt, cdn) {
        console.log("Length changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    },
    breadth: function(frm, cdt, cdn) {
        console.log("Breadth changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    },
    depth: function(frm, cdt, cdn) {
        console.log("Depth changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    }
});
// MAIN CALCULATION + VALIDATION (TOTAL QTY vs WO QTY)
function calculate_measurement_qty(frm, cdt, cdn) {
    const row = locals[cdt][cdn];
    if (!row) return;
    console.log("=== MEASUREMENT CALCULATION START ===");
    console.log("Row Data:", row);
    // ---- PREVENT OVER-WRITE WHILE USER IS TYPING
    const enteredFields = ['nos', 'length', 'breadth', 'depth'];
    const anyEmpty = enteredFields.some(f => row[f] === '' || row[f] === null);
    if (anyEmpty) {
        // At least one dimension is still blank → user is entering data.
        // Do NOT calculate yet – just exit.
        return;
    }
    // ---- INPUT VALUES ----
    const nos = flt(row.nos) || 0;
    const length= flt(row.length) || 0;
    const breadth=flt(row.breadth) || 0;
    const depth = flt(row.depth) || 0;
    const previous_billed_qty = flt(row.previous_billed_qty) || 0;
    // ---- PROPOSED TOTAL QTY ----
    const proposed_total_qty = nos * length * breadth * depth;
    // ---- WORK ORDER QTY (from IOW Abstract) ----
    const idx = row.idx - 1; // 0-based index
    const abs_rows = frm.doc.custom_invoice_abstract || [];
    const abs_row = abs_rows[idx];
    if (!abs_row) {
        console.warn("No corresponding abstract row found");
        return;
    }
    const work_order_qty = flt(abs_row.wo_qty) || 0;
    // ---- VALIDATION: TOTAL QTY MUST NOT EXCEED WORK ORDER QTY ----
    if (proposed_total_qty > work_order_qty) {
        const msg = __("Total Qty exceeds the work order quantity.");
        // 1. Normal pop-up alert
        frappe.msgprint(msg);
        // 2. Persistent green indicator at the bottom of the page
        frappe.show_alert({
            message: msg,
            indicator: 'red'
        }, 8); // stays for 8 seconds (optional – set 0 for indefinite)
        console.log(`Validation failed: Proposed total_qty ${proposed_total_qty} > Work order qty ${work_order_qty}`);
        // Reset the field that triggered the calculation (keeps UI clean)
        const field = frappe.utils.get_field_name_from_event(cur_frm, cdt, cdn);
        if (field) {
            frappe.model.set_value(cdt, cdn, field, flt(row[field]) || 0);
        }
        return; // BLOCK FURTHER CALCULATION
    }
    // ---- UPDATE MEASUREMENT FIELDS ----
    frappe.model.set_value(cdt, cdn, "total_qty", proposed_total_qty);
    frappe.model.set_value(cdt, cdn, "current_billed_qty", proposed_total_qty);
    frappe.model.set_value(cdt, cdn, "cumulative_billed_qty", proposed_total_qty + previous_billed_qty);
    frm.refresh_field("custom_pi");
    console.log(`Updated Total Qty: ${proposed_total_qty} | Current: ${proposed_total_qty} | Cumulative: ${proposed_total_qty + previous_billed_qty}`);
    //sync_with_items_table(frm, row);
    // ---- Sync with Items (only this row) ----
    sync_single_measurement_to_items(frm, row);
    setTimeout(() => {
        sync_measurement_to_abstract(frm);
        update_total_current_bill_amount(frm);
        update_total_previous_bill_amount(frm);
    }, 100);
}
// NEW: Sync **only** the edited measurement row to Items table
function sync_single_measurement_to_items(frm, measurement_row) {
    const item_rows = frm.doc.items || [];
    const idx = measurement_row.idx - 1; // 0-based
    // Find original data from API response (stored in abstract)
    const abs_rows = frm.doc.custom_invoice_abstract || [];
    const abs_row = abs_rows[idx];
    if (!abs_row) return;
    // Get original item data from stored workorder_items
    const itm = frm.workorder_items ? frm.workorder_items[idx] : null;
    if (!itm) return;
    const rate = flt(abs_row.total_qty) || 0; // Basic rate
    const previous_billed_qty = flt(measurement_row.previous_billed_qty) || 0;
    const previous_billed_amount = previous_billed_qty * rate;
    // Try to reuse existing item row (same service_code)
    let item_row = item_rows.find(r => r.item_code === measurement_row.service_code);
    if (!item_row) {
        item_row = frm.add_child('items', {
            purchase_order: itm.name,
            item_code: itm.item_code,
            item_name: itm.item_code,
            custom_description: itm.description,
            uom: itm.uom,
            gst_hsn_code: itm.gst_hsn_code,
            rate: itm.rate,
            custom_request_type: itm.custom_request_type,
            custom_project_type: itm.custom_project_type,
            custom_boq_no: itm.custom_boq_no,
            custom_reference_doctype: itm.custom_reference_doctype,
            custom_cost_family_code: itm.custom_cost_family_code,
            custom_cost_package_code: itm.custom_cost_package_code,
            custom_cost_group_code: itm.custom_cost_group_code,
            custom_project_code: itm.custom_project_code,
            custom_cost_type: itm.custom_cost_type,
            custom_working_type: itm.custom_working_type,
            is_ineligible_for_itc: itm.is_ineligible_for_itc,
            image: itm.image,
            conversion_factor: itm.conversion_factor,
            stock_qty: itm.stock_qty,
            expense_account: itm.expense_account,
            price_list_rate: itm.price_list_rate,
            base_price_list_rate: itm.base_price_list_rate,
            margin_type: itm.margin_type,
            margin_rate_or_amount: itm.margin_rate_or_amount,
            rate_with_margin: itm.rate_with_margin,
            discount_percentage: itm.discount_percentage,
            discount_amount: itm.discount_amount,
            item_tax_template: itm.item_tax_template,
            gst_treatment: itm.gst_treatment,
            base_rate: itm.base_rate,
            base_amount: itm.base_amount,
            pricing_rules: itm.pricing_rules,
            qty: 0,
            custom_upto_previous_billed_qty: 0,
            custom_upto_previous_billed_amount: 0
        });
    }
    // Update qty & trigger calculations
    frappe.model.set_value(item_row.doctype, item_row.name, "qty", measurement_row.total_qty);
    // UPDATE PREVIOUS BILLED QTY & AMOUNT
    frappe.model.set_value(item_row.doctype, item_row.name, "custom_upto_previous_billed_qty", previous_billed_qty);
    frappe.model.set_value(item_row.doctype, item_row.name, "custom_upto_previous_billed_amount", previous_billed_amount);
    // Trigger full calculation
    calculate_item_row(frm, item_row.doctype, item_row.name);
    frm.refresh_field('items');
}
// NEW: INVOICE ABSTRACT CALCULATIONS (ALL THREE: WO, CUMULATIVE, CURRENT)
frappe.ui.form.on('IOW Abstract', {
    total_qty: function(frm, cdt, cdn) {
        console.log("Basic Rate (total_qty) changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    wo_qty: function(frm, cdt, cdn) {
        console.log("WO Qty (wo_qty) changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    current_qty: function(frm, cdt, cdn) {
        console.log("Current Qty changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    cumulative_qty: function(frm, cdt, cdn) {
        console.log("Cumulative Qty changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    previous_qty: function(frm, cdt, cdn) {
        console.log("Previous Qty changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    gst: function(frm, cdt, cdn) {
        console.log("GST changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    form_render: function(frm, cdt, cdn) {
        setTimeout(() => {
            update_total_current_bill_amount(frm);
            update_total_previous_bill_amount(frm);
        }, 50);
    }
});
// Row add / remove handlers on the child table itself
frappe.ui.form.on('Purchase Invoice', {
    custom_invoice_abstract_add: function(frm) {
        update_total_current_bill_amount(frm);
        update_total_previous_bill_amount(frm);
    },
    custom_invoice_abstract_remove: function(frm) {
        update_total_current_bill_amount(frm);
        update_total_previous_bill_amount(frm);
    }
});
function calculate_abstract_row(frm, cdt, cdn) {
    const row = locals[cdt][cdn];
    if (!row) {
        console.warn("Row not found for calculation");
        return;
    }
    console.log("=== ABSTRACT CALCULATION START ===");
    console.log("Row Data:", row);
    // Get values safely
    const basic_rate = flt(row.total_qty) || 0; // Basic Rate (total_qty)
    const wo_qty = flt(row.wo_qty) || 0;
    const current_qty = flt(row.current_qty) || 0;
    const cumulative_qty = flt(row.cumulative_qty) || 0;
    const previous_qty = flt(row.previous_qty) || 0;
    const gst = flt(row.gst) || 0; // GST percentage (entered manually)
    // WO AMOUNT SECTION
    const wo_amount = basic_rate * wo_qty;
    frappe.model.set_value(cdt, cdn, "wo_amount", wo_amount);
    console.log(`WO Amount: ${basic_rate} × ${wo_qty} = ${wo_amount}`);
    const wo_gst_amount = wo_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "wo_gst_amount", wo_gst_amount);
    console.log(`WO GST Amount: ${wo_amount} × ${gst}% = ${wo_gst_amount}`);
    const wo_net_amount = wo_amount + wo_gst_amount;
    frappe.model.set_value(cdt, cdn, "wo_net_amount", wo_net_amount);
    console.log(`WO Net Amount: ${wo_amount} + ${wo_gst_amount} = ${wo_net_amount}`);
    // CUMULATIVE AMOUNT SECTION
    const cumulative_amount = basic_rate * cumulative_qty;
    frappe.model.set_value(cdt, cdn, "cumulative_amount", cumulative_amount);
    console.log(`Cumulative Amount: ${basic_rate} × ${cumulative_qty} = ${cumulative_amount}`);
    const cumulative_gst_amount = cumulative_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "cumulative_gst_amount", cumulative_gst_amount);
    console.log(`Cumulative GST Amount: ${cumulative_amount} × ${gst}% = ${cumulative_gst_amount}`);
    const cumulative_net_amount = cumulative_amount + cumulative_gst_amount;
    frappe.model.set_value(cdt, cdn, "cumulative_net_amount", cumulative_net_amount);
    console.log(`Cumulative Net Amount: ${cumulative_amount} + ${cumulative_gst_amount} = ${cumulative_net_amount}`);
    // PREVIOUS AMOUNT SECTION
    const previous_amount = basic_rate * previous_qty;
    frappe.model.set_value(cdt, cdn, "previous_amount", previous_amount);
    console.log(`Previous Amount: ${basic_rate} × ${previous_qty} = ${previous_amount}`);
    const previous_gst_amount = previous_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "previous_gst_amount", previous_gst_amount);
    console.log(`Previous GST Amount: ${previous_amount} × ${gst}% = ${previous_gst_amount}`);
    const previous_net_amount = previous_amount + previous_gst_amount;
    frappe.model.set_value(cdt, cdn, "previous_net_amount", previous_net_amount);
    console.log(`Previous Net Amount: ${previous_amount} + ${previous_gst_amount} = ${previous_net_amount}`);
    // CURRENT AMOUNT SECTION (NEW)
    const current_amount = basic_rate * current_qty;
    frappe.model.set_value(cdt, cdn, "current_amount", current_amount);
    console.log(`Current Amount: ${basic_rate} × ${current_qty} = ${current_amount}`);
    const current_gst_amount = current_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "current_gst_amount", current_gst_amount);
    console.log(`Current GST Amount: ${current_amount} × ${gst}% = ${current_gst_amount}`);
    const current_net_amount = current_amount + current_gst_amount;
    frappe.model.set_value(cdt, cdn, "current_net_amount", current_net_amount);
    console.log(`Current Net Amount: ${current_amount} + ${current_gst_amount} = ${current_net_amount}`);
    // Refresh custom_invoice_abstract table
    frm.refresh_field("custom_invoice_abstract");
    // Update total current bill amount after every row calculation
    update_total_current_bill_amount(frm);
    update_total_previous_bill_amount(frm);
    console.log("=== ABSTRACT CALCULATION END ===");
}
// HELPER FUNCTIONS (UNCHANGED)
function set_dynamic_naming_series(frm) {
    if (!frm.doc.custom_order_type) { frm.set_df_property('naming_series','hidden',1); return; }
    let s = '';
    switch(frm.doc.custom_order_type){
        case 'Service Request': s='{custom_company_letter}.-.{custom_bussiness_unit}.-.YYYY.-.SCBILL.-.{custom_job_code}.-.###';break;
        case 'Purchase Request': s='{custom_company_letter}.-.{custom_bussiness_unit}.-.YYYY.-.PCBILL.-.{custom_job_code}.-.###';break;
        case 'Asset Request': s='{custom_company_letter}.-.{custom_bussiness_unit}.-.YYYY.-.ACBILL.-.{custom_job_code}.-.###';break;
    }
    frm.set_df_property('naming_series','hidden',0);
    frm.set_df_property('naming_series','read_only',1);
    frm.set_value('naming_series',s);
}
function set_fields(frm){
    if(frm.doc.custom_order_type==='Asset Request'){
        frm.set_query("item_code","items",()=>({filters:{is_fixed_asset:1}}));
    }
    if(frm.doc.custom_order_type==="Purchase Request"){
        frm.set_query("item_code","items",()=>({filters:{is_stock_item:1}}));
    }
    if(frm.doc.custom_order_type==="Service Request"){
        $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class*="grid-add-row"]').hide();
        $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class*="grid-remove-rows"]').hide();
        frm.set_query("item_code","items",()=>({filters:{is_stock_item:0,is_fixed_asset:0}}));
        frm.set_query('supplier',()=>({filters:{custom_category_of_works:'Contractor'}}));
        frm.set_query('custom_work_order_list_invoice',()=>({filters:{custom_order_type:'Service Request'}}));
        frm.set_df_property('custom_pi', 'hidden', 0);
        frm.set_df_property('custom_purchase_invoice_payment_abstract', 'hidden', 0);
        frm.set_df_property('custom_bill_creation_details', 'hidden', 0);
        frm.set_df_property('custom_invoice_abstract', 'hidden', 0);
    } else {
        frm.set_df_property('custom_pi', 'hidden', 1);
        frm.set_df_property('custom_purchase_invoice_payment_abstract', 'hidden', 1);
        frm.set_df_property('custom_bill_creation_details', 'hidden', 1);
        frm.set_df_property('custom_invoice_abstract', 'hidden', 1);
    }
}
function update_reference_items(frm){
    if(!frm.doc.items?.length) return;
    const map={};
    frm.doc.items.forEach(i=>{
        const c=i.item_code;
        if(!map[c]) map[c]={item_code:c,item_name:i.item_name,qty:0,rate:i.rate,amount:0};
        map[c].qty = flt(map[c].qty)+flt(i.qty);
        map[c].amount = map[c].qty*flt(map[c].rate);
    });
    frm.clear_table('custom_reference_items');
    Object.values(map).forEach(r=>{
        const row=frm.add_child('custom_reference_items');
        row.item_code=r.item_code; row.item_name=r.item_name;
        row.qty=r.qty; row.rate=r.rate; row.amount=r.amount;
    });
    frm.refresh_field('custom_reference_items');
}
function calculate_item_row(frm, cdt, cdn) {
    const d = locals[cdt][cdn];
    if (!d) return;
    const amount = flt(d.qty) * flt(d.rate);
    frappe.model.set_value(cdt, cdn, 'amount', amount);
    const gstAmt = amount * flt(d.custom_gst || 0) / 100;
    frappe.model.set_value(cdt, cdn, 'custom_gst_amount', gstAmt);
    const totalVal = amount + gstAmt;
    frappe.model.set_value(cdt, cdn, 'custom_total_value', totalVal);
    frappe.model.set_value(cdt, cdn, 'custom_current_bill_qty', flt(d.qty));
    frappe.model.set_value(cdt, cdn, 'custom_current_bill_amount', totalVal);
    const prevQty = flt(d.custom_upto_previous_billed_qty || 0);
    const prevAmt = flt(d.custom_upto_previous_billed_amount || 0);
    frappe.model.set_value(cdt, cdn, 'custom_total_qty', flt(d.qty) + prevQty);
    frappe.model.set_value(cdt, cdn, 'custom_total_amount', totalVal + prevAmt);
}
// PURCHASE INVOICE ITEM HANDLERS (UNCHANGED)
frappe.ui.form.on('Purchase Invoice Item', {
    qty: function (frm, cdt, cdn) { calculate_item_row(frm, cdt, cdn); },
    rate: function (frm, cdt, cdn) { calculate_item_row(frm, cdt, cdn); },
    custom_gst: function (frm, cdt, cdn) { calculate_item_row(frm, cdt, cdn); },
    form_render: function (frm, cdt, cdn) {
        const ot = frm.doc.custom_order_type;
        const row = locals[cdt][cdn];
        const gridRow = cur_frm.fields_dict.items.grid.grid_rows[row.idx - 1];
        const serviceFields = [
            'custom_gst','custom_gst_amount','custom_total_value',
            'custom_current_bill_qty','custom_upto_previous_billed_qty',
            'custom_total_qty','custom_current_bill_amount',
            'custom_upto_previous_billed_amount','custom_total_amount',
            'custom_description'
        ];
        const hide = f => gridRow.docfields.find(df=>df.fieldname===f).hidden = 1;
        const show = f => gridRow.docfields.find(df=>df.fieldname===f).hidden = 0;
        if (ot === "Service Request") {
            serviceFields.forEach(show);
            ['custom_upto_previous_billed_qty','custom_upto_previous_billed_amount'].forEach(f => {
                const df = gridRow.docfields.find(d=>d.fieldname===f);
                if (df) df.read_only = 1;
            });
        } else {
            serviceFields.forEach(hide);
        }
        cur_frm.refresh_field('items');
    }
});
// PAYMENT ABSTRACT HANDLERS
frappe.ui.form.on('Purchase Invoice Payment Abstract', {
    current_bill: function (frm, cdt, cdn) {
        const child = locals[cdt][cdn];
        const prev = flt(child.previous_bill || 0);
        const cur = flt(child.current_bill || 0);
        frappe.model.set_value(cdt, cdn, "total_value_upto_this_bill", prev + cur);
        // NEW: Automatically set select_type based on current_bill sign
        if (cur < 0) {
            frappe.model.set_value(cdt, cdn, "select_type", "Deduction");
        } else {
            frappe.model.set_value(cdt, cdn, "select_type", "Addition");
        }
        _recalculate_payment_groups(frm, child.idx);
        if (child.idx === 3) {
            _update_row18_from_c(frm);
            _update_row21_from_row3(frm);
            _update_row23_retention(frm);
        }
        if ([3, 18].includes(child.idx)) {
            _update_row20_current(frm);
        }
        // Update Row 35 if any row 20–34 changes
        if (child.idx >= 20 && child.idx <= 34) {
            _update_row35_total_deductions(frm);
        }
        // Update Total Release if any row 36–49 changes
        if (child.idx >= 36 && child.idx <= 49) {
            _update_total_release(frm);
        }
    },
    previous_bill: function (frm, cdt, cdn) {
        const child = locals[cdt][cdn];
        const prev = flt(child.previous_bill || 0);
        const cur = flt(child.current_bill || 0);
        frappe.model.set_value(cdt, cdn, "total_value_upto_this_bill", prev + cur);
        _recalculate_payment_groups(frm, child.idx);
        if (child.idx >= 20 && child.idx <= 34) {
            _update_row35_total_deductions(frm);
        }
        if (child.idx >= 36 && child.idx <= 49) {
            _update_total_release(frm);
        }
    },
    per: function (frm, cdt, cdn) {
        const child = locals[cdt][cdn];
        const pct = flt(child.per);
        const rows = frm.doc.custom_purchase_invoice_payment_abstract;
        const baseRow = rows[6];
        const baseVal = flt(baseRow ? baseRow.current_bill : 0);
        const setCur = v => frappe.model.set_value(cdt, cdn, "current_bill", v);
        const idx = child.idx;
        if ([4,5,6].includes(idx)) setCur(baseVal * pct / 100);
        if (idx === 9) {
            const rowC = rows[2];
            setCur(-flt(rowC ? rowC.current_bill : 0) * pct / 100);
        }
        if (idx === 10) setCur(flt(rows[0] ? rows[0].current_bill : 0) * pct / 100);
        if (idx === 11) setCur(-baseVal * pct / 100);
        if (idx === 12) setCur(pct * flt(frm.doc.custom_basic_amount) / 100);
        if (idx === 18) {
            _update_row18_from_c(frm);
            _update_row20_percentage(frm);
        }
        if (idx === 21) {
            _update_row21_from_row3(frm);
        }
        if ([3, 18, 21].includes(idx)) {
            _update_row20_current(frm);
        }
        if (idx >= 20 && idx <= 34) {
            _update_row35_total_deductions(frm);
        }
        if (idx >= 36 && idx <= 49) {
            _update_total_release(frm);
        }
        if ([9,10,11,12].includes(idx)) _recalculate_payment_groups(frm, idx);
    }
});
// Row 18: % of Row C
function _update_row18_from_c(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 18) return;
    const rowC = rows[2];
    const rowI = rows[17];
    const cCur = flt(rowC ? rowC.current_bill : 0);
    const pct = flt(rowI ? rowI.per : 0);
    const newCur = cCur * pct / 100;
    frappe.model.set_value(rowI.doctype, rowI.name, "current_bill", newCur);
}
// Row 20: 100% - Row 18 %
function _update_row20_percentage(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 20) return;
    const rowI = rows[17];
    const row20 = rows[19];
    const iPct = flt(rowI ? rowI.per : 0);
    const newPct = 100 - iPct;
    frappe.model.set_value(row20.doctype, row20.name, "per", newPct);
}
// Row 20: -(C - I)
function _update_row20_current(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 20) return;
    const rowC = rows[2];
    const rowI = rows[17];
    const row20 = rows[19];
    const cCur = flt(rowC ? rowC.current_bill : 0);
    const iCur = flt(rowI ? rowI.current_bill : 0);
    const newCur = -(cCur - iCur);
    frappe.model.set_value(row20.doctype, row20.name, "current_bill", newCur);
    const prev = flt(row20.previous_bill || 0);
    frappe.model.set_value(row20.doctype, row20.name, "total_value_upto_this_bill", newCur + prev);
}
// Row 21: - (Row 3 × per%)
function _update_row21_from_row3(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 21) return;
    const row3 = rows[2];
    const row21 = rows[20];
    const base = flt(row3 ? row3.current_bill : 0);
    const pct = flt(row21 ? row21.per : 0);
    const newCur = - (base * pct / 100);
    frappe.model.set_value(row21.doctype, row21.name, "current_bill", newCur);
    const prev = flt(row21.previous_bill || 0);
    frappe.model.set_value(row21.doctype, row21.name, "total_value_upto_this_bill", newCur + prev);
}
// Row 23: - (Row 3 × 5%)
function _update_row23_retention(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 23) return;
    const row3 = rows[2];
    const row23 = rows[22];
    const base = flt(row3 ? row3.current_bill : 0);
    const newCur = - (base * 5 / 100);
    frappe.model.set_value(row23.doctype, row23.name, "current_bill", newCur);
    const prev = flt(row23.previous_bill || 0);
    frappe.model.set_value(row23.doctype, row23.name, "total_value_upto_this_bill", newCur + prev);
}
// Row 35 – Total Basic Deductions = Sum(Rows 20 to 34)
function _update_row35_total_deductions(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 35) return;
    let curSum = 0, prevSum = 0, totSum = 0;
    for (let i = 19; i <= 33; i++) { // idx 20 to 34 → 0-based 19 to 33
        const r = rows[i];
        if (r) {
            curSum += flt(r.current_bill || 0);
            prevSum += flt(r.previous_bill || 0);
            totSum += flt(r.total_value_upto_this_bill || 0);
        }
    }
    const row35 = rows[34]; // idx = 35
    if (row35) {
        frappe.model.set_value(row35.doctype, row35.name, "current_bill", curSum);
        frappe.model.set_value(row35.doctype, row35.name, "previous_bill", prevSum);
        frappe.model.set_value(row35.doctype, row35.name, "total_value_upto_this_bill", totSum);
    }
}
// NEW: Total Release = Sum(Rows 36 to 49) i.e., L1 to L13
function _update_total_release(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 50) return;
    let curSum = 0, prevSum = 0, totSum = 0;
    for (let i = 35; i <= 48; i++) { // idx 36 to 49 → 0-based 35 to 48 (L1 to L13)
        const r = rows[i];
        if (r) {
            curSum += flt(r.current_bill || 0);
            prevSum += flt(r.previous_bill || 0);
            totSum += flt(r.total_value_upto_this_bill || 0);
        }
    }
    const row_total = rows[49]; // Total Release (L)
    if (row_total) {
        frappe.model.set_value(row_total.doctype, row_total.name, "current_bill", curSum);
        frappe.model.set_value(row_total.doctype, row_total.name, "previous_bill", prevSum);
        frappe.model.set_value(row_total.doctype, row_total.name, "total_value_upto_this_bill", totSum);
    }
}
// RECALCULATE GROUPS
function _recalculate_payment_groups(frm, changedIdx) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    const updateGroup = (srcIdxs, tgtIdx) => {
        let curSum = 0, prevSum = 0, totSum = 0;
        srcIdxs.forEach(i => {
            const r = rows[i];
            curSum += flt(r.current_bill || 0);
            prevSum += flt(r.previous_bill || 0);
            totSum += flt(r.total_value_upto_this_bill || 0);
        });
        const tgt = rows[tgtIdx];
        if (tgt) {
            frappe.model.set_value(tgt.doctype, tgt.name, "current_bill", curSum);
            frappe.model.set_value(tgt.doctype, tgt.name, "previous_bill", prevSum);
            frappe.model.set_value(tgt.doctype, tgt.name, "total_value_upto_this_bill", totSum);
        }
    };
    if ([1,2].includes(changedIdx)) updateGroup([0,1], 2);
    if ([4,5,6].includes(changedIdx)) updateGroup([3,4,5], 6);
    if ([3,7].includes(changedIdx)) updateGroup([2,6], 7);
    if ([9,10,11,12].includes(changedIdx)) updateGroup([8,9,10,11], 12);
    if ([14,15].includes(changedIdx)) updateGroup([13,14], 15);
    if ([8,13,16].includes(changedIdx)) updateGroup([7,12,15], 16);
    if ([18,19,20,21].includes(changedIdx)) updateGroup([17,18,19,20], 21);
    if ([24,25,26].includes(changedIdx)) updateGroup([23,24,25], 26);
    if ([28,29].includes(changedIdx)) updateGroup([27,28], 29);
    if ([31,32].includes(changedIdx)) updateGroup([30,31], 32);
    if ([37].includes(changedIdx)) updateGroup([36], 38);
    if ([17,22,27,30,33,34,31,39].includes(changedIdx)) updateGroup([16,21,26,29,32,33,30,38], 39);
    // Row 35 & Total Release handled separately
    frm.refresh_field('custom_purchase_invoice_payment_abstract');
}
function change_route(frm, doctype, docname){ frappe.set_route("Form", doctype, docname); }
*/

//till invoice tab working code and before Payment Abstract tab inside updated bill creation detail table in payment statement table
/*
var measurement_list = [];
frappe.ui.form.on('Purchase Invoice', {
    custom_work_order_list_invoice: function (frm) {
        // CLEAR ALL RELEVANT CHILD TABLES
        [
            'items',
            'custom_purchase_invoice_payment_abstract',
            'custom_bill_creation_details',
            'custom_pi', // Measurement Entry
            'custom_invoice_abstract', // Invoice Abstract
            'custom_invoicebill'
        ].forEach(t => {
            frm.clear_table(t);
            frm.refresh_field(t);
        });
   
        if (!frm.doc.custom_work_order_list_invoice) return;
        const wo = frm.doc.custom_work_order_list_invoice;
   
        // Work Order Value
        frm.call({
            method: "ect_infra_customizations.ect_infra_customizations.api.work_order_value",
            args: { work_order: wo },
            callback: r => r && r.message && frm.set_value("custom_work_order_value", r.message)
        });
   
        // Items + Measurement Entry + Invoice Abstract
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.get_workorder_item',
            args: { invoice: wo },
            async: false,
            callback: function (res) {
                if (!res || !res.message) return;
           
                console.log("Items received from API:", res.message);
                // Store the workorder items for later use in sync
                frm.workorder_items = res.message;
           
                res.message.forEach((itm, index) => {
                    console.log(`\n--- Processing Item ${index + 1} ---`);
                    console.log("Raw Item Data:", itm);
                    const pi_row = frm.add_child('custom_pi', {
                        service_code: itm.item_code,
                        description: itm.description,
                        uom: itm.uom,
                        nos: '',
                        breadth: '',
                        length: '',
                        depth: '',
                        total_qty: '',
                        current_billed_qty: '',
                        previous_billed_qty: 0,
                        cumulative_billed_qty: ''
                    });
               
                    console.log("Measurement Row Added:", pi_row);
                    // Invoice Abstract Row (custom_invoice_abstract) - SIMILAR FIELD NAMES
                    console.log("Adding to 'custom_invoice_abstract' child table...");
                    const abstract_row = frm.add_child('custom_invoice_abstract', {
                        service_code: itm.item_code,
                        description: itm.description,
                        uom: itm.uom,
                        total_qty: itm.rate,
                        sac_code: itm.gst_hsn_code,
                        wo_qty: itm.qty,
                        previous_qty: 0 // Set to 0 initially
                    });
               
                    console.log("Invoice Abstract Row Added:", abstract_row);
                });
           
                //frm.refresh_field('items');
                frm.refresh_field('custom_pi');
                frm.refresh_field('custom_invoice_abstract');
                //Sync measurement to abstract + calculate total current bill amount
                setTimeout(() => {
                    sync_measurement_to_abstract(frm);
                    update_total_current_bill_amount(frm);
                    update_total_previous_bill_amount(frm);
                    update_invoice_bill_row_A(frm);
                }, 500);
            }
        });
        // Payment Abstract (unchanged)
        const descs = [
            "The Estimated amount For the Work Executed",
            "Amount reflecting adjusment in Price (For Price Esclation)",
            "<b><span style='color: green;'>The Total Value Of work Executed after adjusting the Price esclation</span></b>",
            "SGST","CGST","IGST",
            "<b><span style='color: green;'>TAX VALUE</span></b>",
            "<b><span style='color: green;'>TOTAL Value of Work Executed (Including GST)</span></b>",
            "TDS","Professional Charges","Cess","Other Taxes",
            "<b><span style='color: red;'>TOTAL STATUARY DEDUCTIONS</span></b>",
            "TCS","Other Taxes",
            "<b><span style='color: green;'>TOTAL OTHER TAXES</span></b>",
            "<b><span style='color: green;'>Gross Total incl. of all Taxes</span></b>",
            "Payment recommended for release from Basic value & __% (A)",
            "Mobilization of advance Payment",
            "Payment Hold Basic value",
            "Recovery against Moblization advance -Basic",
            "Recovery against Moblization advance -Tax",
            "Retention amount from Basic",
            "Interest on the Mobilzation advance",
            "PF - Deductions",
            "Material Issued on Deduction Basis",
            "Recovery from Bills Towards Machinery Damage / Service Charges",
            "Deduction from Bills for Non-Compliance with Safety / Quality Standards",
            "Recovery of Material Loss from Agency Bills",
            "Deduction from Bills Towards Machinery Hire Charges",
            "Payment Hold - GST of Running Bills",
            "Payment Hold change of scope",
            "Payment Hold Price Esclation", "Payment Deductions Against Running Bills",
            "<b><span style='color: red;'>TOTAL BASIC DEDUCTIONS</span></b>",
            "Amount Release against Hold-up Amount",
            "Amount Release against Running Bill Balance Amount",
            "Amount Release against Material Hold Amount",
            "Amount Release against Service Hold Amount",
            "Amount Release against PF Hold Amount",
            "Amount Release against Compliance with Safety / Quality Standards",
            "Amount Release against Vendor Performance",
            "Amount Release against Change of scope",
            "Amount Release against GST Hold-up Amount",
            "Amount Release against Price Esclation",
            "Amount Release against Retention",
            "Amount Release against Machinery Damage rectification by vendor",
            "Amount Release against interest recovery",
            "<b><span style='color: green;'>Total Release</span></b>",
            "<b><span style='color: green;'>Net Amount</span></b>",
            "<b><span style='color: green;'>Net Payable Amount</span></b>"
        ];
        const sinos = ["A","B","C","D1","D2","D3","D","E","F1","F2","F3","F4","F","G1","G2","G","H","I","J","K1","K2","K3","K4","K5","K6","K7","K8","K9","K10","K11","K12","K13","K14","K15","K",
                       "L1","L2","L3","L4","L5","L6","L7","L8","L9","L10","L11","L12","L13","L","M","N"];
        descs.forEach((d,i) => d && frm.add_child('custom_purchase_invoice_payment_abstract', {description:d, sino:sinos[i]}));
        frm.refresh_field('custom_purchase_invoice_payment_abstract');

        // INVOICE/BILL ABSTRACT (NEW HARDCODED) 
        const invoice_bill_data = [
            { sino: "A", description: "<b>Total value of work done</b>" },
            { sino: "B1", description: "SGST" },
            { sino: "B2", description: "CGST" },
            { sino: "B3", description: "IGST" },
            { sino: "B", description: "<b>Tax Value</b>" },
            { sino: "C", description: "<b>Total Value of Work Executed (Including GST)</b>" },
            { sino: "D", description: "Other Taxes - Deductions" },
            { sino: "E", description: "Other Taxes - Collections" },
            { sino: "F", description: "<b>Gross Total incl. of all Taxes</b>" },
            { sino: "G", description: "<b>Total Basic Deduction</b>" },
            { sino: "H", description: "<b>Release amount from Basic Deduction</b>" },
            { sino: "I", description: "<b>Net Payable Amount</b>" }
        ];

        frm.clear_table('custom_invoicebill');
        invoice_bill_data.forEach(item => {
            const row = frm.add_child('custom_invoicebill');
            row.sino = item.sino;
            row.description = item.description;
        });
        frm.refresh_field('custom_invoicebill');
   
        // Previous Bill Nos (unchanged)
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.get_previous_billno',
            args: { invoice: wo },
            async: false,
            callback: function (res) {
                if (!res || !res.message) return;
                res.message.forEach(b => {
                    if (b.name && b.name !== frm.doc.name) {
                        frm.add_child('custom_bill_creation_details', {
                            work_order_no: b.custom_work_order_list_invoice,
                            bill_no: b.name,
                            bill_amount: b.grand_total,
                            vendor_invoice_no: b.custom_vendor_invoice_no,
                            vendor_invoice_amount: b.custom_vendor_invoice_amount
                        });
                    }
                });
                frm.refresh_field('custom_bill_creation_details');
                // Calculate cumulative previous billed qty and amount from all previous bills
                const previous_bills = res.message || [];
                let qty_map = {};
                let amount_map = {};
                previous_bills.forEach(b => {
                    if (b.name && b.name !== frm.doc.name) {
                        frappe.call({
                            method: "frappe.client.get",
                            args: {
                                doctype: "Purchase Invoice",
                                name: b.name
                            },
                            async: false,
                            callback: function(r) {
                                if (r.message) {
                                    const prev_doc = r.message;
                                    prev_doc.items.forEach(it => {
                                        const code = it.item_code;
                                        if (!qty_map[code]) qty_map[code] = 0;
                                        qty_map[code] += flt(it.qty) || 0;
                                        if (!amount_map[code]) amount_map[code] = 0;
                                        amount_map[code] += flt(it.amount) || 0;
                                    });
                                }
                            }
                        });
                        // NEW: Fetch corresponding Payment Entry details
                        frappe.call({
                            method: "frappe.client.get_list",
                            args: {
                                doctype: "Payment Entry",
                                filters: [
                                    ["Payment Entry Reference", "reference_doctype", "=", "Purchase Invoice"],
                                    ["Payment Entry Reference", "reference_name", "=", b.name]
                                ],
                                fields: ["name", "total_allocated_amount", "reference_no", "reference_date"],
                                limit: 1 // Assuming one primary Payment Entry per bill; adjust if multiple
                            },
                            async: false,
                            callback: function(pe_r) {
                                if (pe_r.message && pe_r.message.length > 0) {
                                    const pe = pe_r.message[0];
                                    // Find the corresponding row in custom_bill_creation_details
                                    const details = frm.doc.custom_bill_creation_details || [];
                                    const detail_row = details.find(d => d.bill_no === b.name);
                                    if (detail_row) {
                                        frappe.model.set_value(detail_row.doctype, detail_row.name, "total_allocated_amount_inr", flt(pe.total_allocated_amount) || 0);
                                        frappe.model.set_value(detail_row.doctype, detail_row.name, "cheque_reference_no", pe.reference_no || '');
                                        frappe.model.set_value(detail_row.doctype, detail_row.name, "cheque_reference_date", pe.reference_date || '');
                                    }
                                }
                            }
                        });
                    }
                });
                // Apply the cumulative sums to the current form
                const meas = frm.doc.custom_pi || [];
                const abstracts = frm.doc.custom_invoice_abstract || [];
                meas.forEach(mea => {
                    const code = mea.service_code;
                    mea.previous_billed_qty = qty_map[code] || 0;
                });
                abstracts.forEach(abs => {
                    const code = abs.service_code;
                    abs.previous_qty = qty_map[code] || 0;
                });
                frm.refresh_field('items');
                frm.refresh_field('custom_pi');
                frm.refresh_field('custom_invoice_abstract');
                frm.refresh_field('custom_bill_creation_details'); // Refresh after setting payment details
                // Re-sync after previous billed qty is updated
                setTimeout(() => {
                    sync_measurement_to_abstract(frm);
                    update_total_current_bill_amount(frm);
                    update_total_previous_bill_amount(frm);
                }, 500);
            }
        });
    },
    // Other handlers unchanged...
    custom_project_code: function (frm) {
        if (frm.doc.custom_project_code && frm.doc.custom_order_type === "Service Request") {
            frm.call({
                method: "ect_infra_customizations.ect_infra_customizations.api.get_supplier",
                args: { project_code: frm.doc.custom_project_code },
                callback: r => r && r.message && frm.set_query("supplier", () => ({
                    filters: { custom_category_of_works: "Contractor", name: ['in', r.message] }
                }))
            });
        } else if (!frm.doc.custom_project_code) {
            frappe.msgprint(__("Please Select a Project Code"));
        }
    },
    supplier: function (frm) {
        if (frm.doc.supplier && frm.doc.custom_project_code) {
            frm.call({
                method: "ect_infra_customizations.ect_infra_customizations.api.get_workorderlist",
                args: { project_code: frm.doc.custom_project_code, supplier: frm.doc.supplier },
                async: false,
                callback: r => r && r.message && frm.set_query('custom_work_order_list_invoice', () => ({
                    filters: { custom_order_type: 'Service Request', name: ['in', r.message] }
                }))
            });
        }
    },
    custom_order_type: function (frm) {
        set_dynamic_naming_series(frm);
        set_fields(frm);
    },
    refresh: function (frm) {
        setTimeout(() => {
            frm.page.remove_inner_button('Payment', 'Create');
            frm.page.inner_toolbar.find('[data-label="Payment"]').closest('li').remove();
        }, 500);
        frm.set_query('supplier', () => ({ filters: { workflow_state: "Authorized" } }));
        frm.set_query("custom_project_code", () => ({ filters: { company: frm.doc.company } }));
        $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class="row-index sortable-handle col"]').css("pointer-events","none");
        set_dynamic_naming_series(frm);
        set_fields(frm);
   
        if (frm.doc.docstatus === 0) {
            frm.add_custom_button(__("Work Order"), function () {
                if (!frm.doc.custom_work_order_list_invoice) {
                    frappe.msgprint(__("Need To set the work Order Value"));
                    return;
                }
                let bill_amt = 0, basic_amt = 0;
                frm.doc.items.forEach(r => {
                    bill_amt += flt(r.custom_current_bill_amount);
                    basic_amt += flt(r.amount);
                });
                frm.set_value("custom_current_bill_amount", bill_amt);
                frm.set_value("custom_basic_amount", basic_amt);
                const abs = frm.doc.custom_purchase_invoice_payment_abstract;
                if (abs && abs[0]) frappe.model.set_value(abs[0].doctype, abs[0].name, "current_bill", bill_amt);
                frappe.call({
                    method: 'ect_infra_customizations.ect_infra_customizations.api.previous_payment_invoice',
                    args: { invoice: frm.doc.custom_work_order_list_invoice },
                    async: false,
                    callback: r => {
                        if (r && r.message) {
                            const prev = r.message;
                            const child = frm.doc.custom_purchase_invoice_payment_abstract;
                            prev.forEach((p,i) => {
                                if (child && child[i]) {
                                    child[i].previous_bill = p.total;
                                    if (child[i].current_bill) {
                                        child[i].total_value_upto_this_bill = flt(child[i].previous_bill) + flt(child[i].current_bill);
                                    }
                                }
                            });
                            frm.refresh_field('custom_purchase_invoice_payment_abstract');
                        }
                    }
                });
            });
        }
   
        if (frm.doc.docstatus === 1) {
            frm.add_custom_button(__("Sales Order"), function () {
                let d = new frappe.ui.Dialog({
                    title: __('Enter Customer details'),
                    fields: [{ label: __('Customer'), fieldname: 'customer', fieldtype: 'Link', options: 'Customer', reqd: 1 }],
                    size: 'small',
                    primary_action_label: __('Submit'),
                    primary_action: v => {
                        frappe.call({
                            method: "ect_infra_customizations.ect_infra_customizations.api.create_sales_order",
                            args: { doc: frm.doc, customer: v.customer },
                            async: false,
                            callback: r => r && r.message && change_route(frm, r.message.doctype, r.message.so_id)
                        });
                        d.hide();
                    }
                });
                d.show();
            }, __("Create")).addClass("btn-primary");
        }
   
        const wf = frm.doc.workflow_state;
        const map = { "Waiting For Approval":"set_Statebill","Rejected":"set_Rejectedbill","Resent":"set_Resentbill","Authorized":"set_Approvedbill" };
        if (map[wf]) {
            frappe.call({
                method: `ect_infra_customizations.ect_infra_customizations.api.${map[wf]}`,
                args: { docname: frm.doc.name },
                callback: () => {}
            });
        }
    },
    after_save: function (frm) {
        frm.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.create_billregister',
            args: { docname: frm.doc.name, creator: frm.doc.owner },
            async: false,
            callback: () => {}
        });
    },
    before_save: function (frm) {
        const abs = frm.doc.custom_purchase_invoice_payment_abstract;
        if (abs && abs.length > 8) frm.set_value("custom_vendor_invoice_amount", abs[8].current_bill);
        update_reference_items(frm);
    },
    before_submit: function () { measurement_list = []; }
});
// NEW: SYNC MEASUREMENT → ABSTRACT
function sync_measurement_to_abstract(frm) {
    const meas_rows = frm.doc.custom_pi || [];
    const abs_rows = frm.doc.custom_invoice_abstract || [];
    if (!meas_rows.length || !abs_rows.length) return;
    meas_rows.forEach((meas, i) => {
        const abs = abs_rows[i];
        if (!abs) return;
        frappe.model.set_value(abs.doctype, abs.name, "current_qty", flt(meas.current_billed_qty) || 0);
        frappe.model.set_value(abs.doctype, abs.name, "previous_qty", flt(meas.previous_billed_qty) || 0);
        frappe.model.set_value(abs.doctype, abs.name, "cumulative_qty", flt(meas.cumulative_billed_qty) || 0);
    });
    frm.refresh_field('custom_invoice_abstract');
    console.log("Synced Measurement → Invoice Abstract (Current/Previous/Cumulative Qty)");
}

// NEW: Update Row A (from Row C) + B1/B2/B3 (from SGST/CGST/IGST)
function update_invoice_bill_row_A(frm) {
    const pay_rows = frm.doc.custom_purchase_invoice_payment_abstract || [];
    const bill_rows = frm.doc.custom_invoicebill || [];

    // Row A → Payment Abstract Row C (index 2)
    const row_C = pay_rows[2];
    const total_work_value = row_C ? flt(row_C.current_bill) : 0;
    const row_A = bill_rows.find(r => r.sino === "A");
    if (row_A) frappe.model.set_value(row_A.doctype, row_A.name, "amount", total_work_value);

    // B1 → SGST (Payment Abstract Row D1 → index 3)
    const sgst = pay_rows[3] ? flt(pay_rows[3].current_bill) : 0;
    const row_B1 = bill_rows.find(r => r.sino === "B1");
    if (row_B1) frappe.model.set_value(row_B1.doctype, row_B1.name, "amount", sgst);

    // B2 → CGST (Payment Abstract Row D2 → index 4)
    const cgst = pay_rows[4] ? flt(pay_rows[4].current_bill) : 0;
    const row_B2 = bill_rows.find(r => r.sino === "B2");
    if (row_B2) frappe.model.set_value(row_B2.doctype, row_B2.name, "amount", cgst);

    // B3 → IGST (Payment Abstract Row D3 → index 5)
    const igst = pay_rows[5] ? flt(pay_rows[5].current_bill) : 0;
    const row_B3 = bill_rows.find(r => r.sino === "B3");
    if (row_B3) frappe.model.set_value(row_B3.doctype, row_B3.name, "amount", igst);

    // 🔥 NEW: Row B (Tax Value) = B1 + B2 + B3
    const tax_value = sgst + cgst + igst;
    const row_B = bill_rows.find(r => r.sino === "B");
    if (row_B) frappe.model.set_value(row_B.doctype, row_B.name, "amount", tax_value);

    // 🔥 NEW: Row C (Total incl GST) = A + B
    const total_incl_gst = total_work_value + tax_value;
    const row_C_invoice = bill_rows.find(r => r.sino === "C");
    if (row_C_invoice) frappe.model.set_value(row_C_invoice.doctype, row_C_invoice.name, "amount", total_incl_gst);

    // Row D (Other Taxes - Deductions) → Payment Abstract Row F (TOTAL STATUARY DEDUCTIONS) → index 12
    const statutory_deductions = pay_rows[12] ? flt(pay_rows[12].current_bill) : 0;
    const row_D = bill_rows.find(r => r.sino === "D");
    if (row_D) frappe.model.set_value(row_D.doctype, row_D.name, "amount", statutory_deductions);

    // Row E (Other Taxes - Collections) → Payment Abstract Row G (TOTAL OTHER TAXES) → index 15
    const other_taxes = pay_rows[15] ? flt(pay_rows[15].current_bill) : 0;
    const row_E = bill_rows.find(r => r.sino === "E");
    if (row_E) frappe.model.set_value(row_E.doctype, row_E.name, "amount", other_taxes);

    // Row F → Gross Total incl. of all Taxes (index 16)
    const gross_total = pay_rows[16] ? flt(pay_rows[16].current_bill) : 0;
    const row_F = bill_rows.find(r => r.sino === "F");
    if (row_F) frappe.model.set_value(row_F.doctype, row_F.name, "amount", gross_total);

    // Row G → TOTAL BASIC DEDUCTIONS (index 34)
    const basic_deductions = pay_rows[34] ? flt(pay_rows[34].current_bill) : 0;
    const row_G = bill_rows.find(r => r.sino === "G");
    if (row_G) frappe.model.set_value(row_G.doctype, row_G.name, "amount", basic_deductions);

    // Row H → Total Release (index 48)
    const release_amount = pay_rows[48] ? flt(pay_rows[48].current_bill) : 0;
    const row_H = bill_rows.find(r => r.sino === "H");
    if (row_H) frappe.model.set_value(row_H.doctype, row_H.name, "amount", release_amount);

    // Row I → Net Payable = F + G + H
    const net_payable = gross_total + basic_deductions + release_amount;
    const row_I = bill_rows.find(r => r.sino === "I");
    if (row_I) frappe.model.set_value(row_I.doctype, row_I.name, "amount", net_payable);

    frm.refresh_field('custom_invoicebill');
    console.log(`Invoice/Bill Updated → A:${total_work_value} | B1:${sgst} | B2:${cgst} | B3:${igst} | B:${tax_value} | C:${total_incl_gst}`);
}

// TOTAL CURRENT BILL AMOUNT (sum of current_amount)
function update_total_current_bill_amount(frm) {
    const rows = frm.doc.custom_invoice_abstract || [];
    let total = 0;
    rows.forEach(r => total += flt(r.current_amount) || 0);
    frm.set_value("custom_total_current_bill_amount", total);
    console.log(`Total Current Bill Amount = ${total}`);
    // ---- NEW: push the total into Payment Abstract (first row) ----
    const pay_rows = frm.doc.custom_purchase_invoice_payment_abstract || [];
    if (pay_rows[0]) {
        frappe.model.set_value(pay_rows[0].doctype, pay_rows[0].name, "current_bill", total);
        frm.refresh_field('custom_purchase_invoice_payment_abstract');
    }
    update_invoice_bill_row_A(frm);
}
// TOTAL PREVIOUS BILL AMOUNT (sum of previous_amount)
function update_total_previous_bill_amount(frm) {
    const rows = frm.doc.custom_invoice_abstract || [];
    let total = 0;
    rows.forEach(r => total += flt(r.previous_amount) || 0);
    frm.set_value("custom_total_previous_bill_amount", total);
    console.log(`Total Previous Bill Amount = ${total}`);
    const pay_rows = frm.doc.custom_purchase_invoice_payment_abstract || [];
    if (pay_rows[0]) {
        frappe.model.set_value(pay_rows[0].doctype, pay_rows[0].name, "previous_bill", total);
        frm.refresh_field('custom_purchase_invoice_payment_abstract');
    }
}
//frappe.ui.form.on('Purchase Invoice Measurement Entry', {
frappe.ui.form.on('PI', {
    // ✅ CORRECT: This targets the custom_pi child table fields
    nos: function(frm, cdt, cdn) {
        console.log("Nos changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    },
    length: function(frm, cdt, cdn) {
        console.log("Length changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    },
    breadth: function(frm, cdt, cdn) {
        console.log("Breadth changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    },
    depth: function(frm, cdt, cdn) {
        console.log("Depth changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    }
});
// MAIN CALCULATION + VALIDATION (TOTAL QTY vs WO QTY)
function calculate_measurement_qty(frm, cdt, cdn) {
    const row = locals[cdt][cdn];
    if (!row) return;
    console.log("=== MEASUREMENT CALCULATION START ===");
    console.log("Row Data:", row);
    // ---- PREVENT OVER-WRITE WHILE USER IS TYPING
    const enteredFields = ['nos', 'length', 'breadth', 'depth'];
    const anyEmpty = enteredFields.some(f => row[f] === '' || row[f] === null);
    if (anyEmpty) {
        // At least one dimension is still blank → user is entering data.
        // Do NOT calculate yet – just exit.
        return;
    }
    // ---- INPUT VALUES ----
    const nos = flt(row.nos) || 0;
    const length= flt(row.length) || 0;
    const breadth=flt(row.breadth) || 0;
    const depth = flt(row.depth) || 0;
    const previous_billed_qty = flt(row.previous_billed_qty) || 0;
    // ---- PROPOSED TOTAL QTY ----
    const proposed_total_qty = nos * length * breadth * depth;
    // ---- WORK ORDER QTY (from IOW Abstract) ----
    const idx = row.idx - 1; // 0-based index
    const abs_rows = frm.doc.custom_invoice_abstract || [];
    const abs_row = abs_rows[idx];
    if (!abs_row) {
        console.warn("No corresponding abstract row found");
        return;
    }
    const work_order_qty = flt(abs_row.wo_qty) || 0;
    // ---- VALIDATION: TOTAL QTY MUST NOT EXCEED WORK ORDER QTY ----
    if (proposed_total_qty > work_order_qty) {
        const msg = __("Total Qty exceeds the work order quantity.");
        // 1. Normal pop-up alert
        frappe.msgprint(msg);
        // 2. Persistent green indicator at the bottom of the page
        frappe.show_alert({
            message: msg,
            indicator: 'red'
        }, 8); // stays for 8 seconds (optional – set 0 for indefinite)
        console.log(`Validation failed: Proposed total_qty ${proposed_total_qty} > Work order qty ${work_order_qty}`);
        // Reset the field that triggered the calculation (keeps UI clean)
        const field = frappe.utils.get_field_name_from_event(cur_frm, cdt, cdn);
        if (field) {
            frappe.model.set_value(cdt, cdn, field, flt(row[field]) || 0);
        }
        return; // BLOCK FURTHER CALCULATION
    }
    // ---- UPDATE MEASUREMENT FIELDS ----
    frappe.model.set_value(cdt, cdn, "total_qty", proposed_total_qty);
    frappe.model.set_value(cdt, cdn, "current_billed_qty", proposed_total_qty);
    frappe.model.set_value(cdt, cdn, "cumulative_billed_qty", proposed_total_qty + previous_billed_qty);
    frm.refresh_field("custom_pi");
    console.log(`Updated Total Qty: ${proposed_total_qty} | Current: ${proposed_total_qty} | Cumulative: ${proposed_total_qty + previous_billed_qty}`);
    //sync_with_items_table(frm, row);
    // ---- Sync with Items (only this row) ----
    sync_single_measurement_to_items(frm, row);
    setTimeout(() => {
        sync_measurement_to_abstract(frm);
        update_total_current_bill_amount(frm);
        update_total_previous_bill_amount(frm);
    }, 100);
}
// NEW: Sync **only** the edited measurement row to Items table
function sync_single_measurement_to_items(frm, measurement_row) {
    const item_rows = frm.doc.items || [];
    const idx = measurement_row.idx - 1; // 0-based
    // Find original data from API response (stored in abstract)
    const abs_rows = frm.doc.custom_invoice_abstract || [];
    const abs_row = abs_rows[idx];
    if (!abs_row) return;
    // Get original item data from stored workorder_items
    const itm = frm.workorder_items ? frm.workorder_items[idx] : null;
    if (!itm) return;
    const rate = flt(abs_row.total_qty) || 0; // Basic rate
    const previous_billed_qty = flt(measurement_row.previous_billed_qty) || 0;
    const previous_billed_amount = previous_billed_qty * rate;
    // Try to reuse existing item row (same service_code)
    let item_row = item_rows.find(r => r.item_code === measurement_row.service_code);
    if (!item_row) {
        item_row = frm.add_child('items', {
            purchase_order: itm.name,
            item_code: itm.item_code,
            item_name: itm.item_code,
            custom_description: itm.description,
            uom: itm.uom,
            gst_hsn_code: itm.gst_hsn_code,
            rate: itm.rate,
            custom_request_type: itm.custom_request_type,
            custom_project_type: itm.custom_project_type,
            custom_boq_no: itm.custom_boq_no,
            custom_reference_doctype: itm.custom_reference_doctype,
            custom_cost_family_code: itm.custom_cost_family_code,
            custom_cost_package_code: itm.custom_cost_package_code,
            custom_cost_group_code: itm.custom_cost_group_code,
            custom_project_code: itm.custom_project_code,
            custom_cost_type: itm.custom_cost_type,
            custom_working_type: itm.custom_working_type,
            is_ineligible_for_itc: itm.is_ineligible_for_itc,
            image: itm.image,
            conversion_factor: itm.conversion_factor,
            stock_qty: itm.stock_qty,
            expense_account: itm.expense_account,
            price_list_rate: itm.price_list_rate,
            base_price_list_rate: itm.base_price_list_rate,
            margin_type: itm.margin_type,
            margin_rate_or_amount: itm.margin_rate_or_amount,
            rate_with_margin: itm.rate_with_margin,
            discount_percentage: itm.discount_percentage,
            discount_amount: itm.discount_amount,
            item_tax_template: itm.item_tax_template,
            gst_treatment: itm.gst_treatment,
            base_rate: itm.base_rate,
            base_amount: itm.base_amount,
            pricing_rules: itm.pricing_rules,
            qty: 0,
            custom_upto_previous_billed_qty: 0,
            custom_upto_previous_billed_amount: 0
        });
    }
    // Update qty & trigger calculations
    frappe.model.set_value(item_row.doctype, item_row.name, "qty", measurement_row.total_qty);
    // UPDATE PREVIOUS BILLED QTY & AMOUNT
    frappe.model.set_value(item_row.doctype, item_row.name, "custom_upto_previous_billed_qty", previous_billed_qty);
    frappe.model.set_value(item_row.doctype, item_row.name, "custom_upto_previous_billed_amount", previous_billed_amount);
    // Trigger full calculation
    calculate_item_row(frm, item_row.doctype, item_row.name);
    frm.refresh_field('items');
}

// NEW: INVOICE ABSTRACT CALCULATIONS (ALL THREE: WO, CUMULATIVE, CURRENT)
frappe.ui.form.on('IOW Abstract', {
    total_qty: function(frm, cdt, cdn) {
        console.log("Basic Rate (total_qty) changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    wo_qty: function(frm, cdt, cdn) {
        console.log("WO Qty (wo_qty) changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    current_qty: function(frm, cdt, cdn) {
        console.log("Current Qty changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    cumulative_qty: function(frm, cdt, cdn) {
        console.log("Cumulative Qty changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    previous_qty: function(frm, cdt, cdn) {
        console.log("Previous Qty changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    gst: function(frm, cdt, cdn) {
        console.log("GST changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    form_render: function(frm, cdt, cdn) {
        setTimeout(() => {
            update_total_current_bill_amount(frm);
            update_total_previous_bill_amount(frm);
        }, 50);
    }
});
// Row add / remove handlers on the child table itself
frappe.ui.form.on('Purchase Invoice', {
    custom_invoice_abstract_add: function(frm) {
        update_total_current_bill_amount(frm);
        update_total_previous_bill_amount(frm);
    },
    custom_invoice_abstract_remove: function(frm) {
        update_total_current_bill_amount(frm);
        update_total_previous_bill_amount(frm);
    }
});
function calculate_abstract_row(frm, cdt, cdn) {
    const row = locals[cdt][cdn];
    if (!row) {
        console.warn("Row not found for calculation");
        return;
    }
    console.log("=== ABSTRACT CALCULATION START ===");
    console.log("Row Data:", row);
    // Get values safely
    const basic_rate = flt(row.total_qty) || 0; // Basic Rate (total_qty)
    const wo_qty = flt(row.wo_qty) || 0;
    const current_qty = flt(row.current_qty) || 0;
    const cumulative_qty = flt(row.cumulative_qty) || 0;
    const previous_qty = flt(row.previous_qty) || 0;
    const gst = flt(row.gst) || 0; // GST percentage (entered manually)
    // WO AMOUNT SECTION
    const wo_amount = basic_rate * wo_qty;
    frappe.model.set_value(cdt, cdn, "wo_amount", wo_amount);
    console.log(`WO Amount: ${basic_rate} × ${wo_qty} = ${wo_amount}`);
    const wo_gst_amount = wo_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "wo_gst_amount", wo_gst_amount);
    console.log(`WO GST Amount: ${wo_amount} × ${gst}% = ${wo_gst_amount}`);
    const wo_net_amount = wo_amount + wo_gst_amount;
    frappe.model.set_value(cdt, cdn, "wo_net_amount", wo_net_amount);
    console.log(`WO Net Amount: ${wo_amount} + ${wo_gst_amount} = ${wo_net_amount}`);
    // CUMULATIVE AMOUNT SECTION
    const cumulative_amount = basic_rate * cumulative_qty;
    frappe.model.set_value(cdt, cdn, "cumulative_amount", cumulative_amount);
    console.log(`Cumulative Amount: ${basic_rate} × ${cumulative_qty} = ${cumulative_amount}`);
    const cumulative_gst_amount = cumulative_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "cumulative_gst_amount", cumulative_gst_amount);
    console.log(`Cumulative GST Amount: ${cumulative_amount} × ${gst}% = ${cumulative_gst_amount}`);
    const cumulative_net_amount = cumulative_amount + cumulative_gst_amount;
    frappe.model.set_value(cdt, cdn, "cumulative_net_amount", cumulative_net_amount);
    console.log(`Cumulative Net Amount: ${cumulative_amount} + ${cumulative_gst_amount} = ${cumulative_net_amount}`);
    // PREVIOUS AMOUNT SECTION
    const previous_amount = basic_rate * previous_qty;
    frappe.model.set_value(cdt, cdn, "previous_amount", previous_amount);
    console.log(`Previous Amount: ${basic_rate} × ${previous_qty} = ${previous_amount}`);
    const previous_gst_amount = previous_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "previous_gst_amount", previous_gst_amount);
    console.log(`Previous GST Amount: ${previous_amount} × ${gst}% = ${previous_gst_amount}`);
    const previous_net_amount = previous_amount + previous_gst_amount;
    frappe.model.set_value(cdt, cdn, "previous_net_amount", previous_net_amount);
    console.log(`Previous Net Amount: ${previous_amount} + ${previous_gst_amount} = ${previous_net_amount}`);
    // CURRENT AMOUNT SECTION (NEW)
    const current_amount = basic_rate * current_qty;
    frappe.model.set_value(cdt, cdn, "current_amount", current_amount);
    console.log(`Current Amount: ${basic_rate} × ${current_qty} = ${current_amount}`);
    const current_gst_amount = current_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "current_gst_amount", current_gst_amount);
    console.log(`Current GST Amount: ${current_amount} × ${gst}% = ${current_gst_amount}`);
    const current_net_amount = current_amount + current_gst_amount;
    frappe.model.set_value(cdt, cdn, "current_net_amount", current_net_amount);
    console.log(`Current Net Amount: ${current_amount} + ${current_gst_amount} = ${current_net_amount}`);
    // Refresh custom_invoice_abstract table
    frm.refresh_field("custom_invoice_abstract");
    // Update total current bill amount after every row calculation
    update_total_current_bill_amount(frm);
    update_total_previous_bill_amount(frm);
    console.log("=== ABSTRACT CALCULATION END ===");
}
// HELPER FUNCTIONS (UNCHANGED)
function set_dynamic_naming_series(frm) {
    if (!frm.doc.custom_order_type) { frm.set_df_property('naming_series','hidden',1); return; }
    let s = '';
    switch(frm.doc.custom_order_type){
        case 'Service Request': s='{custom_company_letter}.-.{custom_bussiness_unit}.-.YYYY.-.SCBILL.-.{custom_job_code}.-.###';break;
        case 'Purchase Request': s='{custom_company_letter}.-.{custom_bussiness_unit}.-.YYYY.-.PCBILL.-.{custom_job_code}.-.###';break;
        case 'Asset Request': s='{custom_company_letter}.-.{custom_bussiness_unit}.-.YYYY.-.ACBILL.-.{custom_job_code}.-.###';break;
    }
    frm.set_df_property('naming_series','hidden',0);
    frm.set_df_property('naming_series','read_only',1);
    frm.set_value('naming_series',s);
}
function set_fields(frm){
    if(frm.doc.custom_order_type==='Asset Request'){
        frm.set_query("item_code","items",()=>({filters:{is_fixed_asset:1}}));
    }
    if(frm.doc.custom_order_type==="Purchase Request"){
        frm.set_query("item_code","items",()=>({filters:{is_stock_item:1}}));
    }
    if(frm.doc.custom_order_type==="Service Request"){
        $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class*="grid-add-row"]').hide();
        $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class*="grid-remove-rows"]').hide();
        frm.set_query("item_code","items",()=>({filters:{is_stock_item:0,is_fixed_asset:0}}));
        frm.set_query('supplier',()=>({filters:{custom_category_of_works:'Contractor'}}));
        frm.set_query('custom_work_order_list_invoice',()=>({filters:{custom_order_type:'Service Request'}}));
        frm.set_df_property('custom_pi', 'hidden', 0);
        frm.set_df_property('custom_purchase_invoice_payment_abstract', 'hidden', 0);
        frm.set_df_property('custom_bill_creation_details', 'hidden', 0);
        frm.set_df_property('custom_invoice_abstract', 'hidden', 0);
    } else {
        frm.set_df_property('custom_pi', 'hidden', 1);
        frm.set_df_property('custom_purchase_invoice_payment_abstract', 'hidden', 1);
        frm.set_df_property('custom_bill_creation_details', 'hidden', 1);
        frm.set_df_property('custom_invoice_abstract', 'hidden', 1);
    }
}
function update_reference_items(frm){
    if(!frm.doc.items?.length) return;
    const map={};
    frm.doc.items.forEach(i=>{
        const c=i.item_code;
        if(!map[c]) map[c]={item_code:c,item_name:i.item_name,qty:0,rate:i.rate,amount:0};
        map[c].qty = flt(map[c].qty)+flt(i.qty);
        map[c].amount = map[c].qty*flt(map[c].rate);
    });
    frm.clear_table('custom_reference_items');
    Object.values(map).forEach(r=>{
        const row=frm.add_child('custom_reference_items');
        row.item_code=r.item_code; row.item_name=r.item_name;
        row.qty=r.qty; row.rate=r.rate; row.amount=r.amount;
    });
    frm.refresh_field('custom_reference_items');
}
function calculate_item_row(frm, cdt, cdn) {
    const d = locals[cdt][cdn];
    if (!d) return;
    const amount = flt(d.qty) * flt(d.rate);
    frappe.model.set_value(cdt, cdn, 'amount', amount);
    const gstAmt = amount * flt(d.custom_gst || 0) / 100;
    frappe.model.set_value(cdt, cdn, 'custom_gst_amount', gstAmt);
    const totalVal = amount + gstAmt;
    frappe.model.set_value(cdt, cdn, 'custom_total_value', totalVal);
    frappe.model.set_value(cdt, cdn, 'custom_current_bill_qty', flt(d.qty));
    frappe.model.set_value(cdt, cdn, 'custom_current_bill_amount', totalVal);
    const prevQty = flt(d.custom_upto_previous_billed_qty || 0);
    const prevAmt = flt(d.custom_upto_previous_billed_amount || 0);
    frappe.model.set_value(cdt, cdn, 'custom_total_qty', flt(d.qty) + prevQty);
    frappe.model.set_value(cdt, cdn, 'custom_total_amount', totalVal + prevAmt);
}
// PURCHASE INVOICE ITEM HANDLERS (UNCHANGED)
frappe.ui.form.on('Purchase Invoice Item', {
    qty: function (frm, cdt, cdn) { calculate_item_row(frm, cdt, cdn); },
    rate: function (frm, cdt, cdn) { calculate_item_row(frm, cdt, cdn); },
    custom_gst: function (frm, cdt, cdn) { calculate_item_row(frm, cdt, cdn); },
    form_render: function (frm, cdt, cdn) {
        const ot = frm.doc.custom_order_type;
        const row = locals[cdt][cdn];
        const gridRow = cur_frm.fields_dict.items.grid.grid_rows[row.idx - 1];
        const serviceFields = [
            'custom_gst','custom_gst_amount','custom_total_value',
            'custom_current_bill_qty','custom_upto_previous_billed_qty',
            'custom_total_qty','custom_current_bill_amount',
            'custom_upto_previous_billed_amount','custom_total_amount',
            'custom_description'
        ];
        const hide = f => gridRow.docfields.find(df=>df.fieldname===f).hidden = 1;
        const show = f => gridRow.docfields.find(df=>df.fieldname===f).hidden = 0;
        if (ot === "Service Request") {
            serviceFields.forEach(show);
            ['custom_upto_previous_billed_qty','custom_upto_previous_billed_amount'].forEach(f => {
                const df = gridRow.docfields.find(d=>d.fieldname===f);
                if (df) df.read_only = 1;
            });
        } else {
            serviceFields.forEach(hide);
        }
        cur_frm.refresh_field('items');
    }
});
// PAYMENT ABSTRACT HANDLERS
frappe.ui.form.on('Purchase Invoice Payment Abstract', {
    current_bill: function (frm, cdt, cdn) {
        const child = locals[cdt][cdn];
        const prev = flt(child.previous_bill || 0);
        const cur = flt(child.current_bill || 0);
        frappe.model.set_value(cdt, cdn, "total_value_upto_this_bill", prev + cur);
        // NEW: Automatically set select_type based on current_bill sign
        if (cur < 0) {
            frappe.model.set_value(cdt, cdn, "select_type", "Deduction");
        } else {
            frappe.model.set_value(cdt, cdn, "select_type", "Addition");
        }
        _recalculate_payment_groups(frm, child.idx);
        if (child.idx === 3) {
            _update_row18_from_c(frm);
            _update_row21_from_row3(frm);
            _update_row23_retention(frm);
        }
        if ([3, 18].includes(child.idx)) {
            _update_row20_current(frm);
        }
        // Update Row 35 if any row 20–34 changes
        if (child.idx >= 20 && child.idx <= 34) {
            _update_row35_total_deductions(frm);
        }
        // Update Total Release if any row 36–48 changes
        if (child.idx >= 36 && child.idx <= 48) {
            _update_total_release(frm);
        }
        update_invoice_bill_row_A(frm);
    },
    previous_bill: function (frm, cdt, cdn) {
        const child = locals[cdt][cdn];
        const prev = flt(child.previous_bill || 0);
        const cur = flt(child.current_bill || 0);
        frappe.model.set_value(cdt, cdn, "total_value_upto_this_bill", prev + cur);
        _recalculate_payment_groups(frm, child.idx);
        if (child.idx >= 20 && child.idx <= 34) {
            _update_row35_total_deductions(frm);
        }
        if (child.idx >= 36 && child.idx <= 48) {
            _update_total_release(frm);
        }
        update_invoice_bill_row_A(frm);
    },
    per: function (frm, cdt, cdn) {
        const child = locals[cdt][cdn];
        const pct = flt(child.per);
        const rows = frm.doc.custom_purchase_invoice_payment_abstract;
        const baseRow = rows[6];
        const baseVal = flt(baseRow ? baseRow.current_bill : 0);
        const setCur = v => frappe.model.set_value(cdt, cdn, "current_bill", v);
        const idx = child.idx;
        if ([4,5,6].includes(idx)) setCur(baseVal * pct / 100);
        if (idx === 9) {
            const rowC = rows[2];
            setCur(-flt(rowC ? rowC.current_bill : 0) * pct / 100);
        }
        if (idx === 10) setCur(flt(rows[0] ? rows[0].current_bill : 0) * pct / 100);
        if (idx === 11) setCur(-baseVal * pct / 100);
        if (idx === 12) setCur(pct * flt(frm.doc.custom_basic_amount) / 100);
        if (idx === 18) {
            _update_row18_from_c(frm);
            _update_row20_percentage(frm);
        }
        if (idx === 21) {
            _update_row21_from_row3(frm);
        }
        if ([3, 18, 21].includes(idx)) {
            _update_row20_current(frm);
        }
        if (idx >= 20 && idx <= 34) {
            _update_row35_total_deductions(frm);
        }
        if (idx >= 36 && idx <= 48) {
            _update_total_release(frm);
        }
        if ([9,10,11,12].includes(idx)) _recalculate_payment_groups(frm, idx);
        update_invoice_bill_row_A(frm);
    }
});
// Row 18: % of Row C
function _update_row18_from_c(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 18) return;
    const rowC = rows[2];
    const rowI = rows[17];
    const cCur = flt(rowC ? rowC.current_bill : 0);
    const pct = flt(rowI ? rowI.per : 0);
    const newCur = cCur * pct / 100;
    frappe.model.set_value(rowI.doctype, rowI.name, "current_bill", newCur);
}
// Row 20: 100% - Row 18 %
function _update_row20_percentage(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 20) return;
    const rowI = rows[17];
    const row20 = rows[19];
    const iPct = flt(rowI ? rowI.per : 0);
    const newPct = 100 - iPct;
    frappe.model.set_value(row20.doctype, row20.name, "per", newPct);
}
// Row 20: -(C - I)
function _update_row20_current(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 20) return;
    const rowC = rows[2];
    const rowI = rows[17];
    const row20 = rows[19];
    const cCur = flt(rowC ? rowC.current_bill : 0);
    const iCur = flt(rowI ? rowI.current_bill : 0);
    const newCur = -(cCur - iCur);
    frappe.model.set_value(row20.doctype, row20.name, "current_bill", newCur);
    const prev = flt(row20.previous_bill || 0);
    frappe.model.set_value(row20.doctype, row20.name, "total_value_upto_this_bill", newCur + prev);
}
// Row 21: - (Row 3 × per%)
function _update_row21_from_row3(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 21) return;
    const row3 = rows[2];
    const row21 = rows[20];
    const base = flt(row3 ? row3.current_bill : 0);
    const pct = flt(row21 ? row21.per : 0);
    const newCur = - (base * pct / 100);
    frappe.model.set_value(row21.doctype, row21.name, "current_bill", newCur);
    const prev = flt(row21.previous_bill || 0);
    frappe.model.set_value(row21.doctype, row21.name, "total_value_upto_this_bill", newCur + prev);
}
// Row 23: - (Row 3 × 5%)
function _update_row23_retention(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 23) return;
    const row3 = rows[2];
    const row23 = rows[22];
    const base = flt(row3 ? row3.current_bill : 0);
    const newCur = - (base * 5 / 100);
    frappe.model.set_value(row23.doctype, row23.name, "current_bill", newCur);
    const prev = flt(row23.previous_bill || 0);
    frappe.model.set_value(row23.doctype, row23.name, "total_value_upto_this_bill", newCur + prev);
}
// Row 35 – Total Basic Deductions = Sum(Rows 20 to 34)
function _update_row35_total_deductions(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 35) return;
    let curSum = 0, prevSum = 0, totSum = 0;
    for (let i = 19; i <= 33; i++) { // idx 20 to 34 → 0-based 19 to 33
        const r = rows[i];
        if (r) {
            curSum += flt(r.current_bill || 0);
            prevSum += flt(r.previous_bill || 0);
            totSum += flt(r.total_value_upto_this_bill || 0);
        }
    }
    const row35 = rows[34]; // idx = 35
    if (row35) {
        frappe.model.set_value(row35.doctype, row35.name, "current_bill", curSum);
        frappe.model.set_value(row35.doctype, row35.name, "previous_bill", prevSum);
        frappe.model.set_value(row35.doctype, row35.name, "total_value_upto_this_bill", totSum);
    }
}
// NEW: Total Release = Sum(Rows 36 to 48) i.e., L1 to L13
function _update_total_release(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 49) return;
    let curSum = 0, prevSum = 0, totSum = 0;
    for (let i = 35; i <= 47; i++) { // idx 36 to 48 → 0-based 35 to 47 (L1 to L13)
        const r = rows[i];
        if (r) {
            curSum += flt(r.current_bill || 0);
            prevSum += flt(r.previous_bill || 0);
            totSum += flt(r.total_value_upto_this_bill || 0);
        }
    }
    const row_total = rows[48]; // Total Release (L)
    if (row_total) {
        frappe.model.set_value(row_total.doctype, row_total.name, "current_bill", curSum);
        frappe.model.set_value(row_total.doctype, row_total.name, "previous_bill", prevSum);
        frappe.model.set_value(row_total.doctype, row_total.name, "total_value_upto_this_bill", totSum);
    }
}
// RECALCULATE GROUPS
function _recalculate_payment_groups(frm, changedIdx) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    const updateGroup = (srcIdxs, tgtIdx) => {
        let curSum = 0, prevSum = 0, totSum = 0;
        srcIdxs.forEach(i => {
            const r = rows[i];
            curSum += flt(r.current_bill || 0);
            prevSum += flt(r.previous_bill || 0);
            totSum += flt(r.total_value_upto_this_bill || 0);
        });
        const tgt = rows[tgtIdx];
        if (tgt) {
            frappe.model.set_value(tgt.doctype, tgt.name, "current_bill", curSum);
            frappe.model.set_value(tgt.doctype, tgt.name, "previous_bill", prevSum);
            frappe.model.set_value(tgt.doctype, tgt.name, "total_value_upto_this_bill", totSum);
        }
    };
    if ([1,2].includes(changedIdx)) updateGroup([0,1], 2);
    if ([4,5,6].includes(changedIdx)) updateGroup([3,4,5], 6);
    if ([3,7].includes(changedIdx)) updateGroup([2,6], 7);
    if ([9,10,11,12].includes(changedIdx)) updateGroup([8,9,10,11], 12);
    if ([14,15].includes(changedIdx)) updateGroup([13,14], 15);
    if ([8,13,16].includes(changedIdx)) updateGroup([7,12,15], 16);
    if ([18,19,20,21].includes(changedIdx)) updateGroup([17,18,19,20], 21);
    if ([24,25,26].includes(changedIdx)) updateGroup([23,24,25], 26);
    if ([28,29].includes(changedIdx)) updateGroup([27,28], 29);
    if ([31,32].includes(changedIdx)) updateGroup([30,31], 32);
    if ([37].includes(changedIdx)) updateGroup([36], 38);
    if ([17,22,27,30,33,34,31,39].includes(changedIdx)) updateGroup([16,21,26,29,32,33,30,38], 39);
    // Row 35 & Total Release handled separately
    frm.refresh_field('custom_purchase_invoice_payment_abstract');
    update_invoice_bill_row_A(frm);
}
function change_route(frm, doctype, docname){ frappe.set_route("Form", doctype, docname); }
*/

//till Payment abstract tab, row highlight working code 22-11-25, Mobilization - Type in 1 st Row 
var measurement_list = [];

// ============ FORCE PAYMENT STATEMENT ORDER - DISABLE SORTING + REORDER ============
if (!$('#force-payment-statement-order').length) {
    $('<style id="force-payment-statement-order">\
        .grid-heading-row .grid-static-col[data-fieldname="bill_no"],\
        .grid-heading-row .grid-static-col[data-fieldname="bill_no"] * {\
            cursor: default !important;\
        }\
        .grid-row {\
            order: 9999 !important;\
        }\
    </style>').appendTo('head');
}

// ============ HIGHLIGHT STYLE ============
if (!$('#custom-row-highlight').length) {
    $('<style id="custom-row-highlight">\
        .highlighted-row {\
            background-color: #ffffe0 !important;\
            transition: background-color 0.3s ease;\
        }\
    </style>').appendTo('head');
}

// ============ HIGHLIGHT FUNCTION ============
function highlight_child_row(fieldname, idx_1based) {
    const grid = cur_frm.fields_dict[fieldname]?.grid;
    if (!grid || !grid.grid_rows.length) return;
    grid.grid_rows.forEach(gr => gr.row.removeClass('highlighted-row'));
    const grid_row = grid.grid_rows[idx_1based - 1];
    if (grid_row) grid_row.row.addClass('highlighted-row');
}

frappe.ui.form.on('Purchase Invoice', {
    custom_work_order_list_invoice: function (frm) {
        // CLEAR ALL RELEVANT CHILD TABLES
        [
            'items',
            'custom_purchase_invoice_payment_abstract',
            'custom_bill_creation_details',
            'custom_pi', 
            'custom_invoice_abstract', 
            'custom_invoicebill',
            'custom_payment_statement'
        ].forEach(t => {
            frm.clear_table(t);
            frm.refresh_field(t);
        });
   
        if (!frm.doc.custom_work_order_list_invoice) return;
        const wo = frm.doc.custom_work_order_list_invoice;
   
        // Work Order Value
        frm.call({
            method: "ect_infra_customizations.ect_infra_customizations.api.work_order_value",
            args: { work_order: wo },
            callback: r => r && r.message && frm.set_value("custom_work_order_value", r.message)
        });
   
        // Items + Measurement Entry + Invoice Abstract
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.get_workorder_item',
            args: { invoice: wo },
            async: false,
            callback: function (res) {
                if (!res || !res.message) return;
           
                console.log("Items received from API:", res.message);
                // Store the workorder items for later use in sync
                frm.workorder_items = res.message;
           
                res.message.forEach((itm, index) => {
                    console.log(`\n--- Processing Item ${index + 1} ---`);
                    console.log("Raw Item Data:", itm);
                    const pi_row = frm.add_child('custom_pi', {
                        service_code: itm.item_code,
                        description: itm.description,
                        uom: itm.uom,
                        nos: '',
                        breadth: '',
                        length: '',
                        depth: '',
                        total_qty: '',
                        current_billed_qty: '',
                        previous_billed_qty: 0,
                        cumulative_billed_qty: ''
                    });
               
                    console.log("Measurement Row Added:", pi_row);
                    // Invoice Abstract Row (custom_invoice_abstract) - SIMILAR FIELD NAMES
                    console.log("Adding to 'custom_invoice_abstract' child table...");
                    const abstract_row = frm.add_child('custom_invoice_abstract', {
                        service_code: itm.item_code,
                        description: itm.description,
                        uom: itm.uom,
                        total_qty: itm.rate,
                        sac_code: itm.gst_hsn_code,
                        wo_qty: itm.qty,
                        previous_qty: 0 // Set to 0 initially
                    });
               
                    console.log("Invoice Abstract Row Added:", abstract_row);
                });
           
                //frm.refresh_field('items');
                frm.refresh_field('custom_pi');
                frm.refresh_field('custom_invoice_abstract');
                //Sync measurement to abstract + calculate total current bill amount
                setTimeout(() => {
                    sync_measurement_to_abstract(frm);
                    update_total_current_bill_amount(frm);
                    update_total_previous_bill_amount(frm);
                    update_invoice_bill_row_A(frm);
                }, 500);
            }
        });
        // Payment Abstract (unchanged)
        const descs = [
            "The Estimated amount For the Work Executed",
            "Amount reflecting adjusment in Price (For Price Esclation)",
            "<b><span style='color: green;'>The Total Value Of work Executed after adjusting the Price esclation</span></b>",
            "SGST","CGST","IGST",
            "<b><span style='color: green;'>TAX VALUE</span></b>",
            "<b><span style='color: green;'>TOTAL Value of Work Executed (Including GST)</span></b>",
            "TDS","Professional Charges","Cess","Other Taxes",
            "<b><span style='color: red;'>TOTAL STATUARY DEDUCTIONS</span></b>",
            "TCS","Other Taxes",
            "<b><span style='color: green;'>TOTAL OTHER TAXES</span></b>",
            "<b><span style='color: green;'>Gross Total incl. of all Taxes</span></b>",
            "Payment recommended for release from Basic value & __% (A)",
            "Mobilization of advance Payment",
            "Payment Hold Basic value",
            "Recovery against Moblization advance -Basic",
            "Recovery against Moblization advance -Tax",
            "Retention amount from Basic",
            "Interest on the Mobilzation advance",
            "PF - Deductions",
            "Material Issued on Deduction Basis",
            "Recovery from Bills Towards Machinery Damage / Service Charges",
            "Deduction from Bills for Non-Compliance with Safety / Quality Standards",
            "Recovery of Material Loss from Agency Bills",
            "Deduction from Bills Towards Machinery Hire Charges",
            "Payment Hold - GST of Running Bills",
            "Payment Hold change of scope",
            "Payment Hold Price Esclation", "Payment Deductions Against Running Bills",
            "<b><span style='color: red;'>TOTAL BASIC DEDUCTIONS</span></b>",
            "Amount Release against Hold-up Amount",
            "Amount Release against Running Bill Balance Amount",
            "Amount Release against Material Hold Amount",
            "Amount Release against Service Hold Amount",
            "Amount Release against PF Hold Amount",
            "Amount Release against Compliance with Safety / Quality Standards",
            "Amount Release against Vendor Performance",
            "Amount Release against Change of scope",
            "Amount Release against GST Hold-up Amount",
            "Amount Release against Price Esclation",
            "Amount Release against Retention",
            "Amount Release against Machinery Damage rectification by vendor",
            "Amount Release against interest recovery",
            "<b><span style='color: green;'>Total Release</span></b>",
            "<b><span style='color: green;'>Net Amount</span></b>",
            "<b><span style='color: green;'>Net Payable Amount</span></b>"
        ];
        const sinos = ["A","B","C","D1","D2","D3","D","E","F1","F2","F3","F4","F","G1","G2","G","H","I","J","K1","K2","K3","K4","K5","K6","K7","K8","K9","K10","K11","K12","K13","K14","K15","K",
                       "L1","L2","L3","L4","L5","L6","L7","L8","L9","L10","L11","L12","L13","L","M","N"];
        descs.forEach((d,i) => d && frm.add_child('custom_purchase_invoice_payment_abstract', {description:d, sino:sinos[i]}));
        frm.refresh_field('custom_purchase_invoice_payment_abstract');

        // INVOICE/BILL ABSTRACT (NEW HARDCODED) 
        const invoice_bill_data = [
            { sino: "A", description: "<b>Total value of work done</b>" },
            { sino: "B1", description: "SGST" },
            { sino: "B2", description: "CGST" },
            { sino: "B3", description: "IGST" },
            { sino: "B", description: "<b>Tax Value</b>" },
            { sino: "C", description: "<b>Total Value of Work Executed (Including GST)</b>" },
            { sino: "D", description: "Other Taxes - Deductions" },
            { sino: "E", description: "Other Taxes - Collections" },
            { sino: "F", description: "<b>Gross Total incl. of all Taxes</b>" },
            { sino: "G", description: "<b>Total Basic Deduction</b>" },
            { sino: "H", description: "<b>Release amount from Basic Deduction</b>" },
            { sino: "I", description: "<b>Net Payable Amount</b>" }
        ];

        frm.clear_table('custom_invoicebill');
        invoice_bill_data.forEach(item => {
            const row = frm.add_child('custom_invoicebill');
            row.sino = item.sino;
            row.description = item.description;
        });
        frm.refresh_field('custom_invoicebill');
   
        // Previous Bill Nos (unchanged)
        // Previous Bill Nos – Corrected: LAST row = Mobilization Advance
/*frappe.call({
    method: 'ect_infra_customizations.ect_infra_customizations.api.get_previous_billno',
    args: { invoice: wo },
    async: false,
    callback: function (res) {
        if (!res || !res.message || res.message.length === 0) return;

        const previous_bills = res.message.filter(b => b.name && b.name !== frm.doc.name);
        if (previous_bills.length === 0) return;

        // Step 1: Populate Bill Creation Details
        previous_bills.forEach((b, index) => {
            const is_first_bill = (index === previous_bills.length - 1); // Last item = oldest bill

            frm.add_child('custom_bill_creation_details', {
                work_order_no: b.custom_work_order_list_invoice,
                bill_no: b.name,
                bill_amount: b.grand_total,
                vendor_invoice_no: b.custom_vendor_invoice_no,
                vendor_invoice_amount: b.custom_vendor_invoice_amount,
                select_type: is_first_bill ? "Mobilization Advance" : "Running Bill Payment"
            });
        });
        frm.refresh_field('custom_bill_creation_details');

        // Step 2: Fetch Payment Entry + Cumulative Qty/Amount
        let qty_map = {};
        let amount_map = {};

        previous_bills.forEach((b, index) => {
            const is_first_bill = (index === previous_bills.length - 1);

            // Get items from previous invoice
            frappe.call({
                method: "frappe.client.get",
                args: { doctype: "Purchase Invoice", name: b.name },
                async: false,
                callback: r => {
                    if (r.message?.items) {
                        r.message.items.forEach(it => {
                            const code = it.item_code;
                            qty_map[code] = (qty_map[code] || 0) + flt(it.qty);
                            amount_map[code] = (amount_map[code] || 0) + flt(it.amount);
                        });
                    }
                }
            });

            // Get Payment Entry details
            frappe.call({
                method: "frappe.client.get_list",
                args: {
                    doctype: "Payment Entry",
                    filters: [
                        ["Payment Entry Reference", "reference_doctype", "=", "Purchase Invoice"],
                        ["Payment Entry Reference", "reference_name", "=", b.name]
                    ],
                    fields: ["total_allocated_amount", "reference_no", "reference_date"],
                    limit: 1
                },
                async: false,
                callback: pe_r => {
                    if (pe_r.message?.length > 0) {
                        const pe = pe_r.message[0];
                        const row = (frm.doc.custom_bill_creation_details || []).find(d => d.bill_no === b.name);
                        if (row) {
                            frappe.model.set_value(row.doctype, row.name, "total_allocated_amount_inr", flt(pe.total_allocated_amount) || 0);
                            frappe.model.set_value(row.doctype, row.name, "cheque_reference_no", pe.reference_no || '');
                            frappe.model.set_value(row.doctype, row.name, "cheque_reference_date", pe.reference_date || '');
                            // Re-apply correct Select Type after updates
                            frappe.model.set_value(row.doctype, row.name, "select_type", is_first_bill ? "Mobilization Advance" : "Running Bill Payment");
                        }
                    }
                }
            });
        });

        // Step 3: Populate Payment Statement – same logic: last row = Mobilization Advance
        frm.clear_table('custom_payment_statement');
        (frm.doc.custom_bill_creation_details || []).forEach((detail, idx) => {
            const is_first_bill = (idx === frm.doc.custom_bill_creation_details.length - 1);
            frm.add_child('custom_payment_statement', {
                work_order_no: detail.work_order_no,
                bill_no: detail.bill_no,
                bill_amount: detail.bill_amount,
                vendor_invoice_no: detail.vendor_invoice_no,
                vendor_invoice_amount: detail.vendor_invoice_amount,
                total_allocated_amount_inr: detail.total_allocated_amount_inr || 0,
                cheque_reference_no: detail.cheque_reference_no || '',
                cheque_reference_date: detail.cheque_reference_date || '',
                select_type: is_first_bill ? "Mobilization Advance" : "Running Bill Payment"
            });
        });
        frm.refresh_field('custom_payment_statement');

        // Apply cumulative previous billed qty
        frm.doc.custom_pi?.forEach(row => {
            row.previous_billed_qty = qty_map[row.service_code] || 0;
        });
        frm.doc.custom_invoice_abstract?.forEach(row => {
            row.previous_qty = qty_map[row.service_code] || 0;
        });

        frm.refresh_field('custom_pi');
        frm.refresh_field('custom_invoice_abstract');
        frm.refresh_field('custom_bill_creation_details');

        setTimeout(() => {
            sync_measurement_to_abstract(frm);
            update_total_current_bill_amount(frm);
            update_total_previous_bill_amount(frm);
            update_invoice_bill_row_A(frm);
        }, 500);
    }
});
    },*/

            // Previous Bill Nos – FINAL: Both Tables Fully Populated + Correct Order
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.get_previous_billno',
            args: { invoice: wo },
            async: false,
            callback: function (res) {
                if (!res || !res.message || res.message.length === 0) return;

                let previous_bills = res.message.filter(b => b.name && b.name !== frm.doc.name);
                if (previous_bills.length === 0) return;

                const sorted_bills = [];

                // Fetch full invoice + payment entry data
                previous_bills.forEach(b => {
                    frappe.call({
                        method: "frappe.client.get",
                        args: { doctype: "Purchase Invoice", name: b.name },
                        async: false,
                        callback: r => {
                            if (r.message) {
                                const bill_data = {
                                    name: b.name,
                                    posting_date: r.message.posting_date,
                                    grand_total: flt(r.message.grand_total) || 0,
                                    vendor_invoice_no: r.message.custom_vendor_invoice_no || '',
                                    vendor_invoice_amount: flt(r.message.custom_vendor_invoice_amount) || 0,
                                    items: r.message.items || []
                                };

                                // Fetch Payment Entry
                                frappe.call({
                                    method: "frappe.client.get_list",
                                    args: {
                                        doctype: "Payment Entry",
                                        filters: [
                                            ["Payment Entry Reference", "reference_doctype", "=", "Purchase Invoice"],
                                            ["Payment Entry Reference", "reference_name", "=", b.name]
                                        ],
                                        fields: ["total_allocated_amount", "reference_no", "reference_date"],
                                        limit: 1
                                    },
                                    async: false,
                                    callback: pe_r => {
                                        if (pe_r.message && pe_r.message.length > 0) {
                                            const pe = pe_r.message[0];
                                            bill_data.total_allocated = flt(pe.total_allocated_amount) || 0;
                                            bill_data.cheque_ref_no = pe.reference_no || '';
                                            bill_data.cheque_ref_date = pe.reference_date || '';
                                        } else {
                                            bill_data.total_allocated = 0;
                                            bill_data.cheque_ref_no = '';
                                            bill_data.cheque_ref_date = '';
                                        }
                                    }
                                });

                                sorted_bills.push(bill_data);
                            }
                        }
                    });
                });

                // Sort by posting_date: oldest first (Mobilization Advance on top)
                sorted_bills.sort((a, b) => new Date(a.posting_date) - new Date(b.posting_date));

                // Clear both tables
                frm.clear_table('custom_bill_creation_details');
                frm.clear_table('custom_payment_statement');

                // Cumulative qty
                const qty_map = {};

                // Populate BOTH tables with full data
                sorted_bills.forEach((bill, index) => {
                    const is_first = index === 0;
                    const row_idx = index + 1;

                    // === 1. Bill Creation Details (Details Tab) ===
                    const detail_row = frm.add_child('custom_bill_creation_details');
                    detail_row.idx = row_idx;
                    detail_row.work_order_no = wo;
                    detail_row.bill_no = bill.name;
                    detail_row.bill_amount = bill.grand_total;
                    detail_row.vendor_invoice_no = bill.vendor_invoice_no;
                    detail_row.vendor_invoice_amount = bill.vendor_invoice_amount;
                    detail_row.total_allocated_amount_inr = bill.total_allocated;
                    detail_row.cheque_reference_no = bill.cheque_ref_no;
                    detail_row.cheque_reference_date = bill.cheque_ref_date;
                    detail_row.select_type = is_first ? "Mobilization Advance" : "Running Bill Payment";

                    // === 2. Payment Statement (Payment Abstract Tab) ===
                    const ps_row = frm.add_child('custom_payment_statement');
                    ps_row.idx = row_idx;
                    ps_row.work_order_no = wo;
                    ps_row.bill_no = bill.name;
                    ps_row.bill_amount = bill.grand_total;
                    ps_row.vendor_invoice_no = bill.vendor_invoice_no;
                    ps_row.vendor_invoice_amount = bill.vendor_invoice_amount;
                    ps_row.total_allocated_amount_inr = bill.total_allocated;
                    ps_row.cheque_reference_no = bill.cheque_ref_no;
                    ps_row.cheque_reference_date = bill.cheque_ref_date;
                    ps_row.select_type = is_first ? "Mobilization Advance" : "Running Bill Payment";

                    // Accumulate previous billed qty
                    bill.items.forEach(item => {
                        const code = item.item_code;
                        qty_map[code] = (qty_map[code] || 0) + flt(item.qty);
                    });
                });

                // Refresh both tables
                frm.refresh_field('custom_bill_creation_details');
                frm.refresh_field('custom_payment_statement');

                // Apply previous qty to measurement & abstract
                frm.doc.custom_pi?.forEach(row => {
                    row.previous_billed_qty = qty_map[row.service_code] || 0;
                });
                frm.doc.custom_invoice_abstract?.forEach(row => {
                    row.previous_qty = qty_map[row.service_code] || 0;
                });
                frm.refresh_field('custom_pi');
                frm.refresh_field('custom_invoice_abstract');

                // Final sync
                setTimeout(() => {
                    sync_measurement_to_abstract(frm);
                    update_total_current_bill_amount(frm);
                    update_total_previous_bill_amount(frm);
                    update_invoice_bill_row_A(frm);
                }, 500);
            }
        });
    },    

    // ------------ NEW: Add/Remove handlers for Measurement Entry ------------
    custom_pi_add: function(frm) {
        setTimeout(() => {
            sync_measurement_to_abstract(frm);
            update_total_current_bill_amount(frm);
            update_total_previous_bill_amount(frm);
            update_invoice_bill_row_A(frm);
            // Highlight the newly added row
            const grid = frm.fields_dict['custom_pi'].grid;
            if (grid && grid.grid_rows.length) {
                grid.grid_rows.forEach(gr => gr.row.removeClass('highlighted-row'));
                grid.grid_rows[grid.grid_rows.length - 1].row.addClass('highlighted-row');
            }
        }, 500);
    },
    custom_pi_remove: function(frm) {
        setTimeout(() => {
            sync_measurement_to_abstract(frm);
            update_total_current_bill_amount(frm);
            update_total_previous_bill_amount(frm);
            update_invoice_bill_row_A(frm);
        }, 500);
    },
    // ------------ Updated Abstract Add/Remove with highlight ------------
    custom_invoice_abstract_add: function(frm) {
        setTimeout(() => {
            update_total_current_bill_amount(frm);
            update_total_previous_bill_amount(frm);
            update_invoice_bill_row_A(frm);
            // Highlight the newly added row
            const grid = frm.fields_dict['custom_invoice_abstract'].grid;
            if (grid && grid.grid_rows.length) {
                grid.grid_rows.forEach(gr => gr.row.removeClass('highlighted-row'));
                grid.grid_rows[grid.grid_rows.length - 1].row.addClass('highlighted-row');
            }
        }, 500);
    },
    custom_invoice_abstract_remove: function(frm) {
        setTimeout(() => {
            update_total_current_bill_amount(frm);
            update_total_previous_bill_amount(frm);
            update_invoice_bill_row_A(frm);
        }, 500);
    },

    // Other handlers unchanged...
    custom_project_code: function (frm) {
        if (frm.doc.custom_project_code && frm.doc.custom_order_type === "Service Request") {
            frm.call({
                method: "ect_infra_customizations.ect_infra_customizations.api.get_supplier",
                args: { project_code: frm.doc.custom_project_code },
                callback: r => r && r.message && frm.set_query("supplier", () => ({
                    filters: { custom_category_of_works: "Contractor", name: ['in', r.message] }
                }))
            });
        } else if (!frm.doc.custom_project_code) {
            frappe.msgprint(__("Please Select a Project Code"));
        }
    },
    supplier: function (frm) {
        if (frm.doc.supplier && frm.doc.custom_project_code) {
            frm.call({
                method: "ect_infra_customizations.ect_infra_customizations.api.get_workorderlist",
                args: { project_code: frm.doc.custom_project_code, supplier: frm.doc.supplier },
                async: false,
                callback: r => r && r.message && frm.set_query('custom_work_order_list_invoice', () => ({
                    filters: { custom_order_type: 'Service Request', name: ['in', r.message] }
                }))
            });
        }
    },
    custom_order_type: function (frm) {
        set_dynamic_naming_series(frm);
        set_fields(frm);
    },
    refresh: function (frm) {
        setTimeout(() => {
            frm.page.remove_inner_button('Payment', 'Create');
            frm.page.inner_toolbar.find('[data-label="Payment"]').closest('li').remove();
        }, 500);
        frm.set_query('supplier', () => ({ filters: { workflow_state: "Authorized" } }));
        frm.set_query("custom_project_code", () => ({ filters: { company: frm.doc.company } }));
        $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class="row-index sortable-handle col"]').css("pointer-events","none");
        set_dynamic_naming_series(frm);
        set_fields(frm);

        // ============ CLICK TO HIGHLIGHT ROWS ============
        setTimeout(() => {
            ['custom_pi', 'custom_invoice_abstract'].forEach(fieldname => {
                const grid = frm.fields_dict[fieldname]?.grid;
                if (grid && grid.wrapper) {
                    grid.wrapper.off('click.rowhighlight').on('click.rowhighlight', '.grid-row', function () {
                        grid.wrapper.find('.highlighted-row').removeClass('highlighted-row');
                        $(this).addClass('highlighted-row');
                    });
                }
            });
        }, 1000);
   
        if (frm.doc.docstatus === 0) {
            frm.add_custom_button(__("Work Order"), function () {
                if (!frm.doc.custom_work_order_list_invoice) {
                    frappe.msgprint(__("Need To set the work Order Value"));
                    return;
                }
                let bill_amt = 0, basic_amt = 0;
                frm.doc.items.forEach(r => {
                    bill_amt += flt(r.custom_current_bill_amount);
                    basic_amt += flt(r.amount);
                });
                frm.set_value("custom_current_bill_amount", bill_amt);
                frm.set_value("custom_basic_amount", basic_amt);
                const abs = frm.doc.custom_purchase_invoice_payment_abstract;
                if (abs && abs[0]) frappe.model.set_value(abs[0].doctype, abs[0].name, "current_bill", bill_amt);
                frappe.call({
                    method: 'ect_infra_customizations.ect_infra_customizations.api.previous_payment_invoice',
                    args: { invoice: frm.doc.custom_work_order_list_invoice },
                    async: false,
                    callback: r => {
                        if (r && r.message) {
                            const prev = r.message;
                            const child = frm.doc.custom_purchase_invoice_payment_abstract;
                            prev.forEach((p,i) => {
                                if (child && child[i]) {
                                    child[i].previous_bill = p.total;
                                    if (child[i].current_bill) {
                                        child[i].total_value_upto_this_bill = flt(child[i].previous_bill) + flt(child[i].current_bill);
                                    }
                                }
                            });
                            frm.refresh_field('custom_purchase_invoice_payment_abstract');
                        }
                    }
                });
            });
        }
   
        if (frm.doc.docstatus === 1) {
            frm.add_custom_button(__("Sales Order"), function () {
                let d = new frappe.ui.Dialog({
                    title: __('Enter Customer details'),
                    fields: [{ label: __('Customer'), fieldname: 'customer', fieldtype: 'Link', options: 'Customer', reqd: 1 }],
                    size: 'small',
                    primary_action_label: __('Submit'),
                    primary_action: v => {
                        frappe.call({
                            method: "ect_infra_customizations.ect_infra_customizations.api.create_sales_order",
                            args: { doc: frm.doc, customer: v.customer },
                            async: false,
                            callback: r => r && r.message && change_route(frm, r.message.doctype, r.message.so_id)
                        });
                        d.hide();
                    }
                });
                d.show();
            }, __("Create")).addClass("btn-primary");
        }
   
        const wf = frm.doc.workflow_state;
        const map = { "Waiting For Approval":"set_Statebill","Rejected":"set_Rejectedbill","Resent":"set_Resentbill","Authorized":"set_Approvedbill" };
        if (map[wf]) {
            frappe.call({
                method: `ect_infra_customizations.ect_infra_customizations.api.${map[wf]}`,
                args: { docname: frm.doc.name },
                callback: () => {}
            });
        }
    },
    after_save: function (frm) {
        frm.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.create_billregister',
            args: { docname: frm.doc.name, creator: frm.doc.owner },
            async: false,
            callback: () => {}
        });
    },
    before_save: function (frm) {
        const abs = frm.doc.custom_purchase_invoice_payment_abstract;
        if (abs && abs.length > 8) frm.set_value("custom_vendor_invoice_amount", abs[8].current_bill);
        update_reference_items(frm);
    },
    before_submit: function () { measurement_list = []; }
});
// NEW: SYNC MEASUREMENT → ABSTRACT
function sync_measurement_to_abstract(frm) {
    const meas_rows = frm.doc.custom_pi || [];
    const abs_rows = frm.doc.custom_invoice_abstract || [];
    if (!meas_rows.length || !abs_rows.length) return;
    meas_rows.forEach((meas, i) => {
        const abs = abs_rows[i];
        if (!abs) return;
        frappe.model.set_value(abs.doctype, abs.name, "current_qty", flt(meas.current_billed_qty) || 0);
        frappe.model.set_value(abs.doctype, abs.name, "previous_qty", flt(meas.previous_billed_qty) || 0);
        frappe.model.set_value(abs.doctype, abs.name, "cumulative_qty", flt(meas.cumulative_billed_qty) || 0);
    });
    frm.refresh_field('custom_invoice_abstract');
    console.log("Synced Measurement → Invoice Abstract (Current/Previous/Cumulative Qty)");
}

// NEW: Update Row A (from Row C) + B1/B2/B3 (from SGST/CGST/IGST)
function update_invoice_bill_row_A(frm) {
    const pay_rows = frm.doc.custom_purchase_invoice_payment_abstract || [];
    const bill_rows = frm.doc.custom_invoicebill || [];

    // Row A → Payment Abstract Row C (index 2)
    const row_C = pay_rows[2];
    const total_work_value = row_C ? flt(row_C.current_bill) : 0;
    const row_A = bill_rows.find(r => r.sino === "A");
    if (row_A) frappe.model.set_value(row_A.doctype, row_A.name, "amount", total_work_value);

    // B1 → SGST (Payment Abstract Row D1 → index 3)
    const sgst = pay_rows[3] ? flt(pay_rows[3].current_bill) : 0;
    const row_B1 = bill_rows.find(r => r.sino === "B1");
    if (row_B1) frappe.model.set_value(row_B1.doctype, row_B1.name, "amount", sgst);

    // B2 → CGST (Payment Abstract Row D2 → index 4)
    const cgst = pay_rows[4] ? flt(pay_rows[4].current_bill) : 0;
    const row_B2 = bill_rows.find(r => r.sino === "B2");
    if (row_B2) frappe.model.set_value(row_B2.doctype, row_B2.name, "amount", cgst);

    // B3 → IGST (Payment Abstract Row D3 → index 5)
    const igst = pay_rows[5] ? flt(pay_rows[5].current_bill) : 0;
    const row_B3 = bill_rows.find(r => r.sino === "B3");
    if (row_B3) frappe.model.set_value(row_B3.doctype, row_B3.name, "amount", igst);

    // 🔥 NEW: Row B (Tax Value) = B1 + B2 + B3
    const tax_value = sgst + cgst + igst;
    const row_B = bill_rows.find(r => r.sino === "B");
    if (row_B) frappe.model.set_value(row_B.doctype, row_B.name, "amount", tax_value);

    // 🔥 NEW: Row C (Total incl GST) = A + B
    const total_incl_gst = total_work_value + tax_value;
    const row_C_invoice = bill_rows.find(r => r.sino === "C");
    if (row_C_invoice) frappe.model.set_value(row_C_invoice.doctype, row_C_invoice.name, "amount", total_incl_gst);

    // Row D (Other Taxes - Deductions) → Payment Abstract Row F (TOTAL STATUARY DEDUCTIONS) → index 12
    const statutory_deductions = pay_rows[12] ? flt(pay_rows[12].current_bill) : 0;
    const row_D = bill_rows.find(r => r.sino === "D");
    if (row_D) frappe.model.set_value(row_D.doctype, row_D.name, "amount", statutory_deductions);

    // Row E (Other Taxes - Collections) → Payment Abstract Row G (TOTAL OTHER TAXES) → index 15
    const other_taxes = pay_rows[15] ? flt(pay_rows[15].current_bill) : 0;
    const row_E = bill_rows.find(r => r.sino === "E");
    if (row_E) frappe.model.set_value(row_E.doctype, row_E.name, "amount", other_taxes);

    // Row F → Gross Total incl. of all Taxes (index 16)
    const gross_total = pay_rows[16] ? flt(pay_rows[16].current_bill) : 0;
    const row_F = bill_rows.find(r => r.sino === "F");
    if (row_F) frappe.model.set_value(row_F.doctype, row_F.name, "amount", gross_total);

    // Row G → TOTAL BASIC DEDUCTIONS (index 34)
    const basic_deductions = pay_rows[34] ? flt(pay_rows[34].current_bill) : 0;
    const row_G = bill_rows.find(r => r.sino === "G");
    if (row_G) frappe.model.set_value(row_G.doctype, row_G.name, "amount", basic_deductions);

    // Row H → Total Release (index 48)
    const release_amount = pay_rows[48] ? flt(pay_rows[48].current_bill) : 0;
    const row_H = bill_rows.find(r => r.sino === "H");
    if (row_H) frappe.model.set_value(row_H.doctype, row_H.name, "amount", release_amount);

    // Row I → Net Payable = F + G + H
    const net_payable = gross_total + basic_deductions + release_amount;
    const row_I = bill_rows.find(r => r.sino === "I");
    if (row_I) frappe.model.set_value(row_I.doctype, row_I.name, "amount", net_payable);

    frm.refresh_field('custom_invoicebill');
    
}

// TOTAL CURRENT BILL AMOUNT (sum of current_amount)
function update_total_current_bill_amount(frm) {
    const rows = frm.doc.custom_invoice_abstract || [];
    let total = 0;
    rows.forEach(r => total += flt(r.current_amount) || 0);
    frm.set_value("custom_total_current_bill_amount", total);
    console.log(`Total Current Bill Amount = ${total}`);
    // ---- NEW: push the total into Payment Abstract (first row) ----
    const pay_rows = frm.doc.custom_purchase_invoice_payment_abstract || [];
    if (pay_rows[0]) {
        frappe.model.set_value(pay_rows[0].doctype, pay_rows[0].name, "current_bill", total);
        frm.refresh_field('custom_purchase_invoice_payment_abstract');
    }
    update_invoice_bill_row_A(frm);
}
// TOTAL PREVIOUS BILL AMOUNT (sum of previous_amount)
function update_total_previous_bill_amount(frm) {
    const rows = frm.doc.custom_invoice_abstract || [];
    let total = 0;
    rows.forEach(r => total += flt(r.previous_amount) || 0);
    frm.set_value("custom_total_previous_bill_amount", total);
    console.log(`Total Previous Bill Amount = ${total}`);
    const pay_rows = frm.doc.custom_purchase_invoice_payment_abstract || [];
    if (pay_rows[0]) {
        frappe.model.set_value(pay_rows[0].doctype, pay_rows[0].name, "previous_bill", total);
        frm.refresh_field('custom_purchase_invoice_payment_abstract');
    }
}
//frappe.ui.form.on('Purchase Invoice Measurement Entry', {
frappe.ui.form.on('PI', {
    // ✅ CORRECT: This targets the custom_pi child table fields
    nos: function(frm, cdt, cdn) {
        console.log("Nos changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    },
    length: function(frm, cdt, cdn) {
        console.log("Length changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    },
    breadth: function(frm, cdt, cdn) {
        console.log("Breadth changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    },
    depth: function(frm, cdt, cdn) {
        console.log("Depth changed → Calculating...");
        calculate_measurement_qty(frm, cdt, cdn);
    }
});
// MAIN CALCULATION + VALIDATION (TOTAL QTY vs WO QTY)
function calculate_measurement_qty(frm, cdt, cdn) {
    const row = locals[cdt][cdn];
    if (!row) return;
    console.log("=== MEASUREMENT CALCULATION START ===");
    console.log("Row Data:", row);
    // ---- PREVENT OVER-WRITE WHILE USER IS TYPING
    const enteredFields = ['nos', 'length', 'breadth', 'depth'];
    const anyEmpty = enteredFields.some(f => row[f] === '' || row[f] === null);
    if (anyEmpty) {
        // At least one dimension is still blank → user is entering data.
        // Do NOT calculate yet – just exit.
        return;
    }
    // ---- INPUT VALUES ----
    const nos = flt(row.nos) || 0;
    const length= flt(row.length) || 0;
    const breadth=flt(row.breadth) || 0;
    const depth = flt(row.depth) || 0;
    const previous_billed_qty = flt(row.previous_billed_qty) || 0;
    // ---- PROPOSED TOTAL QTY ----
    const proposed_total_qty = nos * length * breadth * depth;
    // ---- WORK ORDER QTY (from IOW Abstract) ----
    const idx = row.idx - 1; // 0-based index
    const abs_rows = frm.doc.custom_invoice_abstract || [];
    const abs_row = abs_rows[idx];
    if (!abs_row) {
        console.warn("No corresponding abstract row found");
        return;
    }
    const work_order_qty = flt(abs_row.wo_qty) || 0;
    // ---- VALIDATION: TOTAL QTY MUST NOT EXCEED WORK ORDER QTY ----
    if (proposed_total_qty > work_order_qty) {
        const msg = __("Total Qty exceeds the work order quantity.");
        // 1. Normal pop-up alert
        frappe.msgprint(msg);
        // 2. Persistent green indicator at the bottom of the page
        frappe.show_alert({
            message: msg,
            indicator: 'red'
        }, 8); // stays for 8 seconds (optional – set 0 for indefinite)
        console.log(`Validation failed: Proposed total_qty ${proposed_total_qty} > Work order qty ${work_order_qty}`);
        // Reset the field that triggered the calculation (keeps UI clean)
        const field = frappe.utils.get_field_name_from_event(cur_frm, cdt, cdn);
        if (field) {
            frappe.model.set_value(cdt, cdn, field, flt(row[field]) || 0);
        }
        return; // BLOCK FURTHER CALCULATION
    }
    // ---- UPDATE MEASUREMENT FIELDS ----
    frappe.model.set_value(cdt, cdn, "total_qty", proposed_total_qty);
    frappe.model.set_value(cdt, cdn, "current_billed_qty", proposed_total_qty);
    frappe.model.set_value(cdt, cdn, "cumulative_billed_qty", proposed_total_qty + previous_billed_qty);
    frm.refresh_field("custom_pi");
    console.log(`Updated Total Qty: ${proposed_total_qty} | Current: ${proposed_total_qty} | Cumulative: ${proposed_total_qty + previous_billed_qty}`);
    //sync_with_items_table(frm, row);
    // ---- Sync with Items (only this row) ----
    sync_single_measurement_to_items(frm, row);
    setTimeout(() => {
        sync_measurement_to_abstract(frm);
        update_total_current_bill_amount(frm);
        update_total_previous_bill_amount(frm);
    }, 100);
    // Highlight the edited row
    highlight_child_row('custom_pi', row.idx);
}
// NEW: Sync **only** the edited measurement row to Items table
function sync_single_measurement_to_items(frm, measurement_row) {
    const item_rows = frm.doc.items || [];
    const idx = measurement_row.idx - 1; // 0-based
    // Find original data from API response (stored in abstract)
    const abs_rows = frm.doc.custom_invoice_abstract || [];
    const abs_row = abs_rows[idx];
    if (!abs_row) return;
    // Get original item data from stored workorder_items
    const itm = frm.workorder_items ? frm.workorder_items[idx] : null;
    if (!itm) return;
    const rate = flt(abs_row.total_qty) || 0; // Basic rate
    const previous_billed_qty = flt(measurement_row.previous_billed_qty) || 0;
    const previous_billed_amount = previous_billed_qty * rate;
    // Try to reuse existing item row (same service_code)
    let item_row = item_rows.find(r => r.item_code === measurement_row.service_code);
    if (!item_row) {
        item_row = frm.add_child('items', {
            purchase_order: itm.name,
            item_code: itm.item_code,
            item_name: itm.item_code,
            custom_description: itm.description,
            uom: itm.uom,
            gst_hsn_code: itm.gst_hsn_code,
            rate: itm.rate,
            custom_request_type: itm.custom_request_type,
            custom_project_type: itm.custom_project_type,
            custom_boq_no: itm.custom_boq_no,
            custom_reference_doctype: itm.custom_reference_doctype,
            custom_cost_family_code: itm.custom_cost_family_code,
            custom_cost_package_code: itm.custom_cost_package_code,
            custom_cost_group_code: itm.custom_cost_group_code,
            custom_project_code: itm.custom_project_code,
            custom_cost_type: itm.custom_cost_type,
            custom_working_type: itm.custom_working_type,
            is_ineligible_for_itc: itm.is_ineligible_for_itc,
            image: itm.image,
            conversion_factor: itm.conversion_factor,
            stock_qty: itm.stock_qty,
            expense_account: itm.expense_account,
            price_list_rate: itm.price_list_rate,
            base_price_list_rate: itm.base_price_list_rate,
            margin_type: itm.margin_type,
            margin_rate_or_amount: itm.margin_rate_or_amount,
            rate_with_margin: itm.rate_with_margin,
            discount_percentage: itm.discount_percentage,
            discount_amount: itm.discount_amount,
            item_tax_template: itm.item_tax_template,
            gst_treatment: itm.gst_treatment,
            base_rate: itm.base_rate,
            base_amount: itm.base_amount,
            pricing_rules: itm.pricing_rules,
            qty: 0,
            custom_upto_previous_billed_qty: 0,
            custom_upto_previous_billed_amount: 0
        });
    }
    // Update qty & trigger calculations
    frappe.model.set_value(item_row.doctype, item_row.name, "qty", measurement_row.total_qty);
    // UPDATE PREVIOUS BILLED QTY & AMOUNT
    frappe.model.set_value(item_row.doctype, item_row.name, "custom_upto_previous_billed_qty", previous_billed_qty);
    frappe.model.set_value(item_row.doctype, item_row.name, "custom_upto_previous_billed_amount", previous_billed_amount);
    // Trigger full calculation
    calculate_item_row(frm, item_row.doctype, item_row.name);
    frm.refresh_field('items');
}
/*function sync_single_measurement_to_items(frm, measurement_row) {
    const item_rows = frm.doc.items || [];
    const idx = measurement_row.idx - 1; // 0-based
    // Find original data from API response (stored in abstract)
    const abs_rows = frm.doc.custom_invoice_abstract || [];
    const abs_row = abs_rows[idx];
    if (!abs_row) return;
    // Get original item data from stored workorder_items
    const itm = frm.workorder_items ? frm.workorder_items[idx] : null;
    if (!itm) return;
    const rate = flt(abs_row.total_qty) || 0; // Basic rate
    const previous_billed_qty = flt(measurement_row.previous_billed_qty) || 0;
    const previous_billed_amount = previous_billed_qty * rate;
    // Try to reuse existing item row (same service_code)
    let item_row = item_rows.find(r => r.item_code === measurement_row.service_code);
    if (!item_row) {
        item_row = frm.add_child('items', {
            purchase_order: itm.name,
            item_code: itm.item_code,
            item_name: itm.item_code,
            custom_description: itm.description,
            uom: itm.uom,
            gst_hsn_code: itm.gst_hsn_code,
            rate: itm.rate,
            item_tax_template: itm.item_tax_template,   // ← this line already existed
            custom_request_type: itm.custom_request_type,
            custom_project_type: itm.custom_project_type,
            custom_boq_no: itm.custom_boq_no,
            custom_reference_doctype: itm.custom_reference_doctype,
            custom_cost_family_code: itm.custom_cost_family_code,
            custom_cost_package_code: itm.custom_cost_package_code,
            custom_cost_group_code: itm.custom_cost_group_code,
            custom_project_code: itm.custom_project_code,
            custom_cost_type: itm.custom_cost_type,
            custom_working_type: itm.custom_working_type,
            is_ineligible_for_itc: itm.is_ineligible_for_itc,
            image: itm.image,
            conversion_factor: itm.conversion_factor,
            stock_qty: itm.stock_qty,
            expense_account: itm.expense_account,
            price_list_rate: itm.price_list_rate,
            base_price_list_rate: itm.base_price_list_rate,
            margin_type: itm.margin_type,
            margin_rate_or_amount: itm.margin_rate_or_amount,
            rate_with_margin: itm.rate_with_margin,
            discount_percentage: itm.discount_percentage,
            discount_amount: itm.discount_amount,
            item_tax_template: itm.item_tax_template,
            gst_treatment: itm.gst_treatment,
            base_rate: itm.base_rate,
            base_amount: itm.base_amount,
            pricing_rules: itm.pricing_rules,
            qty: 0,
            custom_upto_previous_billed_qty: 0,
            custom_upto_previous_billed_amount: 0
        });
    }
    // Update qty & trigger calculations
    frappe.model.set_value(item_row.doctype, item_row.name, "qty", measurement_row.total_qty);
    // UPDATE PREVIOUS BILLED QTY & AMOUNT
    frappe.model.set_value(item_row.doctype, item_row.name, "custom_upto_previous_billed_qty", previous_billed_qty);
    frappe.model.set_value(item_row.doctype, item_row.name, "custom_upto_previous_billed_amount", previous_billed_amount);
    calculate_item_row(frm, item_row.doctype, item_row.name);
    item_row.trigger('item_tax_template');   // adds/updates tax rows from the template
    item_row.trigger('qty');                  // ensures amount & tax amounts are recalculated
    item_row.trigger('rate');

    // Also force totals recalculation (updates GST Details section in header)
    frm.calculate_taxes_and_totals();

    frm.refresh_field('items');
}*/

// NEW: INVOICE ABSTRACT CALCULATIONS (ALL THREE: WO, CUMULATIVE, CURRENT)
frappe.ui.form.on('IOW Abstract', {
    total_qty: function(frm, cdt, cdn) {
        console.log("Basic Rate (total_qty) changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    wo_qty: function(frm, cdt, cdn) {
        console.log("WO Qty (wo_qty) changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    current_qty: function(frm, cdt, cdn) {
        console.log("Current Qty changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    cumulative_qty: function(frm, cdt, cdn) {
        console.log("Cumulative Qty changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    previous_qty: function(frm, cdt, cdn) {
        console.log("Previous Qty changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    gst: function(frm, cdt, cdn) {
        console.log("GST changed to Calculating...");
        calculate_abstract_row(frm, cdt, cdn);
    },
    form_render: function(frm, cdt, cdn) {
        setTimeout(() => {
            update_total_current_bill_amount(frm);
            update_total_previous_bill_amount(frm);
        }, 50);
    }
});
// Row add / remove handlers on the child table itself
frappe.ui.form.on('Purchase Invoice', {
    custom_invoice_abstract_add: function(frm) {
        update_total_current_bill_amount(frm);
        update_total_previous_bill_amount(frm);
    },
    custom_invoice_abstract_remove: function(frm) {
        update_total_current_bill_amount(frm);
        update_total_previous_bill_amount(frm);
    }
});
function calculate_abstract_row(frm, cdt, cdn) {
    const row = locals[cdt][cdn];
    if (!row) {
        console.warn("Row not found for calculation");
        return;
    }
    console.log("=== ABSTRACT CALCULATION START ===");
    console.log("Row Data:", row);
    // Get values safely
    const basic_rate = flt(row.total_qty) || 0; // Basic Rate (total_qty)
    const wo_qty = flt(row.wo_qty) || 0;
    const current_qty = flt(row.current_qty) || 0;
    const cumulative_qty = flt(row.cumulative_qty) || 0;
    const previous_qty = flt(row.previous_qty) || 0;
    const gst = flt(row.gst) || 0; // GST percentage (entered manually)
    // WO AMOUNT SECTION
    const wo_amount = basic_rate * wo_qty;
    frappe.model.set_value(cdt, cdn, "wo_amount", wo_amount);
    console.log(`WO Amount: ${basic_rate} × ${wo_qty} = ${wo_amount}`);
    const wo_gst_amount = wo_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "wo_gst_amount", wo_gst_amount);
    console.log(`WO GST Amount: ${wo_amount} × ${gst}% = ${wo_gst_amount}`);
    const wo_net_amount = wo_amount + wo_gst_amount;
    frappe.model.set_value(cdt, cdn, "wo_net_amount", wo_net_amount);
    console.log(`WO Net Amount: ${wo_amount} + ${wo_gst_amount} = ${wo_net_amount}`);
    // CUMULATIVE AMOUNT SECTION
    const cumulative_amount = basic_rate * cumulative_qty;
    frappe.model.set_value(cdt, cdn, "cumulative_amount", cumulative_amount);
    console.log(`Cumulative Amount: ${basic_rate} × ${cumulative_qty} = ${cumulative_amount}`);
    const cumulative_gst_amount = cumulative_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "cumulative_gst_amount", cumulative_gst_amount);
    console.log(`Cumulative GST Amount: ${cumulative_amount} × ${gst}% = ${cumulative_gst_amount}`);
    const cumulative_net_amount = cumulative_amount + cumulative_gst_amount;
    frappe.model.set_value(cdt, cdn, "cumulative_net_amount", cumulative_net_amount);
    console.log(`Cumulative Net Amount: ${cumulative_amount} + ${cumulative_gst_amount} = ${cumulative_net_amount}`);
    // PREVIOUS AMOUNT SECTION
    const previous_amount = basic_rate * previous_qty;
    frappe.model.set_value(cdt, cdn, "previous_amount", previous_amount);
    console.log(`Previous Amount: ${basic_rate} × ${previous_qty} = ${previous_amount}`);
    const previous_gst_amount = previous_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "previous_gst_amount", previous_gst_amount);
    console.log(`Previous GST Amount: ${previous_amount} × ${gst}% = ${previous_gst_amount}`);
    const previous_net_amount = previous_amount + previous_gst_amount;
    frappe.model.set_value(cdt, cdn, "previous_net_amount", previous_net_amount);
    console.log(`Previous Net Amount: ${previous_amount} + ${previous_gst_amount} = ${previous_net_amount}`);
    // CURRENT AMOUNT SECTION (NEW)
    const current_amount = basic_rate * current_qty;
    frappe.model.set_value(cdt, cdn, "current_amount", current_amount);
    console.log(`Current Amount: ${basic_rate} × ${current_qty} = ${current_amount}`);
    const current_gst_amount = current_amount * gst / 100;
    frappe.model.set_value(cdt, cdn, "current_gst_amount", current_gst_amount);
    console.log(`Current GST Amount: ${current_amount} × ${gst}% = ${current_gst_amount}`);
    const current_net_amount = current_amount + current_gst_amount;
    frappe.model.set_value(cdt, cdn, "current_net_amount", current_net_amount);
    console.log(`Current Net Amount: ${current_amount} + ${current_gst_amount} = ${current_net_amount}`);
    // Refresh custom_invoice_abstract table
    frm.refresh_field("custom_invoice_abstract");
    // Update total current bill amount after every row calculation
    update_total_current_bill_amount(frm);
    update_total_previous_bill_amount(frm);
    // Highlight the edited row
    highlight_child_row('custom_pi', row.idx);
    console.log("=== ABSTRACT CALCULATION END ===");
}
// HELPER FUNCTIONS (UNCHANGED)
function set_dynamic_naming_series(frm) {
    if (!frm.doc.custom_order_type) { frm.set_df_property('naming_series','hidden',1); return; }
    let s = '';
    switch(frm.doc.custom_order_type){
        case 'Service Request': s='{custom_company_letter}.-.{custom_bussiness_unit}.-.YYYY.-.SCBILL.-.{custom_job_code}.-.###';break;
        case 'Purchase Request': s='{custom_company_letter}.-.{custom_bussiness_unit}.-.YYYY.-.PCBILL.-.{custom_job_code}.-.###';break;
        case 'Asset Request': s='{custom_company_letter}.-.{custom_bussiness_unit}.-.YYYY.-.ACBILL.-.{custom_job_code}.-.###';break;
    }
    frm.set_df_property('naming_series','hidden',0);
    frm.set_df_property('naming_series','read_only',1);
    frm.set_value('naming_series',s);
}
function set_fields(frm){
    if(frm.doc.custom_order_type==='Asset Request'){
        frm.set_query("item_code","items",()=>({filters:{is_fixed_asset:1}}));
    }
    if(frm.doc.custom_order_type==="Purchase Request"){
        frm.set_query("item_code","items",()=>({filters:{is_stock_item:1}}));
    }
    if(frm.doc.custom_order_type==="Service Request"){
        $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class*="grid-add-row"]').hide();
        $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class*="grid-remove-rows"]').hide();
        frm.set_query("item_code","items",()=>({filters:{is_stock_item:0,is_fixed_asset:0}}));
        frm.set_query('supplier',()=>({filters:{custom_category_of_works:'Contractor'}}));
        frm.set_query('custom_work_order_list_invoice',()=>({filters:{custom_order_type:'Service Request'}}));
        frm.set_df_property('custom_pi', 'hidden', 0);
        frm.set_df_property('custom_purchase_invoice_payment_abstract', 'hidden', 0);
        frm.set_df_property('custom_bill_creation_details', 'hidden', 0);
        frm.set_df_property('custom_invoice_abstract', 'hidden', 0);
    } else {
        frm.set_df_property('custom_pi', 'hidden', 1);
        frm.set_df_property('custom_purchase_invoice_payment_abstract', 'hidden', 1);
        frm.set_df_property('custom_bill_creation_details', 'hidden', 1);
        frm.set_df_property('custom_invoice_abstract', 'hidden', 1);
    }
}
function update_reference_items(frm){
    if(!frm.doc.items?.length) return;
    const map={};
    frm.doc.items.forEach(i=>{
        const c=i.item_code;
        if(!map[c]) map[c]={item_code:c,item_name:i.item_name,qty:0,rate:i.rate,amount:0};
        map[c].qty = flt(map[c].qty)+flt(i.qty);
        map[c].amount = map[c].qty*flt(map[c].rate);
    });
    frm.clear_table('custom_reference_items');
    Object.values(map).forEach(r=>{
        const row=frm.add_child('custom_reference_items');
        row.item_code=r.item_code; row.item_name=r.item_name;
        row.qty=r.qty; row.rate=r.rate; row.amount=r.amount;
    });
    frm.refresh_field('custom_reference_items');
}
function calculate_item_row(frm, cdt, cdn) {
    const d = locals[cdt][cdn];
    if (!d) return;
    const amount = flt(d.qty) * flt(d.rate);
    frappe.model.set_value(cdt, cdn, 'amount', amount);
    const gstAmt = amount * flt(d.custom_gst || 0) / 100;
    frappe.model.set_value(cdt, cdn, 'custom_gst_amount', gstAmt);
    const totalVal = amount + gstAmt;
    frappe.model.set_value(cdt, cdn, 'custom_total_value', totalVal);
    frappe.model.set_value(cdt, cdn, 'custom_current_bill_qty', flt(d.qty));
    frappe.model.set_value(cdt, cdn, 'custom_current_bill_amount', totalVal);
    const prevQty = flt(d.custom_upto_previous_billed_qty || 0);
    const prevAmt = flt(d.custom_upto_previous_billed_amount || 0);
    frappe.model.set_value(cdt, cdn, 'custom_total_qty', flt(d.qty) + prevQty);
    frappe.model.set_value(cdt, cdn, 'custom_total_amount', totalVal + prevAmt);
}
// PURCHASE INVOICE ITEM HANDLERS (UNCHANGED)
frappe.ui.form.on('Purchase Invoice Item', {
    qty: function (frm, cdt, cdn) { calculate_item_row(frm, cdt, cdn); },
    rate: function (frm, cdt, cdn) { calculate_item_row(frm, cdt, cdn); },
    custom_gst: function (frm, cdt, cdn) { calculate_item_row(frm, cdt, cdn); },
    form_render: function (frm, cdt, cdn) {
        const ot = frm.doc.custom_order_type;
        const row = locals[cdt][cdn];
        const gridRow = cur_frm.fields_dict.items.grid.grid_rows[row.idx - 1];
        const serviceFields = [
            'custom_gst','custom_gst_amount','custom_total_value',
            'custom_current_bill_qty','custom_upto_previous_billed_qty',
            'custom_total_qty','custom_current_bill_amount',
            'custom_upto_previous_billed_amount','custom_total_amount',
            'custom_description'
        ];
        const hide = f => gridRow.docfields.find(df=>df.fieldname===f).hidden = 1;
        const show = f => gridRow.docfields.find(df=>df.fieldname===f).hidden = 0;
        if (ot === "Service Request") {
            serviceFields.forEach(show);
            ['custom_upto_previous_billed_qty','custom_upto_previous_billed_amount'].forEach(f => {
                const df = gridRow.docfields.find(d=>d.fieldname===f);
                if (df) df.read_only = 1;
            });
        } else {
            serviceFields.forEach(hide);
        }
        cur_frm.refresh_field('items');
    }
});
// PAYMENT ABSTRACT HANDLERS
frappe.ui.form.on('Purchase Invoice Payment Abstract', {
    current_bill: function (frm, cdt, cdn) {
        const child = locals[cdt][cdn];
        const prev = flt(child.previous_bill || 0);
        const cur = flt(child.current_bill || 0);
        frappe.model.set_value(cdt, cdn, "total_value_upto_this_bill", prev + cur);
        // NEW: Automatically set select_type based on current_bill sign
        if (cur < 0) {
            frappe.model.set_value(cdt, cdn, "select_type", "Deduction");
        } else {
            frappe.model.set_value(cdt, cdn, "select_type", "Addition");
        }
        _recalculate_payment_groups(frm, child.idx);
        if (child.idx === 3) {
            _update_row18_from_c(frm);
            _update_row21_from_row3(frm);
            _update_row23_retention(frm);
        }
        if ([3, 18].includes(child.idx)) {
            _update_row20_current(frm);
        }
        // Update Row 35 if any row 20–34 changes
        if (child.idx >= 20 && child.idx <= 34) {
            _update_row35_total_deductions(frm);
        }
        // Update Total Release if any row 36–48 changes
        if (child.idx >= 36 && child.idx <= 48) {
            _update_total_release(frm);
        }
        update_invoice_bill_row_A(frm);
    },
    previous_bill: function (frm, cdt, cdn) {
        const child = locals[cdt][cdn];
        const prev = flt(child.previous_bill || 0);
        const cur = flt(child.current_bill || 0);
        frappe.model.set_value(cdt, cdn, "total_value_upto_this_bill", prev + cur);
        _recalculate_payment_groups(frm, child.idx);
        if (child.idx >= 20 && child.idx <= 34) {
            _update_row35_total_deductions(frm);
        }
        if (child.idx >= 36 && child.idx <= 48) {
            _update_total_release(frm);
        }
        update_invoice_bill_row_A(frm);
    },
    per: function (frm, cdt, cdn) {
        const child = locals[cdt][cdn];
        const pct = flt(child.per);
        const rows = frm.doc.custom_purchase_invoice_payment_abstract;
        const baseRow = rows[6];
        const baseVal = flt(baseRow ? baseRow.current_bill : 0);
        const setCur = v => frappe.model.set_value(cdt, cdn, "current_bill", v);
        const idx = child.idx;
        if ([4,5,6].includes(idx)) setCur(baseVal * pct / 100);
        if (idx === 9) {
            const rowC = rows[2];
            setCur(-flt(rowC ? rowC.current_bill : 0) * pct / 100);
        }
        if (idx === 10) setCur(flt(rows[0] ? rows[0].current_bill : 0) * pct / 100);
        if (idx === 11) setCur(-baseVal * pct / 100);
        if (idx === 12) setCur(pct * flt(frm.doc.custom_basic_amount) / 100);
        if (idx === 18) {
            _update_row18_from_c(frm);
            _update_row20_percentage(frm);
        }
        if (idx === 21) {
            _update_row21_from_row3(frm);
        }
        if ([3, 18, 21].includes(idx)) {
            _update_row20_current(frm);
        }
        if (idx >= 20 && idx <= 34) {
            _update_row35_total_deductions(frm);
        }
        if (idx >= 36 && idx <= 48) {
            _update_total_release(frm);
        }
        if ([9,10,11,12].includes(idx)) _recalculate_payment_groups(frm, idx);
        update_invoice_bill_row_A(frm);
    }
});
// Row 18: % of Row C
function _update_row18_from_c(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 18) return;
    const rowC = rows[2];
    const rowI = rows[17];
    const cCur = flt(rowC ? rowC.current_bill : 0);
    const pct = flt(rowI ? rowI.per : 0);
    const newCur = cCur * pct / 100;
    frappe.model.set_value(rowI.doctype, rowI.name, "current_bill", newCur);
}
// Row 20: 100% - Row 18 %
function _update_row20_percentage(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 20) return;
    const rowI = rows[17];
    const row20 = rows[19];
    const iPct = flt(rowI ? rowI.per : 0);
    const newPct = 100 - iPct;
    frappe.model.set_value(row20.doctype, row20.name, "per", newPct);
}
// Row 20: -(C - I)
function _update_row20_current(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 20) return;
    const rowC = rows[2];
    const rowI = rows[17];
    const row20 = rows[19];
    const cCur = flt(rowC ? rowC.current_bill : 0);
    const iCur = flt(rowI ? rowI.current_bill : 0);
    const newCur = -(cCur - iCur);
    frappe.model.set_value(row20.doctype, row20.name, "current_bill", newCur);
    const prev = flt(row20.previous_bill || 0);
    frappe.model.set_value(row20.doctype, row20.name, "total_value_upto_this_bill", newCur + prev);
}
// Row 21: - (Row 3 × per%)
function _update_row21_from_row3(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 21) return;
    const row3 = rows[2];
    const row21 = rows[20];
    const base = flt(row3 ? row3.current_bill : 0);
    const pct = flt(row21 ? row21.per : 0);
    const newCur = - (base * pct / 100);
    frappe.model.set_value(row21.doctype, row21.name, "current_bill", newCur);
    const prev = flt(row21.previous_bill || 0);
    frappe.model.set_value(row21.doctype, row21.name, "total_value_upto_this_bill", newCur + prev);
}
// Row 23: - (Row 3 × 5%)
function _update_row23_retention(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 23) return;
    const row3 = rows[2];
    const row23 = rows[22];
    const base = flt(row3 ? row3.current_bill : 0);
    const newCur = - (base * 5 / 100);
    frappe.model.set_value(row23.doctype, row23.name, "current_bill", newCur);
    const prev = flt(row23.previous_bill || 0);
    frappe.model.set_value(row23.doctype, row23.name, "total_value_upto_this_bill", newCur + prev);
}
// Row 35 – Total Basic Deductions = Sum(Rows 20 to 34)
function _update_row35_total_deductions(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 35) return;
    let curSum = 0, prevSum = 0, totSum = 0;
    for (let i = 19; i <= 33; i++) { // idx 20 to 34 → 0-based 19 to 33
        const r = rows[i];
        if (r) {
            curSum += flt(r.current_bill || 0);
            prevSum += flt(r.previous_bill || 0);
            totSum += flt(r.total_value_upto_this_bill || 0);
        }
    }
    const row35 = rows[34]; // idx = 35
    if (row35) {
        frappe.model.set_value(row35.doctype, row35.name, "current_bill", curSum);
        frappe.model.set_value(row35.doctype, row35.name, "previous_bill", prevSum);
        frappe.model.set_value(row35.doctype, row35.name, "total_value_upto_this_bill", totSum);
    }
}
// NEW: Total Release = Sum(Rows 36 to 48) i.e., L1 to L13
function _update_total_release(frm) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    if (!rows || rows.length < 49) return;
    let curSum = 0, prevSum = 0, totSum = 0;
    for (let i = 35; i <= 47; i++) { // idx 36 to 48 → 0-based 35 to 47 (L1 to L13)
        const r = rows[i];
        if (r) {
            curSum += flt(r.current_bill || 0);
            prevSum += flt(r.previous_bill || 0);
            totSum += flt(r.total_value_upto_this_bill || 0);
        }
    }
    const row_total = rows[48]; // Total Release (L)
    if (row_total) {
        frappe.model.set_value(row_total.doctype, row_total.name, "current_bill", curSum);
        frappe.model.set_value(row_total.doctype, row_total.name, "previous_bill", prevSum);
        frappe.model.set_value(row_total.doctype, row_total.name, "total_value_upto_this_bill", totSum);
    }
}
// RECALCULATE GROUPS
function _recalculate_payment_groups(frm, changedIdx) {
    const rows = frm.doc.custom_purchase_invoice_payment_abstract;
    const updateGroup = (srcIdxs, tgtIdx) => {
        let curSum = 0, prevSum = 0, totSum = 0;
        srcIdxs.forEach(i => {
            const r = rows[i];
            curSum += flt(r.current_bill || 0);
            prevSum += flt(r.previous_bill || 0);
            totSum += flt(r.total_value_upto_this_bill || 0);
        });
        const tgt = rows[tgtIdx];
        if (tgt) {
            frappe.model.set_value(tgt.doctype, tgt.name, "current_bill", curSum);
            frappe.model.set_value(tgt.doctype, tgt.name, "previous_bill", prevSum);
            frappe.model.set_value(tgt.doctype, tgt.name, "total_value_upto_this_bill", totSum);
        }
    };
    if ([1,2].includes(changedIdx)) updateGroup([0,1], 2);
    if ([4,5,6].includes(changedIdx)) updateGroup([3,4,5], 6);
    if ([3,7].includes(changedIdx)) updateGroup([2,6], 7);
    if ([9,10,11,12].includes(changedIdx)) updateGroup([8,9,10,11], 12);
    if ([14,15].includes(changedIdx)) updateGroup([13,14], 15);
    if ([8,13,16].includes(changedIdx)) updateGroup([7,12,15], 16);
    if ([18,19,20,21].includes(changedIdx)) updateGroup([17,18,19,20], 21);
    if ([24,25,26].includes(changedIdx)) updateGroup([23,24,25], 26);
    if ([28,29].includes(changedIdx)) updateGroup([27,28], 29);
    if ([31,32].includes(changedIdx)) updateGroup([30,31], 32);
    if ([37].includes(changedIdx)) updateGroup([36], 38);
    if ([17,22,27,30,33,34,31,39].includes(changedIdx)) updateGroup([16,21,26,29,32,33,30,38], 39);
    // Row 35 & Total Release handled separately
    frm.refresh_field('custom_purchase_invoice_payment_abstract');
    update_invoice_bill_row_A(frm);
}
function change_route(frm, doctype, docname){ frappe.set_route("Form", doctype, docname); }