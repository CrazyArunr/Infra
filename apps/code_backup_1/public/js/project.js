frappe.ui.form.on('Project', {
    // before_save: function (frm) {
    //     if (frm.doc.custom_plan_startup_detail) {
    //         frm.do
    //     }
    // },







  custom_project_startup_start_date: function(frm) {
    if (frm.doc.custom_project_startup_start_date) {
        if (frm.doc.custom_project_code) {
            frappe.call({
                method: "ect_infra_customizations.ect_infra_customizations.api.getcontract_date",
                args: {
                    jobprofile: frm.doc.custom_project_code
                },
                callback: function (res) {
                    if (res.message) {
                        console.log(res.message);
                        var contract_date = res.message;
                        console.log("contract", contract_date);
                        if (frm.doc.custom_project_startup_start_date < contract_date) {
                            frm.set_value("custom_project_startup_start_date", null);
                            frappe.show_alert({
                                message: __('Project Start Date Cannot be before Contract Date {0}', [contract_date]),
                                indicator: 'Green'
                            }, 9);
                        }
                    }
                }
            });
        }
    }
},


    refresh: function (frm) {
        if (!frm.doc.__islocal) {
            
            updateDates(frm);
            frm.save()
        }
         if (frm.doc.__islocal) {
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.api.value_filter_project',
                callback: function (res) {
                    console.log("Callback executed");
                    if (res.message) {
                        console.log("Response message:", res.message);
                        frm.set_query('custom_project_code', () => {
                            return {
                                filters: {
                                    status_warehouse: 'Authorized',
                                    name: ['not in', res.message]
                                }
                            };
                        });
                    } else {
                        console.warn("No data returned from the server.");
                    }
                },
                error: function (err) {
                    console.error("Error during frappe.call:", err);
                }
            });
        }

        if (frm.doc.custom_plan_startup_detail.length === 0 || frm.doc.custom_project_amendment_reason) {
            var item_table = frm.doc.custom_plan_startup_detail;
            console.log("child_value", item_table);
            var dict_b = {};
            dict_b["request_amount"] = frm.doc.custom_project_startup_value;
            console.log("dict_b",dict_b["request_amount"])
            if (!item_table) {
                console.log("firstcase")
                var newRow = {
                    contract_value: frm.doc.custom_contract_value,
                    request_amount: dict_b["request_amount"],
                    project_startup_request_no: frm.doc.name,
                    edition_date: frm.doc.creation,
                    sanctioned_amount: frm.doc.custom_sanction_amounts
                };
                var row = frm.add_child('custom_plan_startup_detail', newRow);
                frm.refresh_field('custom_plan_startup_detail');
            } else {
                console.log("second case")
                var addNewRow = true;
                for (var i in item_table) {
                    console.log("inside",dict_b["request_amount"])
                    console.log("request",item_table[i]["request_amount"])
                    if (dict_b["request_amount"] == item_table[i]["request_amount"]) {
                        console.log("test",addNewRow)
                        addNewRow = false;
                        break;
                    }
                }
                console.log("Flag",addNewRow)
                if (addNewRow) {
                    var newRow = {
                        contract_value: frm.doc.custom_contract_value,
                        request_amount: frm.doc.custom_project_startup_value,
                        project_startup_request_no: frm.doc.name,
                        edition_date: frm.doc.creation,
                        sanctioned_amount: frm.doc.custom_sanction_amounts
                    };
                    var row = frm.add_child('custom_plan_startup_detail', newRow);
                    frm.refresh_field('custom_plan_startup_detail');
                }
            }
            console.log("New row added:", newRow);
        }



        var currentDate = new Date();
        var day = currentDate.getDate().toString().padStart(2, '0');
        var month = (currentDate.getMonth() + 1).toString().padStart(2, '0');
        var year = currentDate.getFullYear();
        var formattedDate = `${year}-${month}-${day}`;
        console.log(formattedDate);
        frm.set_value('custom_current_date', formattedDate);




    if (frm.doc.workflow_state == "Waiting For Approval") {
        console.log("workflow_state");
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.set_State',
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
            method: 'ect_infra_customizations.ect_infra_customizations.api.set_Approved',
            args: {
                "docname": frm.doc.name,
            },
            callback: function (res) {
                if (res.message) {
                }
            }
        });
        

        frm.add_custom_button('Create Budget Allocation', () => {
            frappe.model.open_mapped_doc({
                method: 'ect_infra_customizations.ect_infra_customizations.api.create_budgetAllocation',
                frm: frm
            });
        });
    }

    if (frm.doc.workflow_state == "Rejected") {
        console.log("custom_workflow_state");
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.set_Resent',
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
            method: 'ect_infra_customizations.ect_infra_customizations.api.set_State',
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
    custom_project_code: function (frm) {
    console.log("pavi")
    
},

custom_project_allocation: function (frm) {
        var value = parseFloat(frm.doc.custom_contract_value);
        var percentage = parseFloat(frm.doc.custom_project_allocation);
        if (percentage) {
            // var result = (percentage / 100) * value;
            let result = Math.floor((percentage / 100) * value * 100) / 100;
            console.log(result);
            frm.set_value('custom_project_startup_value', result);
        } else {
            frm.set_value('custom_project_startup_value', 0);
        }
    },





    custom_project_startup_allocations: function (frm) {
        var val = parseFloat(frm.doc.custom_contract_value);
        var per = parseFloat(frm.doc.custom_project_startup_allocations);
        if (per && frm.doc.workflow_state=="Waiting For Approval") {
            var result = (per / 100) * val;
            console.log(result);
            var name = frm.doc.name;
            if (frm.doc.workflow_state=="Waiting For Approval" && !frm.doc.custom_project_amendment_reason) {
                var detailArray = frm.doc.custom_plan_startup_detail;
                 detailArray[0].project_startup_request_no == name
                 detailArray[0].sanctioned_amount = result;  
                 detailArray[0].amendment__no=0;
                 frm.refresh_field('custom_plan_startup_detail');
            }
            else{
                if (frm.doc.workflow_state=="Waiting For Approval" && frm.doc.custom_project_amendment_reason) {
                    var detailArray = frm.doc.custom_plan_startup_detail;
                    for (var i = 1; i < detailArray.length; i++) {
                        if (detailArray[i].project_startup_request_no == name && detailArray[i].sanctioned_amount == 0.00 ) {
                            detailArray[i].sanctioned_amount = result;
                            detailArray[i].amendment__no=i;
                            }
                        }
                    frm.refresh_field('custom_plan_startup_detail');
                } 
            }
           
    }
},
    after_save: function (frm) {
         
        frm.call({
            method: 'ect_infra_customizations.ect_infra_customizations.api.Create_ProjectRegister',
            args: {
                "docname": frm.doc.name,
                "creator": frm.doc.owner,
                "jobcode": frm.doc.custom_code,
                "date": frm.doc.custom_project_startup_start_date,
            },
            callback: function (response) {
                if (response.message) {
                    console.log("success");
                }
            }
        });
    },
     after_workflow_action: (frm) => {
            if (frm.doc.workflow_state === 'Draft') {
          
                frm.toggle_display('custom_project_amendment_reason', true);
                frm.toggle_reqd('custom_project_amendment_reason', true);
                
            }
        }
});
    function updateDates(frm) {
   
    var startDate = frm.doc.custom_project_startup_start_date;
    // console.log("Start Date:", startDate);
    var current = frm.doc.custom_current_date;
    // console.log("Current Date:", current);
    var elapsed = frappe.datetime.get_day_diff(current, startDate);
    // console.log("elapsed", elapsed);
    var endDate = frm.doc.custom_project_startup_end_date;
    // console.log("End Date:", endDate);
    var balance = Math.abs(frappe.datetime.get_day_diff(current, endDate));
    if (current > endDate) {
        balance = 0;
        }
    else {
         balance
        }
    // console.log("balance", balance);
    var overrun = frappe.datetime.get_day_diff(current, endDate);
    if (current > endDate) {
       overrun
    } else {
        overrun = 0;
    }
    // console.log("overrun", overrun);
    
    var Dayslist = [];
        var value = elapsed;
        var balances = balance;
        var overruns = overrun
        // if (frm.doc.custom_over_run !=overruns) {
        if (frm.doc.custom_over_run !=overruns) {
            frm.set_value('custom_over_run', overruns)
           
        }
       
        if (frm.doc.docstatus == "0") {
          
                if (Dayslist.length <= 5 || value === 0) {
                    console.log("123");
                   
                  
                    var name = frm.doc.name;
                    var detailArray = frm.doc.custom_plan_startup_detail;
                    for (var i = 0; i < detailArray.length; i++) {
                        if (detailArray[i].project_startup_request_no == name) {
                            detailArray[i].elapsed = value;
                            detailArray[i].balance = balances;
                            detailArray[i].over_run = overruns;
                           
                        }
                    }
                    frm.refresh_field('custom_plan_startup_detail');
                }
            

                return value;
                return balances;
            return overruns;
            
            }
      
}

