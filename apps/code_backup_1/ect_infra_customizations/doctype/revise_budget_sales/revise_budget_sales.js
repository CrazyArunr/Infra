// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('Revise Budget Sales', {
    project_code: function (frm) {
        frm.clear_table('boq_detail');
        frm.clear_table('revise_budget_detail');
        frm.clear_table('indirect_cost');
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.revise_budget_sales.revise_budget_sales.getacedata_direct',
            args: {
                "project": frm.doc.code,

            },
            callback: function (res) {
                if (res.message) {
                    var value = res.message;
                    console.log(value)
                    for (var i = 0; i < value.length; i++) {
                        var row = frm.add_child('boq_detail', {
                            boq_no: value[i].boq_no,
                            boq_type: value[i].boq_type,
                            boq_name: value[i].boq_name,
                            short_specification: value[i].short_specification,
                            cost_family_codename: value[i].cost_family_codename,
                            items: value[i].items,
                            units: value[i].units,
                            quantityi: value[i].quantityi,
                            sales_ratei: value[i].sales_ratei,
                            sales_amount_basic_i: value[i].sales_amount_basic_i,
                            gsti: value[i].gsti,
                            gst_ratei: value[i].gst_ratei,
                            net_amounti:value[i].net_amounti
                        });
                        
                    }

                    frm.refresh_field('boq_detail');
               
                }
            }
        });
        frappe.call({
        method: 'ect_infra_customizations.ect_infra_customizations.doctype.revise_budget_sales.revise_budget_sales.getacedata_revise',
        args: {
                "project": frm.doc.project_code,
        },
        callback: function (res) {
                if (res.message) {
                    var values = res.message;
                    console.log(values);
                    
                    for (var i = 0; i < values.length; i++) {
                    
                        
                        var row = frm.add_child('revise_budget_detail', {
                            boq_no: values[i].boq_no,
                            boq_type: values[i].boq_type,
                            boq_name: values[i].boq_name,
                            boq_short_item: values[i].short_specification,
                            cost_family_code: values[i].cost_family_codename,
                            cost_package_code: values[i].cost_package_codes,
                            cost_group_code: values[i].cost_group_codes,
                            working_type: values[i].budgeting_to,
                            unit: values[i].budget_units,
                            ace_quantity: values[i].quantitys,
                            ace_rate: values[i].sales_rate_basic,
                            ace_amount: (values[i].quantitys*values[i].sales_rate_basic)
                        });
                    }

                    frm.refresh_field('revise_budget_detail');
                }
            }
        });
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.revise_budget_sales.revise_budget_sales.getacedata_reviseindirect',
            args: {
                "project": frm.doc.project_code,
            },
            callback: function (res) {
                if (res.message) {
                    var values = res.message;
                    console.log(values);
                    
                    for (var i = 0; i < values.length; i++) {
                    
                        
                        var row = frm.add_child('indirect_cost', {
                            cost_family_code: values[i].cost_family_code,
                            cost_package: values[i].cost_package,
                            cost_group: values[i].cost_group,
                            unit: values[i].unit,
                            budget: values[i].budget,
                            cost: values[i].cost,
                            approved_amount: values[i].approved_amount,
                        
                        
                        });
                    }

                    frm.refresh_field('indirect_cost');
                }
            }
        });

    },


