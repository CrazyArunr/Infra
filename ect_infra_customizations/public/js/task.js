frappe.ui.form.on('Task', {
    refresh: function (frm) {
         document.querySelector('.row.form-dashboard-section.form-links').style.display = 'none';
         document.getElementById('task-__details-tab').style.display = 'none';
            setTimeout(() => {
                frappe.call({
                    method: 'ect_infra_customizations.ect_infra_customizations.api.task_valuefilter',
                    async: false,
                    callback: function(res) {
                        if (res.message) {
                            var filter_value = res.message;
                            frm.set_query('custom_project_code',  function() {
                                return {
                                    filters: {
                                        status_warehouse: 'Authorized',
                                        name: ['not in', filter_value]
                                    }
                                };
                            });
                        }
                    }
                });
            }, 10);
        
      
        //  frappe.call({
        //      method: 'ect_infra_customizations.ect_infra_customizations.api.update_child_table',
        //      args: {
        //          "docname": frm.doc.name,
        //            },
        //      callback: function (res) {
        //          if (res.message) {
        //              console.log("succeed");
        //          }
        //      }
        //  });

        //  set query for project code
    // frappe.call({
    // method: 'ect_infra_customizations.ect_infra_customizations.api.task_valuefilter',
    // callback: function (res) {
    //     if (res.message) {
    //         console.log(res.message);
    //         frm.set_query('project_code', () => {
    //             return {
    //                 filters: {
    //                     status_warehouse: 'Authorized',
    //                     name: ['not in', res.message]  
    //                 }
    //             };
    //         });
    //     }
    // }
    // });
    
         if (frm.doc.workflow_state == "Draft" || ["System Manager", "Managing Director", "Business Head", "Admin"].some(role => frappe.user.has_role(role))) {
                frm.add_custom_button('Calculate', function() {
                var total_sum = 0;
                var sales_amount = 0;
                frm.doc.custom_boq_details.forEach(function(row) {
                total_sum += row.net_amounti;
                sales_amount += row.sales_amount_basic_i;
                console.log(total_sum);
                console.log(sales_amount)
                });
                
                frm.set_value("custom_boq_value_with_gst", total_sum);
                frm.set_value("custom_boq_value_basic", sales_amount);
            })
                }
            
                
            if (frm.doc.workflow_state == "Waiting For Approval") {
                console.log("workflow_state");
                frappe.call({
                    method: 'ect_infra_customizations.ect_infra_customizations.api.set_StateBoq',
                    args: {
                        "project": frm.doc.name,
                        },
                    callback: function (res) {
                        if (res.message) {
                            
                        }
                    }
                });
            }
        
        if (frm.doc.docstatus == "1") {
            // frm.add_custom_button(__('Project Setup'), function () {
            //     frappe.new_doc("Project Setup", {
            //         "project_names": frm.doc.name,
            //        });
            // }, __('Project Setup'));
               frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.api.set_ApprovedBoq',
                args: {
                    "project": frm.doc.name,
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
                method: 'ect_infra_customizations.ect_infra_customizations.api.set_RejectedBoq',
                args: {
                    "project": frm.doc.name,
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
             method: 'ect_infra_customizations.ect_infra_customizations.api.set_ResentBoq',
             args: {
                 "project": frm.doc.name,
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
            method: 'ect_infra_customizations.ect_infra_customizations.api.Create_ProjectRegisterBoq',
            args: {
                "project": frm.doc.name,
                "creator": frm.doc.owner,
                "jobcode": frm.doc.custom_code,
               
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

frappe.ui.form.on("Project Setup Details", {
    sales_ratei: function(frm, cdt, cdn) {
        var d = locals[cdt][cdn];
        var qty = d.quantityi * d.sales_ratei;
        console.log(qty);
        frappe.model.set_value(cdt, cdn, 'sales_amount_basic_i', qty);
    },

 
    gsti(frm, cdt, cdn) {
        var d = locals[cdt][cdn];
        var qty = d.sales_amount_basic_i * d.gsti / 100;
        console.log(qty);
        frappe.model.set_value(cdt, cdn, 'gst_ratei', qty);
       
    },
       gst_ratei: function(frm, cdt, cdn) {
       var d = locals[cdt][cdn];
           var amount = d.sales_amount_basic_i + d.gst_ratei; 
           console.log(amount)
         frappe.model.set_value(cdt, cdn, 'net_amounti', amount);
    },
    
    custom_boq_details_add: function(frm, cdt, cdn) {
            var child = locals[cdt][cdn];
            frm.set_query('cost_family_codename', 'custom_boq_details', () => {
                return {
                    filters: {
                       workflow_state: 'Authorized',
                    }
                };
            });
    },   
});



















//  "custom_code": frm.doc.code,
//                     "custom_business_unit_short_form": frm.doc.business_unit_short_form,
//                     "custom_company_letter":frm.doc.company_letter



   // before_save: function (frm) {
    //       var total_sum = 0;
    //     var sales_amount = 0;
    //     frm.doc.custom_boq_details.forEach(function(row) {
    //         total_sum += row.net_amount;
    //         sales_amount = row.sales_amount_basic;
    //         console.log(total_sum);
    //         console.log(sales_amount)

    //     });
        
    //     frm.set_value("custom_boq_value_with_gst", total_sum);
    //     frm.set_value("custom_boq_value_basic", sales_amount);
    // },