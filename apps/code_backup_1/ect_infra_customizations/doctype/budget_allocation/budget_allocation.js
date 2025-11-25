// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('Budget Allocation', {
       
    
    custom_project_code: function (frm) {
         frm.clear_table('plan_startup_detail_i');
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.budget_allocation.budget_allocation.getproject_data',
            args: {
                "project": frm.doc.custom_project_code,
            },
            callback: function (res) {
                
                    var value = res.message;
                    console.log(value)
                    for (var i = 0; i < value.length; i++) {
                        var row = frm.add_child('plan_startup_detail_i', {
                            contract_value: value[i].contract_value,
                            request_amount: value[i].request_amount,
                            sanctioned_amount: value[i].sanctioned_amount,
                            provisoned_amount: value[i].provisoned_amount,
                            committed_amount: value[i].committed_amount,
                            balance_amount: value[i].balance_amount,
                            elapsed: value[i].elapsed,
                            over_run: value[i].over_run,
                            edition: value[i].edition,
                            edition_date: value[i].edition_date,
                            project_startup_request_no: value[i].project_startup_request_no,
                            amendment__no: value[i].amendment__no,
                        });
                    }

             
                    frm.refresh_field('plan_startup_detail_i');
               
                
            }
        })
        },   
        
        
        
        
        
        refresh: function (frm) {
        //  set query for project code
        //     frappe.call({
        //     method: 'ect_infra_customizations.ect_infra_customizations.doctype.budget_allocation.budget_allocation.value_filter',
        //     callback: function (res) {
        //         if (res.message) {
        //             console.log(res.message);
        //             frm.set_query('custom_project_code', () => {
        //                 return {
        //                     filters: {
        //                         status_warehouse: 'Authorized',
        //                         name: ['not in', res.message]  
        //                     }
        //                 };
        //             });
        //         }
        //     }
        // });
           frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.budget_allocation.budget_allocation.value_filter',
                async: false,
                callback: function(res) {
                    if (res.message) {
                        console.log(res.message);
                        var filter_value = res.message;
                        console.log("filter_value",filter_value)
                        frm.set_query('custom_project_code',  function() {
                            return {
                                filters: {
                                    workflow_state: 'Authorized',
                                    name: ['in', filter_value]
                                }
                            };
                        });
                    }
                }
            });
        
        if (frm.doc.workflow_state == "Resent") {
            console.log("custom_workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.budget_allocation.budget_allocation.set_Resent',
                args: {
                    "project": frm.doc.project_name,
              
                },
                callback: function (res) {
                    if (res.message) {
                        console.log("succeed12345");
                    }
                }
            });

        }
        if (frm.doc.workflow_state == "Rejected") {
            console.log("custom_workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.budget_allocation.budget_allocation.set_Rejected',
                args: {
                    "project": frm.doc.project_name,
              
                },
                callback: function (res) {
                    if (res.message) {
                        console.log("succeed12345");
                    }
                }
            });
        }
      
        if (frm.doc.workflow_state == "Authorized") {

           
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.budget_allocation.budget_allocation.set_Approved',
                args: {
                    "project": frm.doc.project_name,
                },
                callback: function (res) {
                    if (res.message) {
                        console.log("succeed123");
                    }
                }
            });
    
        }

    
        if (frm.doc.workflow_state == "Waiting For Approval") {
            frm.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.budget_allocation.budget_allocation.Create_ProjectRegister',
                args: {
                    "project": frm.doc.project_name,
                    "docname": frm.doc.name,
                    "creator": frm.doc.owner,
                    "jobcode": frm.doc.code,
               
                },
                callback: function (response) {
                    if (response.message) {
                       
                        console.log("success");
                    }
                }
         
            });
        }
    },
    // before_save: function (frm) {
    //     var child = frm.doc.labour_detail;
    //     var dictList = [];
    //     for (var i = 0; i < child.length; i++) {
    //         var dict = {};
    //         dict["holiday"] = child[i].holiday_list;
    //         dict["month"] = child[i].month;
    //         dict["month2"] = child[i].month_02;
    //         dict["month3"] = child[i].month_03;
        
    //         dictList.push(dict);
    //     }
    //     console.log(dictList);

    //     holiday_list(dictList);
    // }
});
function holiday_list(dictList) {
    for (var i=0; i<dictList.length; i++) {
        var dict = dictList[i];
        console.log(dict["holiday"]);
        console.log(dict["month"]);
        console.log(dict["month2"]);
        console.log(dict["month3"]);
    }
    frappe.call({
        method: 'ect_infra_customizations.ect_infra_customizations.doctype.budget_allocation.budget_allocation.holiday_calculation',
        args: {
            'dictList': dictList
        },
        callback: function(response) {
            if (response.message) {
                console.log("result", response.message);
                var value = response.message;
                console.log("success");
                
                frm.refresh_field('labour_detail');
            }
        }
    });
}

