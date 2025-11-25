// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt
frappe.ui.form.on('Revised Budget', {
    project_code: function (frm) {
        frm.clear_table('revise_budget_detail');
        frm.clear_table('indirect_cost_detail');
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.revised_budget.revised_budget.getacedata_direct',
            args: {
                "project": frm.doc.project_code,
            },
            callback: function (res) {
                if (res.message) {
                    var value = res.message;
                    console.log(value)
                    // var revisebasic = res.message.revice_contract_value_basic;
                    // console.log(revisebasic)
                    // var revisetax = res.message.revice_contract_value_basic_tax;
                    // console.log(revisetax)
                    // frm.set_value("revice_contract_value_basic", revisebasic)
                    // frm.set_value("revice_contract_value_basic_tax", revisetax)
                    for (var i = 0; i < value.length; i++) {
                        var row = frm.add_child('revise_budget_detail', {
                            boq_no: value[i].boq_no,
                            boq_type: value[i].boq_type,
                            boq_name: value[i].boq_name,
                            boq_short_item: value[i].boq_short_item,
                            cost_family_code: value[i].cost_family_code,
                            cost_package_code: value[i].cost_package_code,
                            cost_group_code: value[i].cost_group_code,
                            working_type: value[i].working_type,
                            unit: value[i].unit,
                            ace_quantity: value[i].ace_quantity,
                            ace_rate: value[i].ace_rate,
                            ace_amount: value[i].ace_amount,
                            revise_budget_quantity: value[i].original_estimate_for_revised_quantity,
                            revise_budget__rate: value[i].original_estimate_for_revised_rate,
                            revise_budget_amount: value[i].total
                        });
                    }

             
                    frm.refresh_field('revise_budget_detail');
               
                }
            }
        });
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.revised_budget.revised_budget.getacedata_indirect',
            args: {
                "project": frm.doc.project_code,
            },
            callback: function (res) {
                if (res.message) {
                    var value = res.message;
                    console.log(value)
               
                    for (var i = 0; i < value.length; i++) {
                        var row = frm.add_child('indirect_cost_detail', {
                            cost_family_code: value[i].cost_family_code,
                            cost_package_code: value[i].cost_package,
                            cost_group_code: value[i].cost_group,
                            unit: value[i].unit,
                            ace_amount: value[i].budget,
                            ace_weightage: value[i].cost,
                            revise_weightage: value[i].cost,
                            revise_amount:value[i].revise_amount,

                        }); 
                    }


             
                    frm.refresh_field('indirect_cost_detail');
               
                }
            }
        });
       
            
            
            
            frappe.db.get_list('Revise Budget Sales', {
            fields: ['revice_contract_value_basic', 'revice_contract_value_basic_tax', 'revise_margin', 'revise_margin_'],
            filters: {
                'project_code': frm.doc.project_code
            }
        }).then(records => {
            if (records && records.length > 0) {
                var record = records[0];
                console.log(record)
                var revisebasic = record.revice_contract_value_basic;
                console.log(revisebasic);
                var revisetax = record.revice_contract_value_basic_tax;
                console.log(revisetax);
                var revisebudget = record.revise_margin;
                console.log(revisebudget)
                var revisebudgetmar = record.revise_margin_;
                console.log(revisebudgetmar)
                frm.set_value("revice_contract_value_basic", revisebasic);
                frm.set_value("revice_contract_value_basic_tax", revisetax);
                frm.set_value("revise_budget_margin", revisebudget);
                frm.set_value("revise_budget_margin_", revisebudgetmar);
                
                frm.refresh_field("revice_contract_value_basic");
                frm.refresh_field("revice_contract_value_basic_tax");
                frm.refresh_field("revise_budget_margin");
                frm.refresh_field("revise_budget_margin_")
               
            }
        });

        //    frappe.call({
        //     method: "ect_infra_customizations.ect_infra_customizations.doctype.revised_budget.revised_budget.revise_value",
        //     args: {
        //         project_code : frm.doc.project_code,
        //     },
        //     callback: function (frm) {
        //         if (res.message) {
                    
        //         }
        //     }
        // })


    },
    



       contract_value_basic: function (frm) {
        var contractBasic = frm.doc.contract_value_basic;
        console.log(contractBasic)
           var contractbasictax = frm.doc.contract_value;
        console.log(contractbasictax)
        
        var acceptedcost = frm.doc.accepted_cost_basic;
        console.log(acceptedcost)
        frm.set_value("project_ace_basici", acceptedcost)
        // var lastjcrmargin = contractBasic - acceptedcost;
        // console.log(lastjcrmargin)
        // frm.set_value("last_jcr_margin", lastjcrmargin)
        // var lastjcrmarginper = lastjcrmargin / contractBasic
        // console.log(lastjcrmarginper)
        // frm.set_value("last_jcr", lastjcrmarginper)
        // var lastjcrmargintax = lastjcrmargin * 0.18
        // console.log(lastjcrmargintax)
        // frm.set_value("last_jcr_basic__taxes", lastjcrmargintax)
       
    },
    
    revice_contract_value_basic: function (frm) {
        var revisevalue = frm.doc.revice_contract_value_basic;
        var projectacebasic = frm.doc.project_ace_basici;
        var lastjcrmargin =  revisevalue - projectacebasic;
        console.log(lastjcrmargin)
        frm.set_value("last_jcr_margin", lastjcrmargin) 
        var lastjcrmarginper = lastjcrmargin / revisevalue
        console.log(lastjcrmarginper)
        frm.set_value("last_jcr", lastjcrmarginper)
        var lastjcrmargintax = lastjcrmargin * 1.18
        console.log(lastjcrmargintax)
        frm.set_value("last_jcr_basic__taxes", lastjcrmargintax)
         var contractvalue = frm.doc.contract_value
        var last = lastjcrmargintax / contractvalue
        frm.set_value("last",last)
    },
    revise_amounti: function (frm) {
        var revisedirect = frm.doc.revised_budget_amount;
        console.log(revisedirect)
        var reviseindirect = frm.doc.revise_amounti
        console.log(reviseindirect)
        var combine = revisedirect + reviseindirect;
        console.log(combine)
        frm.set_value("revise_budget_as_per_jcri", combine)
        var revisebasic = frm.doc.revice_contract_value_basic;
         console.log(revisebasic)
        var presentjcr = revisebasic - combine
        console.log(presentjcr)
        frm.set_value("present_jcr_margin_basicii", presentjcr)
        var prejcrper = presentjcr / revisebasic
        console.log(prejcrper)
        frm.set_value("present_jcr",prejcrper)
    },
    before_save: function (frm) {
         frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.revised_budget.revised_budget.get_previous_month',
            args: {
                "project": frm.doc.project_code,
            },
             callback: function (res) {
                 var mes = res.message;
                 console.log(mes)
                if (mes == 0 ) {
                    var date = frm.doc.present_jcr_last_date;
                    var month = frm.doc.present_jcr_month
                    frm.set_value("last_jcr_date", date)
                    frm.set_value("last_jcr_month", month)
                }
                else {
                     var val = res.message[0].present_jcr_month;
                    console.log(val)
                    var value = res.message[0].present_jcr_last_date;
                    console.log(value)
                    frm.set_value("last_jcr_month", val)
                    frm.set_value("last_jcr_date", value)
                }
            }
        });
        
        
    },
 refresh: function (frm) {
      frm.add_custom_button(__('Total'), function() {
                var aceamount = 0;
                var jobamount = 0;
                var estimateamount = 0;
                var revisedamount = 0;
                var orginalestimateamount = 0;
                var variance = 0;

            for (var i = 0; i < frm.doc.revise_budget_detail.length; i++) {
                var row = frm.doc.revise_budget_detail[i];
                aceamount += row.ace_amount;
                jobamount += row.job_status_amount;
                estimateamount += row.estimate_amount;
                revisedamount += row.revise_budget_amount;
                orginalestimateamount += row.original_estimate_for_revised_amount;
                variance +=  row.variance;  
            }

                frm.set_value('ace_amount', aceamount);
                frm.set_value('job_status_amount', jobamount);
                frm.set_value("estimate_amount", estimateamount);
                frm.set_value("revised_budget_amount", revisedamount);
                frm.set_value("original_estimate_for_revised_amount", orginalestimateamount);
                frm.set_value("variance", variance);
               

                console.log("Ace Amount:", aceamount);
                console.log("Job Amount:", jobamount);
                console.log("Estimate Amount:", estimateamount);
                console.log("Revised Budget Amount:", revisedamount);
                console.log("Original Estimate Amount:", orginalestimateamount);
                console.log("Variance:", variance);
          
                var aceindirect = 0;
                var jobindirect = 0;
                var estimateindirect = 0;
                var revisedindirect = 0;
                var varianceindirect = 0;
                   
                for (var i = 0; i < frm.doc.indirect_cost_detail.length; i++) {
                var row = frm.doc.indirect_cost_detail[i];
                    aceindirect += row.ace_amount;
                    jobindirect += row.job_status_amount;
                    estimateindirect += row.estimate_amount;
                    revisedindirect += row.revise_amount;
                    varianceindirect +=  row.variance_amount;  
            }

                frm.set_value('ace_amounti', aceindirect);
                frm.set_value('job_status_amounti',  jobindirect);
                frm.set_value("estimate_amounti", estimateindirect);
                frm.set_value("revise_amounti",  revisedindirect);
                frm.set_value("variancei",  varianceindirect);
                frm.save();

}, __('Calculate'));
     
     
     
     
        //  var Name = frm.doc.name
        // frm.set_value('name1', Name)
        // frm.add_custom_button('Make Revise Budget', () => {
        //        frappe.model.open_mapped_doc({
        //            method: 'ect_infra_customizations.ect_infra_customizations.doctype.revised_budget.revised_budget.Create_revise_sales',
        //            frm:frm
        //        })
        //  })
        
         if (frm.doc.workflow_state == "Waiting For Approval") {
         console.log("workflow_state");
         frappe.call({
             method: 'ect_infra_customizations.ect_infra_customizations.doctype.revised_budget.revised_budget.set_State',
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
            console.log("custom_workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.revised_budget.revised_budget.set_Rejected',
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
             method: 'ect_infra_customizations.ect_infra_customizations.doctype.revised_budget.revised_budget.set_Resent',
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
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.revised_budget.revised_budget.set_Approved',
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
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.revised_budget.revised_budget.Create_ProjectRegister',
            args: {
                 "docname": frm.doc.name,
                  "creator": frm.doc.owner,
                 "jobcode": frm.doc.code,
               
            },
            callback: function (response) {
                console.log("response", response);
                if (response.message) {
                    console.log("success");
                }
            }
        });
       

    },
});