//   original_estimate_for_revised_total: function (frm) {
//     var total = frm.doc.original_estimate_for_revised_total;
//     var ace_total = frm.doc.ace_total;
//     var val = total - ace_total;
//     console.log(val);
//     var contract = frm.doc.contract_value;
//     var revise = val + contract;
//     console.log(revise);
//     var revise_tax = revise * 1.18;
//     frm.set_value("revice_contract_value_basic", revise);
//     frm.set_value("revice_contract_value_basic_tax", revise_tax);
// },


    revice_contract_value_basic: function (frm) {
        
        if (frm.doc.revise == 0) {
            var contract = frm.doc.contract_value_basic;
            console.log(contract);
        
            var revice_contractbasic = frm.doc.revice_contract_value_basic;
            console.log(revice_contractbasic);
        
            var revise_margin = revice_contractbasic - contract;
            console.log(revise_margin);
        
            frm.set_value("revise_margin", revise_margin);
            frm.refresh_field("revise_margin")
            
            var revisemargintax = revise_margin * 1.18;
            frm.set_value("revise_contract_value_tax", revisemargintax);
            frm.refresh_field("revise_contract_value_tax")
            
            var revisemarginper = ((revise_margin / revice_contractbasic) * 100);
            frm.set_value("revise_margin_", revisemarginper);
            frm.refresh_field("revise_margin_")
        }
        else {
            frm.set_value("revise_margin", revise_margin);
            frm.refresh_field("revise_margin")
            var revisemargintax = revise_margin * 1.18;
            frm.set_value("revise_contract_value_tax", revisemargintax);
            frm.refresh_field("revise_contract_value_tax")
            var revisemarginper = ((revise_margin / revice_contractbasic) * 100);
            frm.set_value("revise_margin_", revisemarginper);
            frm.refresh_field("revise_margin_")  
        }
       
    },

    
    


    refresh: function (frm) {
        frm.add_custom_button('Total', function () {
            var indirect_amount = 0;
            var revise_indirect = 0;
            for (var i = 0; i < frm.doc.indirect_cost.length; i++){
                var row = frm.doc.indirect_cost[i];
                indirect_amount += row.budget;
                revise_indirect += row.revise_amount;
                console.log("indirect_amount", indirect_amount)
            }
            frm.set_value("total_indirect_amount", indirect_amount)
            frm.refresh_field("total_indirect_amount")

            frm.set_value("original_estimate_for_revised_total_indirect", revise_indirect)
            frm.refresh_field("original_estimate_for_revised_total_indirect")
            
            var amount = 0;
            var aceamount = 0;
            for (var i = 0; i < frm.doc.revise_budget_detail.length; i++) {
                var row = frm.doc.revise_budget_detail[i];
                amount += row.total;
                aceamount += row.ace_amount; 
                console.log(amount);
            }
            frm.set_value("original_estimate_for_revised_total", amount);
            frm.refresh_field("original_estimate_for_revised_total")
            frm.set_value("ace_total", aceamount);
            frm.refresh_field("ace_total")




            if (frm.doc.boq_detail[0].total_value == 0) {
                var net_amount = 0;
                var sales_amount = 0;
                for (var i = 0; i < frm.doc.boq_detail.length; i++) {
                    var row = frm.doc.boq_detail[i];
                    net_amount += row.net_amounti;
                    sales_amount += row.sales_amount_basic_i
                    console.log("s",sales_amount)
                    console.log("n",net_amount);
                }
        
        
                frm.set_value("revice_contract_value_basic", sales_amount);
                 frm.refresh_field("revice_contract_value_basic")
                frm.set_value("revice_contract_value_basic_tax", net_amount);
                 frm.refresh_field("revice_contract_value_basic_tax")
            }
            else {
                var revise_amount = 0;
                var sales = 0;
                for (var i = 0; i < frm.doc.boq_detail.length; i++) {
                    var row = frm.doc.boq_detail[i];
                    revise_amount += row.total_value;
                    sales += row.sales_amounti_basic;
                    console.log("re",revise_amount);
                    console.log("sa",sales);
                }
            
                frm.set_value("revice_contract_value_basic", sales);
                frm.set_value("revice_contract_value_basic_tax", revise_amount);

            }
           
            var net_amount = 0;
            var total_value = 0;
            var ace_qty = 0;
            var revise_qty = 0;

            for (var i = 0; i < frm.doc.boq_detail.length; i++) {
                var row = frm.doc.boq_detail[i];
                net_amount += row.net_amounti;
                total_value += row.total_value || 0;
                ace_qty += row.quantityi;
                revise_qty += row.total_quantity || 0;
                console.log("s", total_value);
                console.log("n", net_amount);
                console.log("revise_qty", revise_qty);
            }

            frm.set_value("ace_quantity", ace_qty);
            frm.refresh_field("ace_quantity")
            frm.set_value("ace", net_amount);
            frm.refresh_field("ace")
            frm.set_value("revise_quantity", revise_qty);
             frm.refresh_field("revise_quantity")
            frm.set_value("revise", total_value);
             frm.refresh_field("revise")
            if (revise_qty == 0) {
                frm.set_value("original_revise_quantity", ace_qty);
                frm.set_value("original_revise_amount", net_amount);
                frm.refresh_field("original_revise_quantity")
                frm.refresh_field("original_revise_amount")
            }
            else {
                frm.set_value("original_revise_quantity", revise_qty - ace_qty);
                frm.refresh_field("original_revise_quantity")
                frm.set_value("original_revise_amount", total_value - net_amount);
                frm.refresh_field("original_revise_amount")
            }


            
            if (frm.doc.revise_budget_detail) {
               
                    var ace_amount = 0; 
                    var total = 0;       

                    for (var i = 0; i < frm.doc.revise_budget_detail.length; i++) {
                        var row = frm.doc.revise_budget_detail[i];
                        ace_amount += row.ace_amount || 0;  
                        total += row.total || 0;           
                    }

                    frm.set_value("ace_total", ace_amount);
                    frm.refresh_field("ace_total")
                    frm.set_value("original_estimate_for_revised_total", total);
                    frm.refresh_field("original_estimate_for_revised_total")
                
            }

 
        });



//         if (frm.doc.workflow_state == "Waiting For Approval") {
//          console.log("workflow_state");
//          frappe.call({
//              method: 'ect_infra_customizations.ect_infra_customizations.doctype.revise_budget_sales.revise_budget_sales.set_State',
//              args: {
//                  "docname": frm.doc.name,
//                    },
//              callback: function (res) {
//                  if (res.message) {
                    
//                  }
//              }
//          });
           
// 		}
// 		 if (frm.doc.workflow_state == "Rejected") {
//             console.log("custom_workflow_state");
//             frappe.call({
//                 method: 'ect_infra_customizations.ect_infra_customizations.doctype.revise_budget_sales.revise_budget_sales.set_Rejected',
//                 args: {
//                     "docname": frm.doc.name,
//                 },
//                 callback: function (res) {
//                     if (res.message) {
                        
//                     }
//                 }
//             });
// 		 }
// 		if (frm.doc.workflow_state == "Resent") {
//          console.log("workflow_state");
//          frappe.call({
//              method: 'ect_infra_customizations.ect_infra_customizations.doctype.revise_budget_sales.revise_budget_sales.set_Resent',
//              args: {
//                  "docname": frm.doc.name,
//                    },
//              callback: function (res) {
//                  if (res.message) {
                    
//                  }
//              }
//          });
//      }
//       if (frm.doc.workflow_state == "Authorized") {
//                 frappe.call({
//                 method: 'ect_infra_customizations.ect_infra_customizations.doctype.revise_budget_sales.revise_budget_sales.set_Approved',
//                 args: {
//                     "docname": frm.doc.name,
//                 },
//                 callback: function (res) {
//                     if (res.message) {
                       
//                     }
//                 }
//             });
    
//     }
        
if (frm.doc.docstatus == 1) {
   

    frappe.call({
        method: 'ect_infra_customizations.ect_infra_customizations.doctype.revise_budget_sales.revise_budget_sales.set_revisedbudget',
        args: {
            "name": frm.doc.name1,
			"amount": amount,
			"date":frm.doc.creation
        },
        callback: function (res) {
            if (res.message) {
                console.log("succeed");
                frappe.msgprint("Successfully updated");
            }
        }
	});
			
			
	// 		 frappe.call({
    //     method: 'ect_infra_customizations.ect_infra_customizations.doctype.revise_budget_sales.revise_budget_sales.set_previousrevisedbudget',
    //     args: {
    //         "name": frm.doc.name,
           
    //     },
    //     callback: function (res) {
    //         if (res.message) {
    //             console.log("succeed");
    //             frappe.msgprint("Successfully updated");
    //         } else {
    //             frappe.msgprint("Quantity is zero, no update needed");
    //         }
    //     }
    // });
}

	},