frappe.ui.form.on('Direct Cost Detail', {
   direct_cost_detail_add: function(frm, cdt, cdn) {
            var child = locals[cdt][cdn];
            frm.set_query('cost_family_name', 'direct_cost_detail', () => {
                return {
                    filters: {
                        cost_family_types: "Direct",
                        workflow_state: 'Authorized',
                    }
                };
            });
    },
    
    indirect_cost_detail_add: function(frm, cdt, cdn) {
            var child = locals[cdt][cdn];
            frm.set_query('cost_family_name', 'indirect_cost_detail', () => {
                return {
                    filters: {
                        cost_family_types: "Indirect",
                         workflow_state: 'Authorized',
                    }
                };
            });
    },
    payment_cost_detail_add: function(frm, cdt, cdn) {
            var child = locals[cdt][cdn];
            frm.set_query('cost_family_name', 'payment_cost_detail', () => {
                return {
                    filters: {
                       workflow_state: 'Authorized',
                    }
                };
            });
    },
    sanctioned_amount:function(frm,cdt,cdn){
        var d=locals[cdt][cdn]
        if(d.sanctioned_amount){
            if(d.utilized_amount){
                var balance_amount=d.sanctioned_amount-d.utilized_amount
            }
            else{
                var balance_amount=d.sanctioned_amount-0
            }
            d.balance_amount=balance_amount
            frm.refresh_field("indirect_cost_detail")
            frm.refresh_field("direct_cost_detail")
        }
    },

});
var cadre=""
frappe.ui.form.on('Staffing Detail', {
    staffing_detail_add: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        frm.set_query('ps_no', 'staffing_detail', () => {
                return {
                    filters: {
                        grade: cadre
                    }
                };
            });
         
    },
    cadre: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn]
        if (child.cadre) {
            cadre=child.cadre
            console.log('cadre',child.cadre);
            frm.set_query('ps_no', 'staffing_detail', () => {
                return {
                    filters: {
                        grade: cadre
                    }
                };
            });
        }
    },
 



     to_date: function (frm, cdt, cdn) {
        console.log("hfg")
        var child = locals[cdt][cdn];
        var FromDate = child.from_date;
        console.log(FromDate)
        var ToDate = child.to_date;
        console.log(ToDate)

        if (ToDate) {
            var duration = frappe.datetime.get_day_diff(ToDate, FromDate) || 0;
            console.log(duration)
           frappe.model.set_value(cdt, cdn, 'duration_cal', duration);
        } else {
           frappe.model.set_value(cdt, cdn, 'duration_cal', 0);
        }
    },
});



frappe.ui.form.on('Labour Detail', {
   
    month: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var holiday = child.holiday_list;
        console.log(holiday);
        var month = child.month;
        console.log(month);
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.budget_allocation.budget_allocation.holiday_calculation',
            args: {
                "holiday": holiday,
                "month": month
            },
            callback: function (response) {
                if (response.message) {
                    console.log(response.message);
                    frappe.model.set_value(cdt, cdn, 'calculated', response.message);
                }
            }
        });
    },

    no_of_labours_per_day: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var cal = child.calculated;
        console.log(cal);
        var labours = child.no_of_labours_per_day;
        console.log(labours);
        var calculate = cal * labours;
        console.log(calculate)
        frappe.model.set_value(cdt, cdn, 'total_working_days_per_month', calculate);
    },



      month_02: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var holiday = child.holiday_list;
        console.log(holiday)
       var month = child.month_02;
        console.log(month)
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.budget_allocation.budget_allocation.holiday_calculation01',
            args: {
                "holiday": holiday,
                "month": month,
            },
            callback: function (response) {
                if (response.message) {
                    console.log(response.message);
                    var val = response.message
                    frappe.model.set_value(cdt, cdn, 'calculated_no_working_days01', val);
                }
            }
        });
    },
    