frappe.ui.form.on("Revise Budget Detail", {
  job_status_quantity: function(frm, cdt, cdn) {
    var d = locals[cdt][cdn];
    var qty = d.ace_quantity - d.job_status_quantity;

    console.log(qty);

    
   if (qty < 0) {
        frappe.show_alert({
            message: __('The calculated quantity is negative. Setting it to zero.'),
            indicator: 'red'
        }, 7);
    }

    frappe.model.set_value(cdt, cdn, 'estimate_quantity', Math.max(qty, 0));
},

    estimate_quantity:function(frm, cdt, cdn) { 
                var d = locals[cdt][cdn];
                var revisedqty = d.job_status_quantity + d.estimate_quantity; 
                 frappe.model.set_value(cdt, cdn, 'revise_budget_quantity', revisedqty);
    },
    revise_budget_quantity: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn];
        var originalqty = d.revise_budget_quantity - d.ace_quantity;
        console.log("original",originalqty)
        frappe.model.set_value(cdt, cdn, 'original_estimate_for_revised_quantity', originalqty);
    },

    ace_rate: function (frm, cdt, cdn) { 
            var d = locals[cdt][cdn];
            var aceamount = d.ace_quantity * d.ace_rate
            console.log(aceamount)
        frappe.model.set_value(cdt, cdn, 'ace_amount', aceamount);
    },
   
    job_status_rate: function (frm, cdt, cdn) { 
            var d = locals[cdt][cdn];
            var jobamount = d.job_status_quantity * d.job_status_rate
            console.log(jobamount)
            frappe.model.set_value(cdt, cdn, 'job_status_amount', jobamount);
    },
    
    estimate_rate: function (frm, cdt, cdn) { 
            var d = locals[cdt][cdn];
            var estimateamount = d.estimate_quantity * d.estimate_rate
            console.log(estimateamount)
            frappe.model.set_value(cdt, cdn, 'estimate_amount', estimateamount);
    },
    
    original_estimate_for_revised_rate: function (frm, cdt, cdn) { 
            var d = locals[cdt][cdn];
            var originalamount = d.original_estimate_for_revised_quantity * d.original_estimate_for_revised_rate
            console.log(originalamount)
            frappe.model.set_value(cdt, cdn, 'original_estimate_for_revised_amount', originalamount);
    },
    estimate_amount: function(frm, cdt, cdn) {
        var d = locals[cdt][cdn];
        var revisedamount = d.job_status_amount + d.estimate_amount;
       
        frappe.model.set_value(cdt, cdn, 'revise_budget_amount', revisedamount);
       
    },
    revise_budget_amount: function (frm, cdt, cdn) { 
        var d = locals[cdt][cdn];
        var revised = d.ace_amount - d.revise_budget_amount;
        console.log(revised)
        frappe.model.set_value(cdt, cdn, 'variance', revised);
    },
 
});
frappe.ui.form.on("Indirect Cost Detail Revise", {
  job_status_amount: function (frm, cdt, cdn) {
        console.log("hlooo")
        var Amount = frm.doc.total_amount;
        var d = locals[cdt][cdn];
        var qty = d.job_status_amount / Amount * 100;
       console.log(qty);
        frappe.model.set_value(cdt, cdn, 'job_status_weightage', qty);
       
        var amount = d.ace_amount - d.job_status_amount;
        var percent = amount / Amount * 100;
        console.log(amount);
        console.log(percent);
        if (amount < 0 || percent < 0) {
            frappe.show_alert({
                message: __('The calculated amount is negative. Setting it to zero.'),
                indicator: 'red'
            }, 7);

            frappe.model.set_value(cdt, cdn, 'estimate_amount', Math.max(amount, 0));
            frappe.model.set_value(cdt, cdn, 'estimate_weightage', Math.max(percent, 0));
        }  
    },
   
    estimate_amount:function(frm, cdt, cdn) {
        var d = locals[cdt][cdn];  
        var revised = d.job_status_amount + d.estimate_amount;
        console.log(revised)
        frappe.model.set_value(cdt, cdn, 'revise_amount', revised);
        
    },
    revise_amount: function (frm, cdt, cdn) {
          var d = locals[cdt][cdn]; 
        var variance = d.ace_amount - d.revise_amount; 
        console.log(variance)
        frappe.model.set_value(cdt, cdn, 'variance_amount', variance);
    }
});

































	





















































