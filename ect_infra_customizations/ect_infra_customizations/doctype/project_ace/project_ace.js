
frappe.ui.form.on('Project ACE', {
    project_code: function (frm) {
        frm.clear_table('project_setup_directcost_detail');
        frm.clear_table('working_type_supply');
        frm.clear_table('working_type_service');
        frm.clear_table('working_type_execution');
        frm.clear_table('working_type_sitc');
        frm.clear_table('direct_cost_total');
        frm.clear_table('direct_cost_abstract_detail');
        frm.clear_table('indirect_cost_detail');
        frm.clear_table('payment_detail');
        frm.clear_table('staffing_detail');
        frm.clear_table('labour_detail')
            frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.direct_cost_abstract_detail',
            args: {
                "project_setup": frm.doc.project_code
            },
          callback: function (res) {
          if (res.message) {
            console.log(res.message);
            for (var i = 0; i < res.message.length; i++) {
                var row = frm.add_child('direct_cost_abstract_detail', {
                    boq_type: res.message[i].boq_type,
                    boq_name: res.message[i].boq_name,
                    // cost_family_codename: res.message[i].cost_family_codename,
                    boq_no: res.message[i].boq_no,
                    // items: res.message[i].items,
                    boq_short_item: res.message[i].boq_short_item,
                    unit: res.message[i].unit,
                    rate: res.message[i].rate,
                    qty: res.message[i].qty,
                    sales_amount: res.message[i].sales_amount,
                    budget_amount: res.message[i].budget_amount,
                    margin: res.message[i].margin,
                    margin_: res.message[i].margin_,
                    remarks: res.message[i].remarks,
                    command: res.message[i].command,
                    attach_file1: res.message[i].attach_file1,
                    attach_file2: res.message[i].attach_file2,
                    attach_file3: res.message[i].attach_file3,
                    description: res.message[i].description,
                    
                 
                });
            }

            frm.refresh_field('direct_cost_abstract_detail');
        }
         }
        });
        
                frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.working_type_supply',
                args: {
                    "project_setup": frm.doc.project_code
                },
                callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    for (var i = 0; i < res.message.length; i++) {
                        var row = frm.add_child('working_type_supply', {
                            working_type: res.message[i].working_type,
                            value: res.message[i].value,
                            weightage: res.message[i].weightage,
                        });
                    }

                    frm.refresh_field('working_type_supply');
                  }
                }
            });
        
                frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.working_type_service',
                args: {
                    "project_setup": frm.doc.project_code
                },
                callback: function (res) {
                    if (res.message) {
                        console.log(res.message);
                        for (var i = 0; i < res.message.length; i++) {
                            var row = frm.add_child('working_type_service', {
                                working_type_ser: res.message[i].working_type_ser,
                                value_ser: res.message[i].value_ser,
                                weightage_ser: res.message[i].weightage_ser,
                            });
                        }
                        frm.refresh_field('working_type_service');
                    }
                }
            });
              frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.working_type_execution',
                args: {
                    "project_setup": frm.doc.project_code
                },
                callback: function (res) {
                    if (res.message) {
                        console.log(res.message);
                        for (var i = 0; i < res.message.length; i++) {
                            var row = frm.add_child('working_type_execution', {
                                working_type_exe: res.message[i].working_type_exe,
                                value_exe: res.message[i].value_exe,
                                weightage_exe: res.message[i].weightage_exe,
                            });
                        }
                        frm.refresh_field('working_type_execution');
                    }
                }
              });
               frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.working_type_sitc',
                args: {
                    "project_setup": frm.doc.project_code
                },
                callback: function (res) {
                    if (res.message) {
                        console.log(res.message);
                        for (var i = 0; i < res.message.length; i++) {
                            var row = frm.add_child('working_type_sitc', {
                                working_type_sitc: res.message[i].working_type_sitc,
                                value_sitc: res.message[i].value_sitc,
                                weightage_sitc: res.message[i].weightage_sitc,
                            });
                        }
                        frm.refresh_field('working_type_sitc');
                    }
                }
               });
               frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.direct_cost_total',
                args: {
                    "project_setup": frm.doc.project_code
                },
                callback: function (res) {
                    if (res.message) {
                        console.log(res.message);
                        for (var i = 0; i < res.message.length; i++) {
                            var row = frm.add_child('direct_cost_total', {
                                boq_no: res.message[i].boq_no,
                                sales_amount: res.message[i].sales_amount,
                                cost_amount: res.message[i].cost_amount,
                                margin_amount: res.message[i].margin_amount,
                                margin: res.message[i].margin,

                            });
                        }
                        frm.refresh_field('direct_cost_total');
                    }
                }
            });
             frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.project_setup_directcost_detail',
            args: {
                "project_setup": frm.doc.project_code
            },
          callback: function (res) {
          if (res.message) {
            console.log(res.message);
            for (var i = 0; i < res.message.length; i++) {
                var row = frm.add_child('project_setup_directcost_detail', {
                    item: res.message[i].item,
                    boq_type: res.message[i].boq_type,
                    boq_name: res.message[i].boq_name,
                    cost_family_codename: res.message[i].cost_family_codename,
                    boq_no: res.message[i].boq_no,
                    items: res.message[i].items,
                    short_specification: res.message[i].short_specification,
                    unit: res.message[i].unit,
                    quantity: res.message[i].quantity,
                    sales_rate: res.message[i].sales_rate,
                    amount: res.message[i].amount,
                    gst: res.message[i].gst,
                    gst_rate: res.message[i].gst_rate,
                    gst_rate: res.message[i].gst_rate,
                    net_amount: res.message[i].net_amount,
                    cost_package_type: res.message[i].cost_package_type,
                    cost_package_codes: res.message[i].cost_package_codes,
                    quantitys: res.message[i].quantitys,
                    sales_rate_basic: res.message[i].sales_rate_basic,
                    comment: res.message[i].comment,
                    cost_group_codes: res.message[i].cost_group_codes,
                    budget_units: res.message[i].budget_units,
                    budgeting_to: res.message[i].budgeting_to,
                    budget_amount: res.message[i].budget_amount,
                });
            }

            frm.refresh_field('project_setup_directcost_detail');
        }
         }
        });
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.indirect_cost_detail',
            args: {
                "project_setup": frm.doc.project_code
            },
          callback: function (res) {
          if (res.message) {
            console.log(res.message);
            for (var i = 0; i < res.message.length; i++) {
                var row = frm.add_child('indirect_cost_detail', {
                    
                    cost_family_code: res.message[i].cost_family_code,
                    cost_package: res.message[i].cost_package,
                    cost_group: res.message[i].cost_group,
                    unit: res.message[i].unit,
                    budget: res.message[i].budget,
                    revise_amount: res.message[i].revise_amount,
                    utilized_amount: res.message[i].utilized_amount,
                    balance_amount: res.message[i].balance_amount,
                    utilized_quantity: res.message[i].utilized_quantity,
                    cost: res.message[i].cost,
                    approved_amount: res.message[i].approved_amount,
                    remarks: res.message[i].remarks,
                    comment: res.message[i].comment,
                });
            }

            frm.refresh_field('indirect_cost_detail');
        }
         }
        });
         frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.payment_detail',
            args: {
                "project_setup": frm.doc.project_code
            },
          callback: function (res) {
          if (res.message) {
            console.log(res.message);
            for (var i = 0; i < res.message.length; i++) {
                var row = frm.add_child('payment_detail', {
                    asset_name: res.message[i].asset_name,
                    asset_type: res.message[i].asset_type,
                    asset_plan: res.message[i].asset_plan,
                    durations: res.message[i].durations,
                    charges: res.message[i].charges,
                    budget_form: res.message[i].budget_form,
                    no_of_asset: res.message[i].no_of_asset,
                    unit_of_asset: res.message[i].unit_of_asset,
                    cost_of_asset: res.message[i].cost_of_asset,
                    remarks: res.message[i].remarks,
                    attach_file1: res.message[i].attach_file1,
                    attach_file2: res.message[i].attach_file2,
                    attach_file3: res.message[i].attach_file3,
                    description: res.message[i].description,
                    
                });
            }

            frm.refresh_field('payment_detail');
        }
         }
        });
         frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.staffing_detail',
            args: {
                "project_setup": frm.doc.project_code
            },
          callback: function (res) {
          if (res.message) {
            console.log(res.message);
            for (var i = 0; i < res.message.length; i++) {
                var row = frm.add_child('staffing_detail', {
                    cadre: res.message[i].cadre,
                    ps_no: res.message[i].ps_no,
                    staff_name: res.message[i].staff_name,
                    department: res.message[i].department,
                    function: res.message[i].function,
                    role: res.message[i].role,
                    sub_role: res.message[i].sub_role,
                    to_be_assigned: res.message[i].to_be_assigned,
                    date_of_birth: res.message[i].date_of_birth,
                    experience: res.message[i].experience,
                    strength: res.message[i].strength,
                    from_date: res.message[i].from_date,
                    to_date: res.message[i].to_date,
                    duration: res.message[i].duration,
                    comment: res.message[i].comment,
                    attach_file1: res.message[i].attach_file1,
                    attach_file2: res.message[i].attach_file2,
                    attach_file3: res.message[i].attach_file3,
                    description: res.message[i].description,
                    
                });
            }

            frm.refresh_field('staffing_detail');
        }
         }
        });
       
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.labour_detail',
            args: {
                "project_setup": frm.doc.project_code
            },
          callback: function (res) {
          if (res.message) {
            console.log(res.message);
            for (var i = 0; i < res.message.length; i++) {
                var row = frm.add_child('labour_detail', {
                    projects_type: res.message[i].projects_type,
                    projects_name: res.message[i].projects_name,
                    category_i: res.message[i].category_i,
                    category_ii: res.message[i].category_ii,
                    holiday_list: res.message[i].holiday_list,
                    month: res.message[i].month,
                    no_of_labours_per_day: res.message[i].no_of_labours_per_day,
                    total_working_days_per_month: res.message[i].total_working_days_per_month,
                    
                });
            }

            frm.refresh_field('labour_detail');
        }
         }
        });
        
         frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.semiskilled_detail',
            args: {
                "project_setup": frm.doc.project_code
            },
          callback: function (res) {
          if (res.message) {
            console.log(res.message);
            for (var i = 0; i < res.message.length; i++) {
                var row = frm.add_child('semiskilled_detail', {
                    project_type: res.message[i].project_type,
                    project_name: res.message[i].project_name,
                    category: res.message[i].category,
                    category_ii: res.message[i].category_ii,
                    holiday_list: res.message[i].holiday_list,
                    month: res.message[i].month,
                    no_of_labours_per_day_01: res.message[i].no_of_labours_per_day_01,
                    total_working_days_per_month: res.message[i].total_working_days_per_month,
                    
                });
            }

            frm.refresh_field('semiskilled_detail');
        }
         }
        });

       frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.unskilled_datails',
            args: {
                "project_setup": frm.doc.project_code
            },
          callback: function (res) {
          if (res.message) {
            console.log(res.message);
            for (var i = 0; i < res.message.length; i++) {
                var row = frm.add_child('unskilled_datails', {
                    project_type: res.message[i].project_type,
                    project_name: res.message[i].project_name,
                    category: res.message[i].category,
                    category_ii: res.message[i].category_ii,
                    holiday_list: res.message[i].holiday_list,
                    month: res.message[i].month,
                    no_of_labours_per_day_01: res.message[i].no_of_labours_per_day_01,
                    total_working_days_per_month: res.message[i].total_working_days_per_month,
                    
                });
            }

            frm.refresh_field('unskilled_datails');
        }
         }
        });
     
     },
    cost_family_code: function (frm) {
        frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.cost_family',
                args: {
                    "project": frm.doc.name,
                    "costfamily":frm.doc.cost_family_code
                },
                callback: function (res) {
                    if (res.message) {
                        console.log(res.message);
                        var amount = res.message[0].budget
                        console.log(amount)
                        frm.set_value("cost_family_amount",amount)
                    }
                }
            });


        
            
        },
         
        cost_package_code: function (frm) {
            var costpackage = frm.doc.cost_package_code
            console.log(costpackage)
         frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.cost_package',
                args: {
                    "project": frm.doc.name,
                    "costpackage":costpackage
                },
                callback: function (res) {
                    if (res.message) {
                        console.log(res.message);
                        var amount = res.message[0].budget
                        console.log(amount)
                        frm.set_value("cost_package_amount",amount)
                    }
                }
            });
        },
         
        cost_group_code: function (frm) {
            var costpackage = frm.doc.cost_package_code
            console.log(costpackage)
         frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.cost_group',
                args: {
                    "project": frm.doc.name,
                    "costgroup":frm.doc.cost_group_code
                },
                callback: function (res) {
                    if (res.message) {
                        console.log(res.message);
                        var amount = res.message[0].budget
                        console.log(amount)
                        frm.set_value("cost_group_amount",amount)
                    }
                }
            });
        },
        
        cost_family_code_indirect: function (frm) {
            var costpackage = frm.doc.cost_package_code
            console.log(costpackage)
         frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.cost_familyindirect',
                args: {
                    "project": frm.doc.name,
                    "costfamily":frm.doc.cost_family_code_indirect
                },
                callback: function (res) {
                    if (res.message) {
                        console.log(res.message);
                        var amount = res.message[0].budget
                        console.log(amount)
                        frm.set_value("cost_family_code_amount_indirect",amount)
                    }
                }
            });
    },
        
        cost_package_code_indirect: function (frm) {
           
         frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.cost_packageindirect',
                args: {
                    "project": frm.doc.name,
                    "costpackage":frm.doc.cost_package_code_indirect
                },
                callback: function (res) {
                    if (res.message) {
                        console.log(res.message);
                        var amount = res.message[0].budget
                        console.log(amount)
                        frm.set_value("cost_package_amount_indirect",amount)
                    }
                }
            });
    },
          
        cost_group_code_indirect: function (frm) {
           
         frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.cost_groupindirect',
                args: {
                    "project": frm.doc.name,
                    "costgroup":frm.doc.cost_group_code_indirect
                },
                callback: function (res) {
                    if (res.message) {
                        console.log(res.message);
                        var amount = res.message[0].budget
                        console.log(amount)
                        frm.set_value("cost_group_amount_indirect",amount)
                    }
                }
            });
        },



        before_save: function(frm) {
          var ContractBasic = frm.doc.contract_value_basici;
          console.log(ContractBasic)
          var Contract = frm.doc.contract_valuei;
          console.log(Contract)
          var AcceptedCost = frm.doc.total;
          console.log(AcceptedCost)
            var Acceptedcostbasic = AcceptedCost * 1.18;
            console.log(Acceptedcostbasic);
            frm.set_value('accepted_cost_basic_tax', Acceptedcostbasic);
            var Margin =  ContractBasic - AcceptedCost  ;
            console.log(Margin);
            frm.set_value('net_margin', Margin);
            var NetMarginPer = ((Margin / ContractBasic) * 100);
            console.log(NetMarginPer);
            frm.set_value('net_magin_', NetMarginPer);
            var Gross = Contract - Acceptedcostbasic;
            console.log(Gross);
            frm.set_value('gross_margin', Gross);
            var GrossMargin = ((Gross / Contract) * 100);
            console.log(GrossMargin);
            frm.set_value('gross_margin_', GrossMargin);
            frm.set_value("budget_amounti", AcceptedCost)
            frm.set_value("budget_amount_indirect", AcceptedCost)
            
  },
      refresh: function(frm){
          frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.value_filter',
            async: false,
            callback: function(res) {
                if (res.message) {
                    console.log(res.message);
                    var filter_value = res.message;
                    
                    frm.set_query('project_code',  function() {
                        return {
                            filters: {
                             
                                name: ['not in', filter_value]
                            }
                        };
                    });

                     frm.set_query('cost_family_code',  function() {
                        return {
                            filters: {
                                cost_family_types: 'Direct',
                                
                            }
                        };
                     });
                     frm.set_query('cost_family_code_indirect',  function() {
                        return {
                            filters: {
                                cost_family_types: 'Indirect',
                                
                            }
                        };
                     });
                     frm.set_query('cost_package_code',  function() {
                        return {
                            filters: {
                                cost_types: 'Direct',
                                
                            }
                        };
                     });
                     frm.set_query('cost_package_code_indirect',  function() {
                        return {
                            filters: {
                                cost_types: 'Indirect',
                                
                            }
                        };
                     });
                     frm.set_query('cost_group_code',  function() {
                        return {
                            filters: {
                               cost_type: 'Direct',
                                
                            }
                        };
                     });
                      frm.set_query('cost_group_code_indirect',  function() {
                        return {
                            filters: {
                                cost_type: 'Indirect',
                                
                            }
                        };
                     });
                    
                    
                }
            }
          });
    



      }
     
	
});
   








































































