// after_save: function (frm) {
//         frm.call({
//             method: 'ect_infra_customizations.ect_infra_customizations.doctype.revise_budget_sales.revise_budget_sales.Create_ProjectRegister',
//             args: {
//                  "docname": frm.doc.name,
//                   "creator": frm.doc.owner,
//                  "jobcode": frm.doc.code,
               
//             },
//             callback: function (response) {
//                 console.log("response", response);
//                 if (response.message) {
//                     console.log("success");
//                 }
//             }
//         });
       

//     },
});


frappe.ui.form.on("Revise Budget Sales Detail", {
	amendment_qty: function (frm, cdt, cdn) {
		var d = locals[cdt][cdn];
		var revised = d.ace_quantity + d.amendment_qty;
		console.log(revised)
		frappe.model.set_value(cdt, cdn, 'original_estimate_for_revised_quantity', revised);
		
    },
     original_estimate_for_revised_rate: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn];
        var total = d.original_estimate_for_revised_quantity * d.original_estimate_for_revised_rate;
        frappe.model.set_value(cdt, cdn, 'total', total);
    },
    ace_amount:function(frm,cdt,cdn){
        var d = locals[cdt][cdn];
        if(d.ace_amount){
            if(d.total){
                var total_amount=d.total+d.ace_amount
            }
            else{
                var total_amount=d.ace_amount
            }
            var balance_amount=total_amount-d.utilized_amount
            d.balance_amount=balance_amount
        }
        frm.refresh_field("revise_budget_detail")
    },
    total:function(frm,cdt,cdn){
        var d = locals[cdt][cdn];
        if(d.total){
            if(d.ace_amount){
                var total_amount=d.total+d.ace_amount
            }
            else{
                var total_amount=d.total
            }
            var balance_amount=total_amount-d.utilized_amount
            d.balance_amount=balance_amount
        }
        frm.refresh_field("revise_budget_detail")
    },
});