no_of_labours_per_day_ii  : function (frm, cdt, cdn) { 
        var child = locals[cdt][cdn];
        var cal = child.calculated_no_working_days01;
        var labours =child.no_of_labours_per_day_ii
        console.log(cal)
        var calculate = cal * labours
        frappe.model.set_value(cdt, cdn, 'total__working_days_per_month2', calculate);
    },
       month_03: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var holiday = child.holiday_list;
        console.log(holiday)
       var month = child.month_03;
        console.log(month)
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.budget_allocation.budget_allocation.holiday_calculation02',
            args: {
                "holiday": holiday,
                "month": month,
            },
            callback: function (response) {
                if (response.message) {
                    console.log(response.message);
                     var val = response.message
                    frappe.model.set_value(cdt, cdn, 'calculated_no_working_days02', val);
                }
            }
        });
    },
        
    no_of_labours_per_day_iii: function (frm, cdt, cdn) { 
        var child = locals[cdt][cdn];
        var cal = child.calculated_no_working_days02;
        var labours =child.no_of_labours_per_day_iii
        console.log(cal)
        var calculate = cal * labours
        frappe.model.set_value(cdt, cdn, 'total_working_days_per_month3', calculate);
    },
    monthi: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var holiday = child.holiday_list;
        console.log(holiday);
        var month = child.monthi;
        console.log(month);
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.budget_allocation.budget_allocation.holiday_calculationapprover',
            args: {
                "holiday": holiday,
                "month": month
            },
            callback: function (response) {
                if (response.message) {
                    console.log(response.message);
                    frappe.model.set_value(cdt, cdn, 'cal_i', response.message);
                }
            }
        });
    },
   no_of_labours_per_dayi: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var cal = child.cal_i;
        console.log(cal);
        var labours = child.no_of_labours_per_dayi;
        console.log(labours);
        var calculate = cal * labours;
        console.log(calculate)
        frappe.model.set_value(cdt, cdn, 'total_working_days_per_month_i', calculate);
    },
      monthii: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var holiday = child.holiday_list;
        console.log(holiday);
        var month = child.monthii;
        console.log(month);
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.budget_allocation.budget_allocation.holiday_calculationapprover02',
            args: {
                "holiday": holiday,
                "month": month
            },
            callback: function (response) {
                if (response.message) {
                    console.log(response.message);
                    frappe.model.set_value(cdt, cdn, 'cal_ii', response.message);
                }
            }
        });
    },
       
    no_of_labours_per_dayii: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var cal = child.cal_ii;
        console.log(cal);
        var labours = child.no_of_labours_per_dayii;
        console.log(labours);
        var calculate = cal * labours;
        console.log(calculate)
        frappe.model.set_value(cdt, cdn, 'total_working_days_per_month_ii', calculate);
    },
     monthiii: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var holiday = child.holiday_list;
        console.log(holiday);
        var month = child.monthii;
        console.log(month);
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.budget_allocation.budget_allocation.holiday_calculationapprover03',
            args: {
                "holiday": holiday,
                "month": month
            },
            callback: function (response) {
                if (response.message) {
                    console.log(response.message);
                    frappe.model.set_value(cdt, cdn, 'cal_iii', response.message);
                }
            }
        });
    },
     
    no_of_labours_per_dayiii: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var cal = child.cal_iii;
        console.log(cal);
        var labours = child.no_of_labours_per_dayiii;
        console.log(labours);
        var calculate = cal * labours;
        console.log(calculate)
        frappe.model.set_value(cdt, cdn, 'total_working_days_per_month_iii', calculate);
    },

});



  



























 


































































































































































































































// frm.add_custom_button(__('BOQ'), function () {
            //     frappe.new_doc("Task", {
            //         "custom_project_names": frm.doc.project_name,
            //         "custom_code": frm.doc.code,
            //         "custom_business_unit_short_form": frm.doc.business_unit_short_form,
            //         "custom_company_letter": frm.doc.company_letter

            //     });
            // }, __('BOQ'));



//  before_save: function (frm) {
//     var child = frm.doc.labour_detail;
//     for (var i=0; i<child.length; i++) {
//         var dict = {};
//         dict["holiday"] = child[i].holiday_list;
//         console.log(dict["holiday"]);
//         dict["month"] = child[i].month;
//         dict["month2"] = child[i].month_02;
//         dict["month3"] = child[i].month_03;
//         console.log(dict["month"]);
//         console.log(dict["month2"]);
//         console.log(dict["month3"]);

//         frappe.call({
//             method: 'ect_infra_customizations.ect_infra_customizations.doctype.budget_allocation.budget_allocation.holiday_calculation',
//             args: {
//                 "holiday": dict["holiday"],
//                 "month": dict["month"]
//             },
//             callback: function(response) {
//                 if (response.message) {
//                     console.log("result",response.message);
//                     var value = response.message;
//                     console.log("success");
                   
//                     frm.refresh_field('labour_detail');
//                 }
//             }
//         });
//     }
// }




   // if (frm.doc.workflow_state == "Waiting For Approval") {
        //     console.log("workflow_state");
        //     frappe.call({
        //         method: 'ect_infra_customizations.ect_infra_customizations.doctype.budget_allocation.budget_allocation.set_State',
        //         args: {
        //             "project": frm.doc.project_name,
        //         },
        //         callback: function (res) {
        //             if (res.message) {
        //                 console.log("succeed");
        //             }
        //         }
        //     });
        // }







































































































