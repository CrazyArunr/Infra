frappe.ui.form.on('Sales Invoice', {

    custom_project_code: function (frm) {
        frm.clear_table("items");
        if (frm.doc.custom_project_code) {
            frm.set_query("custom_boq_list", () => {
                return {
                    filters: {
                        custom_code: frm.doc.custom_job_code,
                    }
                }
            })
        }

        frm.call({
            method: "ect_infra_customizations.ect_infra_customizations.api.get_item",
            callback: function (res) {
                console.log(res);
                var value = res.message;

                if (value && value.length > 0) {  
                    var item_code = value[0].name; 
                    var item_name = value[0].item_name;

                    var row = frm.add_child('items', {
                        item_code: item_code,
                        item_name: item_name,
                        uom:"Nos",
                        qty: "1"
                    });

                    frm.refresh_field('items');
                } else {
                    console.log("No item found.");
                }
            }
        });
    },
   

    custom_boq_list: function (frm) {
        frm.clear_table("custom_boq_detail");
        if (frm.doc.custom_boq_list) {
            var boq = frm.doc.custom_boq_list;
            console.log(boq);
            frm.call({
                method: "ect_infra_customizations.ect_infra_customizations.api.get_boq_details",
                args: {
                    boq: boq
                },
                callback: function (res) {
                    console.log(res.message);
                    var value = res.message;
                    for (var i = 0; i < value.length; i++) {
                        frm.add_child("custom_boq_detail", {
                            boq_type: value[i].boq_type,
                            boq_name: value[i].boq_name,
                            cost_family_codename: value[i].cost_family_codename,
                            boq_no: value[i].boq_no,
                            short_specification: value[i].short_specification,
                            units: value[i].units,
                            quantityi: value[i].quantityi,
                            sales_ratei: value[i].sales_ratei,
                            sales_amount_basic_i: value[i].sales_amount_basic_i,
                            gsti: value[i].gsti,
                            gst_ratei: value[i].gst_ratei,
                            net_amounti: value[i].net_amounti,
                        });
                    }
                    frm.refresh_field("custom_boq_detail");
                }
            });

            var list = ["The Estimated amount For the Work Executed", "COS BILL EXECUTED AMOUNT", "Amount reflecting adjusment in Price (For Price Esclation)",
                            "<b>The Total Value Of work Executed after adjusting the Price  esclation</b>", "GST", "SGST", "CGST", "IGST", "<b>TOTAL Value of Work Executed (Including GST)</b>",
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







    refresh: function (frm) {

       
                               
                    $('[data-fieldname="custom_purchase_invoice_payment_abstract"] [class="row-index sortable-handle col"]').attr("style", "pointer-events:none;")
                    $('[class="btn btn-default ellipsis"]').css("display", "none");
                    $('[class="inner-group-button show"]').css("display", "none");
        frm.add_custom_button("Bill", function () {
            frm.clear_table("custom_boq_details_client_bill")
            if (frm.doc.custom_boq_list) {
                frappe.call({
                   method: 'ect_infra_customizations.ect_infra_customizations.api.get_previous_client_bill',
                    args: {
                        "boq": frm.doc.custom_boq_list,
                    },
                        async: false,
                        callback: function (res) {
                            if (res.message) {
                                var value = res.message;
                                console.log(value);
                                for (var i = 0; i < value.length; i++) {
                                    var row = frm.add_child('custom_boq_details_client_bill', {
                                        boq_no: value[i].custom_boq_list,
                                        bill_no: value[i].name,
                                        bill_amount: value[i].grand_total,
                                        client_invoice_no: value[i].custom_client_invoice_no,
                                        client_invoice_amount:value[i].custom_client_invoice_amount,
                                    });
                                }
                                frm.refresh_field('custom_boq_details_client_bill');
                            }
                        }
                });
                frappe.call({
                    method: 'ect_infra_customizations.ect_infra_customizations.api.previous_bill_amount',
                    args: {
                        "boq": frm.doc.custom_boq_list,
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

        })
        
        
               
        
    







































        if (frm.doc.workflow_state == "Waiting For Approval") {
         console.log("workflow_state");
         frappe.call({
             method: 'ect_infra_customizations.ect_infra_customizations.api.create_client_bill_register',
             args: {
                 "docname": frm.doc.name,
                  "creator": frm.doc.owner,
                   },
             callback: function (res) {
                 if (res.message) {
                    
                 }
             }
         });
		}
		 if (frm.doc.workflow_state == "Rejected") {
           
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.api.set_rejected_client_bill',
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
             method: 'ect_infra_customizations.ect_infra_customizations.api.set_resent_client_bill',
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
                method: 'ect_infra_customizations.ect_infra_customizations.api.set_approved_client_bill',
                args: {
                    "docname": frm.doc.name,
                },
                callback: function (res) {
                    if (res.message) {
                    }
                }
            });
        }
            
    }
})


frappe.ui.form.on('Purchase Invoice Payment Abstract', {
    current_bill: function(frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var idx = child.idx;

        console.log('Current idx:', idx);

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
            console.log(`Updated row ${target_index}:`, {
                current_bill: target_row.current_bill,
                previous_bill: target_row.previous_bill,
                total_value_upto_this_bill: target_row.total_value_upto_this_bill
            });
        }

        if ([1,2,3].includes(idx)) {
            console.log('Condition (idx == 3) met');
            update_row([0, 1, 2], 3);
        } else if ([3,4,5,6,7,8].includes(idx)) {
            console.log('Condition (idx == 8) met');
            update_row([3, 4, 5, 6, 7], 8);
        } else if ([9,10,15,16].includes(idx)) {
            console.log('Condition (idx == 16) met');
            update_row([9, 10, 15], 16);
        }
        else if ([17,18,19,20,21].includes(idx)) {
            console.log('Condition (idx ==21 ) met');
            update_row([17, 18, 19, 20], 21);
        }
        else if ([23,24,25,26].includes(idx)) {
            console.log('Condition (idx ==26 ) met');
            update_row([23, 24, 25], 26);
        }
        else if ([27,28,29].includes(idx)) {
            console.log('Condition (idx ==29 ) met');
            update_row([27, 28], 29);
        }
        else if ([30,31,32].includes(idx)) {
            console.log('Condition (idx ==32 ) met');
            update_row([30, 31], 32);
        }
        else if ([36,38].includes(idx)) {
            console.log('Condition (idx ==38 ) met');
            update_row([36], 38);
        }
        else if ([16,21,26,30,36,39].includes(idx)) {
            console.log('Condition (idx == 39 ) met');
            update_row([16,21, 26, 29, 30, 36], 39);
        }
        else if (idx == 9) {
            var row3 = frm.doc.custom_purchase_invoice_payment_abstract[3]; 
            var row8 = frm.doc.custom_purchase_invoice_payment_abstract[8];  
            console.log(row3)
            console.log(row8)
            var val = row8 - row3
            console.log(val)
            frappe.model.set_value(cdt, cdn, "current_bill", cal);
        }
    },
    
   
  per: function(frm, cdt, cdn) {
    var child = locals[cdt][cdn];
    var idx = child.idx;
    var percentage = child.per;

    console.log('Current idx:', idx);
    console.log('Current percentage:', percentage);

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
                console.log('Sixth row current_bill:', val);
                var cal = val * percentage / 100;
                console.log(cal);
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 7) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                console.log('Seventh row current_bill:', val);
                var cal = val * percentage / 100;
                console.log(cal);
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 8) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                console.log('Eighth row current_bill:', val);
                var cal = val * percentage / 100;
                console.log(cal);
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 10) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[0];
            if (row) {
                var val = row.current_bill;
                console.log('Tenth row current_bill:', val);
                var cal = val * percentage / 100;
                console.log(cal);
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 11) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                console.log('Eleventh row current_bill:', val);
                var cal = -val * percentage / 100;
                console.log(cal);
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 14) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            var basicamount = frm.doc.custom_basic_amount;
            console.log(basicamount);
            if (row) {
                var val = row.current_bill;
                console.log('Fourteenth row current_bill:', val);
                var cal = percentage * basicamount;
                console.log(cal);
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 16) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                console.log('Sixteenth row current_bill:', val);
                var cal = -val * percentage / 100;
                console.log(cal);
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 24) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                console.log('Twenty-fourth row current_bill:', val);
                var cal = -val * percentage / 100;
                console.log(cal);
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 25) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                console.log('Twenty-fifth row current_bill:', val);
                var cal = -val * percentage / 100;
                console.log(cal);
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 26) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                console.log('Twenty-sixth row current_bill:', val);
                var cal = -val * percentage / 100;
                console.log(cal);
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 28) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                console.log('Twenty-eighth row current_bill:', val);
                var cal = -val * percentage / 100;
                console.log(cal);
                frappe.model.set_value(cdt, cdn, "current_bill", cal);
            }
        }
        if (idx == 29) {
            var row = frm.doc.custom_purchase_invoice_payment_abstract[3];
            if (row) {
                var val = row.current_bill;
                console.log('Twenty-ninth row current_bill:', val);
                var cal = -val * percentage / 100;
                console.log(cal);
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