frappe.ui.form.on("Revise Budget Boq Detail", {
    sales_ratei: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn]; 
        var qty = d.quantityi * d.sales_ratei
        console.log(qty)
        frappe.model.set_value(cdt, cdn, 'sales_amount_basic_i', qty);
    },
  
    gsti: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn]; 
        var gstamount = (d.sales_ratei * d.gsti/100) * d.quantityi;
        console.log(gstamount);
        frappe.model.set_value(cdt, cdn, 'gst_ratei', gstamount);
      
    },
    gst_ratei: function (frm, cdt, cdn) { 
        var d = locals[cdt][cdn]; 
        var netamount = d.gst_ratei + d.sales_ratei
        console.log(netamount)
        frappe.model.set_value(cdt, cdn, 'net_amounti', netamount);
    },
    
    amendment_qty: function (frm, cdt, cdn) { 
        var d = locals[cdt][cdn]; 
        var net = d.quantityi + d.amendment_qty
        console.log(net)
        frappe.model.set_value(cdt, cdn, 'total_quantity', net);
    },
    
    sales_ratei_basic: function (frm, cdt, cdn) { 
        var d = locals[cdt][cdn]; 
        var net = d.total_quantity * d.sales_ratei_basic
        console.log(net)
        frappe.model.set_value(cdt, cdn, 'sales_amounti_basic', net);
    },
    gstii: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn]; 
        var gstamount = (d.sales_ratei_basic * d.gstii/100) * d.total_quantity;
        console.log(gstamount);
        frappe.model.set_value(cdt, cdn, 'gstii_rate', gstamount);
    },
    
    gstii_rate: function (frm, cdt, cdn) { 
        var d = locals[cdt][cdn]; 
        var netamount = d.gstii_rate + d.sales_amounti_basic
        console.log(netamount)
        frappe.model.set_value(cdt, cdn, 'total_value', netamount);
    },
    
    
})


frappe.ui.form.on("Indirect Cost", {
    revise_amount: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn];

        var revise_amount = d.revise_amount || 0;
        console.log("revise_amount", revise_amount);

        if (revise_amount) {
            var amount = frm.doc.cost_amounti || 1;
            console.log(amount)
            var qty = (revise_amount / amount) * 100;
            var roundedQty = qty.toFixed(2);
            console.log("qty", roundedQty);
            frappe.model.set_value(cdt, cdn, 'cost', roundedQty);
        }
       
    },
    budget: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn];
        var budget = d.budget;
        if (budget) {
            frappe.model.set_value(cdt, cdn, 'balance_amount', budget); 
            
        }
            frm.refresh_field("indirect_cost")
    }
    
});




















	// if (frm.doc.docstatus == 1) {
	// 		var revisedDetails = [];
	// 		var Revise = frm.doc.revise_budget_detail;
	// 		for (var i=0; i < Revise.length; i++) {
	// 			if (Revise[i].amendment_qty != 0) {
	// 				revisedDetails.push(Revise[i]);
	// 			}
	// 		}
	// 		console.log(revisedDetails);

	// 		frappe.call({
	// 			method: 'ect_infra_customizations.ect_infra_customizations.doctype.revise_budget_sales.revise_budget_sales.set_revisedbudget',
	// 			args: {
	// 				"name": frm.doc.name1,
	// 				"revised_details": revisedDetails
	// 			},
	// 			callback: function (res) {
	// 				if (res.message) {
	// 					console.log("succeed");
	// 					 frappe.msgprint("Successfully updated")
	// 				}
	// 				else {
	// 					frappe.msgprint("Quantity is zero, no update needed")
	// 				}
	// 			}
	// 		});
	// 	}