// var Contract = frm.doc.contract_value_basic;
        // var ContractBasic = Contract / 1.18
        // console.log(ContractBasic)
    // frm.set_value('contract_value', ContractBasic)

    //        var amount = 0; 
    //     for (var i = 0; i < frm.doc.project_setup_directcost_detail.length; i++){
    //         var row = frm.doc.project_setup_directcost_detail[i];
    //         amount += row.budget_amount;
    //         console.log(amount);
    //     }
      //  frm.set_value("cost_amount", amount);






  // refresh: function (frm) {
  //   if (frm.doc.docstatus == "0") {
  //   //   frm.add_custom_button('JCR', () => {
  //   //     frappe.model.open_mapped_doc({
  //   //       method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.create_revisedBudget',
  //   //       frm: frm
  //   //     })
  //   //   })
  //     frm.add_custom_button('JCR', () => {
  //       frappe.model.open_mapped_doc({
  //         method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.create_revisedBudgetsales',
  //         frm: frm
  //       })
  //     })
  //   }
  //   },



















  




































































// project_code: function (frm) {
    //      frappe.call({
    //         method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_ace.project_ace.getcompanyname',
    //         args: {
    //             "project": frm.doc.project_code,
               
    //         },
    //         callback: function (res) {
    //             if (res.message) {
    //                 console.log("boq", res.message)
    //                 var value = res.message
    //                 var val = value.job_code
    //                 console.log(val)
    //                 console.log(value)
    //                 frm.set_value('codes',val)
    //                 frm.set_value('business_unit', value.business_unit)
    //                 frm.set_value('company_letter',value.company_letter)
                  
    //             }
    //         }
    //     });
    // },





// var list = ["Supply", "Transport", "Material Loading /Unloading"];
// 		for (var i = 0; i < list.length; i++) {
// 			frm.add_child('working_type_supply', {
// 				working_type: list[i]
// 			});
// 		}
// 		frm.refresh_field('working_type_supply');
// var lists = ["Supply", "Transport", "Material Loading /Unloading","Fixing  /Laying","Commisioning  /Testing"];
// 		for (var i = 0; i < lists.length; i++) {
// 			frm.add_child('working_type_sitc', {
// 				working_type: lists[i]
// 			});
// 		}
// 		frm.refresh_field('working_type_sitc');

// var Execution = ["Execution -Material", "Execution -Workmen", "Execution -P&M"]
// 		for (var i = 0; i < Execution.length; i++) {
// 			frm.add_child('working_type_execution', {
// 				working_type: Execution[i]
// 			});
// 		}
// 		frm.refresh_field('working_type_execution');

// frm.add_child('working_type_service', {
// 			working_type: "Execution -Service"
// 		});
// 		frm.refresh_field('working_type_service');