// original_estimate_for_revised_quantity(frm, cdt, cdn) {
	// 	  var d = locals[cdt][cdn];
    //     var amount = d.revise_budget_quantity-d.ace_quantity;
    //     frappe.model.set_value(cdt, cdn, 'original_estimate_for_revised_quantity', amount);
	// },
	// original_estimate_for_revised_rate(frm, cdt, cdn) {
	// 	  var d = locals[cdt][cdn];
    //     var amount = d.revise_budget__rate-d.ace_rate;
    //     frappe.model.set_value(cdt, cdn, 'original_estimate_for_revised_rate', amount);
	// },
	// original_estimate_for_revised_amount(frm, cdt, cdn){
	// 	var d = locals[cdt][cdn];
	// 	 var amount = d.revise_budget_amount-d.ace_amount;
    //     frappe.model.set_value(cdt, cdn, 'original_estimate_for_revised_amount', amount);
// }
    








   // job_status_rate: function(frm, cdt, cdn) {
    //     var d = locals[cdt][cdn];
    //     var rate = d.ace_rate - d.job_status_rate;
    //     frappe.model.set_value(cdt, cdn, 'estimate_rate', rate);
    //     var rate = d.job_status_rate + d.estimate_rate;
    //     frappe.model.set_value(cdt, cdn, 'revise_budget__rate', rate);
    //     var amount = d.revise_budget__rate-d.ace_rate;
    //     frappe.model.set_value(cdt, cdn, 'original_estimate_for_revised_rate', amount);
    // },
















   // revise_budget_quantity(frm, cdt, cdn) {
    //      console.log("budget_quantity")
    //     var d = locals[cdt][cdn];
        // var qty = d.job_status_quantity+ d.estimate_quantity;
        // frappe.model.set_value(cdt, cdn, 'revise_budget_quantity', qty);
        //   var amount = d.revise_budget_quantity-d.ace_quantity;
        // frappe.model.set_value(cdt, cdn, 'original_estimate_for_revised_quantity', amount);
	// },
	// revise_budget__rate(frm, cdt, cdn) {
    //     var d = locals[cdt][cdn];
    //     var rate = d.job_status_rate + d.estimate_rate;
    //     frappe.model.set_value(cdt, cdn, 'revise_budget__rate', rate);
    //     var amount = d.revise_budget__rate-d.ace_rate;
    //     frappe.model.set_value(cdt, cdn, 'original_estimate_for_revised_rate', amount);
	// },
	//   revise_budget_amount(frm, cdt, cdn) {
    //     var d = locals[cdt][cdn];
    //     var amount = d.job_status_amount+d.estimate_amount;
    //     frappe.model.set_value(cdt, cdn, 'revise_budget_amount', amount);
    //     var amount = d.revise_budget_amount-d.ace_amount;
    //     frappe.model.set_value(cdt, cdn, 'original_estimate_for_revised_amount', amount);
	// },