frappe.ui.form.on("Plan Startup Detail", {
    committed_amount: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn];
        var qty = d.sanctioned_amount-d.committed_amount;
       console.log(qty);
        frappe.model.set_value(cdt, cdn, 'balance_amount', qty);
       
    },
   sanctioned_amount: function (frm, cdt, cdn) {
    var d = locals[cdt][cdn];
    var sanction_amount = d.sanctioned_amount;
    console.log(sanction_amount);

    var child_table = frm.doc.custom_plan_startup_detail; 
    var current_idx = d.idx;

    if (current_idx === 1) {
       
        d.cum_amount = sanction_amount;
        console.log("Cumulative amount for row 0:", d.cum_amount);
    } else {
        
        var cum_amount = 0;
        for (var i = 0; i < current_idx; i++) {
            cum_amount += child_table[i].sanctioned_amount;
        }
        d.cum_amount = cum_amount;
        console.log("Cumulative amount for row " + (current_idx - 1) + ":", d.cum_amount);
    }

    frm.refresh_field('custom_plan_startup_detail'); 
}

})



















    // custom_project_startup_allocations: function (frm) {
    //     var val = parseFloat(frm.doc.custom_contract_value);
    //     var per = parseFloat(frm.doc.custom_project_startup_allocations);
    //     if (per) {
    //         var result = (per / 100) * val;
    //         console.log(result);
    //         frm.set_value('custom_sanction_amounts', result);
    //     } else {
    //         frm.set_value('custom_sanction_amounts', 0);
    //     }

    //     var name = frm.doc.name;
    //     var detailArray = frm.doc.custom_plan_startup_detail;
    //     for (var i = 0; i < detailArray.length; i++) {
    //         if (detailArray[i].project_startup_request_no == name) {
    //             detailArray[i].sanctioned_amount = result;
    //             break;
    //         }
    //     }
    //     frm.refresh_field('custom_plan_startup_detail');
    
    
    
        
        
       
    // },


















































































































































































































































































































































