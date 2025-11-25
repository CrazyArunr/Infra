// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt
var working_types = []
var category = []
var workname = []
var packagename =[]
var category1 = []
var category2 = []
var unit = []
var groupname = []
var cost_packagetype= []

frappe.ui.form.on('Project Setup', {
   
    total_amount_indirecti: function (frm) {
                        var Total = parseFloat(frm.doc.cost_amounti);
                        // console.log(Total);
                        var indirect = parseFloat(frm.doc.total_amount_indirecti);
                        console.log(indirect);
                        var combine = Total + indirect;
                        console.log(combine);
                        frm.set_value('total', combine);
                        frm.set_value('accepted_cost', combine);
                        var Contractbasic = frm.doc.contract_value_basici
                        var margin = Contractbasic - combine;
                        console.log(margin)
                        frm.set_value("margin", margin)
                        var marginper = (margin / Contractbasic) * 100
                        console.log(marginper)
                        frm.set_value("margini", marginper)
                        var indirectPer = indirect / Total * 100
                        console.log("indirectper:" , indirectPer)
                        frm.set_value("percentage" , indirectPer)
     },

    refresh: function (frm) {
            frappe.call({
                    method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.value_filter',
                    async: false,
                    callback: function(res) {
                        if (res.message) {
                            console.log(res.message);
                            var filter_value = res.message;
                            console.log("filter_value",filter_value)
                            frm.set_query('project_code',  function() {
                                return {
                                    filters: {
                                        //  status_warehouse: 'Authorized',
                                        name: ['in', filter_value]
                                    }
                                };
                            });
                        }
                    }
                });
      
       if (!frm.doc.__islocal) {
            frm.add_custom_button(__('Abstract'), function () {
                var bud_amount = 0;
                var sal_amount = 0;
                var mar_amount = 0;
                var child_table = frm.doc.direct_cost_abstract_detail;
                var any_selected = false;

                for (var i = 0; i < child_table.length; i++) {
                    var row = child_table[i];
                    
                    if (row.__checked == 1) {
                        bud_amount += row.budget_amount || 0;
                        sal_amount += row.sales_amount || 0;
                        mar_amount += row.margin || 0;
                        any_selected = true;
                    }
                }

                if (!any_selected) {
                    frappe.msgprint("You Are <b> Not Selecting </b> Any Line Item In Abstract Details");
                } else {
                    frm.set_value('budget_amount', bud_amount);
                    frm.set_value('sales_amount_abstract', sal_amount);
                    frm.set_value('margin_amount_abstract', mar_amount);
                    frm.refresh_field('budget_amount');
                    frm.refresh_field('sales_amount_abstract');
                    frm.refresh_field('margin_amount_abstract');
                }
            });
        }   
        // if (frappe.user.has_role("System Manager", "Managing Director","Business Head")) {
        //     console.log("User has the System Manager role.");
        // }

     if (frm.doc.workflow_state == "Draft" || 
    ["System Manager", "Managing Director", "Business Head", "Admin"].some(role => frappe.user.has_role(role))) {
        console.log("system")


                frm.add_custom_button(__('Direct'), function () {
                frm.clear_table('direct_cost_total');
                frm.clear_table('working_type_supply');
                frm.clear_table('working_type_service');
                frm.clear_table('working_type_execution');
                frm.clear_table('working_type_sitc');
                
                            frappe.call({
                                method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.total_direct',
                                args: {
                                    "name": frm.doc.name
                                },
                                callback: function(res) {
                                    if (res.message) {
                                        console.log(res.message);
                                        var values = res.message; 
                                        console.log("values", values);

                                        for (var i = 0; i < values.length; i++) {
                                            var value = values[i];
                                            var boqNo = value.boq_no;
                                            var amount = value.sales_amount;
                                            var cost_amount = value.cost_amount;
                                            var margin_amount = value.margin_amount;
                                            var per = value.percentage;

                                            var boqExists = false;

                                            for (var j = 0; j < frm.doc.direct_cost_total.length; j++) {
                                                var row = frm.doc.direct_cost_total[j];
                                                console.log("row",row)
                                                console.log(row.boq_no)

                                                if (row.boq_no == boqNo) {
                                                    boqExists = true;
                                                    frappe.model.set_value(row.doctype, row.name, "boq_no", boqNo);
                                                    frappe.model.set_value(row.doctype, row.name, "sales_amount", amount);
                                                    frappe.model.set_value(row.doctype, row.name, "cost_amount", cost_amount);
                                                    frappe.model.set_value(row.doctype, row.name, "margin_amount", margin_amount);
                                                    frappe.model.set_value(row.doctype, row.name, "margin", per);
                                                    break;
                                                }
                                            }
                                            if (!boqExists) {
                                                console.log(boqExists)
                                                console.log(boqNo);
                                                var row = frm.add_child('direct_cost_total', {
                                                    boq_no: value.boq_no,
                                                    sales_amount: value.sales_amount,
                                                    cost_amount: value.cost_amount,
                                                    margin_amount: value.margin_amount,
                                                    margin: value.percentage,
                                                });
                                            }
                                        }
                                        frm.refresh_field('direct_cost_total');
                                    }
                                }
                            });


                    var amount = 0;
                    for (var i = 0; i < frm.doc.project_details.length; i++) {
                        var row = frm.doc.project_details[i];
                        if (row.budgeting_to == "Execution -P&M") {
                            amount += row.budget_amount;
                        }
                    }
                    frm.set_value('amounts', amount);
                
                              
                    var amount = 0;
                    var sales_amount = 0;
                    var margin_amount = 0;
                    var margin = 0;

                    for (var i = 0; i < frm.doc.project_details.length; i++) {
                        var row = frm.doc.project_details[i];
                        amount += row.budget_amount;
                        sales_amount += row.amount;
                        margin_amount = sales_amount - amount;
                     
                    }
                
                    frm.set_value("cost_amounti", amount);
                    frm.set_value("sales_amounti", sales_amount);
                    frm.refresh_field("sales_amounti");
                    // frm.set_value("margin_amounti", margin_amount);
                  

                  


                    frappe.call({
                    method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.Update_childtableACE',
                    args: {
                        "docname": frm.doc.name,
                    },
                    callback: function (res) {
                        if (res.message) {
                            var results = res.message;

                            for (var i = 0; i < results.length; i++) {
                                var result = results[i];
                                var cost_package_type = result.cost_package_type;
                                var working_type = result.working_type;

                                if (cost_package_type == "Execution") {
                                    var existing_child = null;
                                    for (var j = 0; j < frm.doc.working_type_execution.length; j++) {
                                        var child = frm.doc.working_type_execution[j];
                                        if (child.working_type_exe == result.budgeting_to) {
                                            existing_child = child;
                                            break;
                                        }
                                    }

                                    if (existing_child) {
                                        existing_child.value_exe = result.total_budget_amount;
                                       
                                    } else {
                                        frm.add_child("working_type_execution", {
                                            "working_type_exe": result.budgeting_to,
                                            "value_exe": result.total_budget_amount,
                                           
                                        });
                                    }
                                } else if (cost_package_type == "Supply") {
                                    var existing_child = null;
                                    for (var j = 0; j < frm.doc.working_type_supply.length; j++) {
                                        var child = frm.doc.working_type_supply[j];
                                        if (child.working_type == result.budgeting_to) {
                                            existing_child = child;
                                            break;
                                        }
                                    }

                                    if (existing_child) {
                                        existing_child.value = result.total_budget_amount;
                                       
                                    } else {
                                        frm.add_child("working_type_supply", {
                                            "working_type": result.budgeting_to,
                                            "value": result.total_budget_amount,
                                            
                                        });
                                    }
                                } else if (cost_package_type == "Supply/Inspection/Testing/Commisioning") {
                                    var existing_child = null;
                                    for (var j = 0; j < frm.doc.working_type_sitc.length; j++) {
                                        var child = frm.doc.working_type_sitc[j];
                                        if (child.working_type_sitc == result.budgeting_to) {
                                            existing_child = child;
                                            break;
                                        }
                                    }

                                    if (existing_child) {
                                        existing_child.value_sitc = result.total_budget_amount;
                                       
                                    } else {
                                        frm.add_child("working_type_sitc", {
                                            "working_type_sitc": result.budgeting_to,
                                            "value_sitc": result.total_budget_amount,
                                          
                                        });
                                    }
                                } else if (cost_package_type == "Service") {
                                    var existing_child = null;
                                    for (var j = 0; j < frm.doc.working_type_service.length; j++) {
                                        var child = frm.doc.working_type_service[j];
                                        if (child.working_type_ser == result.budgeting_to) {
                                            existing_child = child;
                                            break;
                                        }
                                    }

                                    if (existing_child) {
                                        existing_child.value_ser = result.total_budget_amount;
                                      
                                    } else {
                                        frm.add_child("working_type_service", {
                                            "working_type_ser": result.budgeting_to,
                                            "value_ser": result.total_budget_amount,
                                          
                                        });
                                    }
                                }
                            }

                            frm.refresh_field('working_type_execution');
                            frm.refresh_field('working_type_supply');
                            frm.refresh_field('working_type_sitc');
                            frm.refresh_field('working_type_service');
                            frm.save()
                        }
                    }
                    });
            }, __('Calculate'));
            frm.add_custom_button(__('Abstract'), function () {
                frm.clear_table('direct_cost_abstract_detail');
                frappe.call({
                    method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.abstract_number',
                    args: {
                        "project": frm.doc.project_code,
                        "name": frm.doc.name
                    },
                    callback: function (res) {
                        if (res.message) {
                            console.log(res.message);
                            var values = res.message;
                            console.log("values", values);

                            for (var i = 0; i < values.length; i++) {
                                var boqNo = values[i].boq_no;
                                var budget = values[i].cost_amount;
                                var qty = values[i].qty;
                                var rate = values[i].rate;
                                var sales_amount = values[i].sales_amount;
                                var margin = sales_amount - budget;
                                var marginper = margin / sales_amount * 100;
                              
                                var boqExists = false;

                                for (var j = 0; j < frm.doc.direct_cost_abstract_detail.length; j++) {
                                    var row = frm.doc.direct_cost_abstract_detail[j];
                                    console.log(row)
                                    console.log(row.boq_no)

                                    if (row.boq_no == boqNo) {
                                        boqExists = true;
                                        frappe.model.set_value(row.doctype, row.name, "budget_amount", budget);
                                        frappe.model.set_value(row.doctype, row.name, "qty", qty);
                                        frappe.model.set_value(row.doctype, row.name, "rate", rate);
                                        frappe.model.set_value(row.doctype, row.name, "margin", margin);
                                        frappe.model.set_value(row.doctype, row.name, "margin_", marginper);
                                        break;
                                    }
                                }
                                if (!boqExists) {
                                    console.log(boqExists)
                                    console.log(boqNo);
                                    var row = frm.add_child('direct_cost_abstract_detail', {
                                        boq_type: values[i].boq_type,
                                        boq_name: values[i].boq_name,
                                        boq_no: boqNo,
                                        boq_short_item: values[i].short_specification,
                                        unit: values[i].unit,
                                        qty: values[i].qty,
                                        rate: values[i].rate,
                                        sales_amount: values[i].sales_amount,
                                        budget_amount: values[i].cost_amount,
                                        margin: values[i].sales_amount - values[i].cost_amount,
                                        margin_: (values[i].sales_amount - values[i].cost_amount) / values[i].sales_amount * 100
                                    });
                                }
                            }
                            frm.refresh_field('direct_cost_abstract_detail');
                        }
                        frm.save()
                    }

                });
              }, __('Calculate'));
             
            frm.add_custom_button(__('Indirect'), function () {
                   

                 var supplyamount = 0;
                    for (var i = 0; i < frm.doc.working_type_supply.length; i++) {
                        var row = frm.doc.working_type_supply[i];
                        supplyamount += row.value;
                    }
                    frm.set_value('total_budget', supplyamount);

                    var serviceamount = 0;
                    for (var i = 0; i < frm.doc.working_type_service.length; i++) {
                        var row = frm.doc.working_type_service[i];
                        serviceamount += row.value_ser;
                    }
                    frm.set_value('total_budget_service', serviceamount);

                    var executionamount = 0;
                    for (var i = 0; i < frm.doc.working_type_execution.length; i++) {
                        var row = frm.doc.working_type_execution[i];
                        executionamount += row.value_exe;
                    }
                    console.log("execution",executionamount)
                    frm.set_value('total_budget_execution', executionamount);
                    
                   
                
                var sitcamount = 0;
                    for (var i = 0; i < frm.doc.working_type_sitc.length; i++) {
                        var row = frm.doc.working_type_sitc[i];
                        sitcamount += row.value_sitc;
                    }
                frm.set_value('total_budget_sitc', sitcamount);
               
                
                    var amounti = frm.doc.total_budget;
                    var amountii = frm.doc.total_budget_service;
                    var amountiii = frm.doc.total_budget_execution;
                    var amountiv = frm.doc.total_budget_sitc;

                   
                    var combine_value =(amounti) + (amountii) + (amountiii) +(amountiv);
                   frm.set_value("total_ace_amount", combine_value);
                   frm.set_value("total_directcost_budget_amount", combine_value);
                    
                
                





                
                var totalIndirect = 0;
                // var percentage = 0;

                for (var i = 0; i < frm.doc.indirect_cost_detail.length; i++) {
                    var row = frm.doc.indirect_cost_detail[i];
                    totalIndirect += row.budget;
                    // percentage += row.cost;
                }

                frm.set_value('total_amount_indirecti', totalIndirect);
                //    frm.set_value('percentage', percentage);
                
              


               frm.save()

            }, __('Calculate'));

        }
       
        if (frm.doc.workflow_state == "Waiting For Approval") {
   
                frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.set_State',
                args: {
                    "project": frm.doc.name,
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
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.set_Approved',
                args: {
                    "project": frm.doc.name,
                },
                callback: function (res) {
                    if (res.message) {
                        console.log("succeed12345");
                    }
                }
            });
           
        }
        if (frm.doc.workflow_state == "Rejected") {
    //          frappe.call({
    //             method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.value_set',
    //             args: {
    //                 "project": frm.doc.name
    //             },
    //         callback: function (res) {
    //             if (res.message) {
    //                 console.log(res.message);
    //             }
    //         }
    // });
            console.log("custom_workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.set_Rejected',
                args: {
                    "project": frm.doc.name,
                },
                callback: function (res) {
                    if (res.message) {
                        console.log("succeed12345");
                    }
                }
            });
        }

        if (frm.doc.workflow_state == "Resent") {
             frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.set_Resent',
                args: {
                    "project": frm.doc.name
                },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                }
            }
    });
            console.log("custom_workflow_state");
            // frappe.call({
            //     method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.set_Resent',
            //     args: {
            //         "project": frm.doc.name,
            //     },
            //     callback: function (res) {
            //         if (res.message) {
            //             console.log("succeed12345");
            //         }
            //     }
            // });
        }
        if (frm.doc.workflow_state == "Authorized") {
            frm.add_custom_button('Create', () => {
                frappe.model.open_mapped_doc({
                    method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.Create_projectIndirect',
                    frm: cur_frm
                })
            })
            console.log("res.message");
    
        }
        frm.set_query('working_type', 'project_details', () => {
            return {
                filters: {
                    'working_type': ['in', working_types]
                }
            };
        });
        frm.set_query('working_category', 'project_details', () => {
            return {
                filters: {
                    'work_category': ['in', category]
                }
            };
        });
        frm.set_query('work_name_main', 'project_details', () => {
            return {
                filters: {
                    'work_name_main': ['in', workname]
                }
            };
        });
        if (packagename != []) {
            frm.set_query('cost_package_code', 'project_details', () => {
                return {
                    filters: {
                        'name': ['in', packagename],
                        'workflow_state': 'Authorized',
                    }
                };
            });
        }
        frm.set_query('work_sub_category_ii', 'project_details', () => {
            return {
                filters: {
                    'name': ['in', category1]
                }
            };
        });
        frm.set_query('work_sub_category_iii', 'project_details', () => {
            return {
                filters: {
                    'name': ['in', category2]
                }
            };
        });
        frm.set_query('units', 'project_details', () => {
            return {
                filters: {
                    'uom_name': ['in', unit]
                }
            };
        });
        if (groupname != []) {
            frm.set_query('cost_group_code', 'project_details', () => {
                return {
                    filters: {
                        'name': ['in', groupname],
                        'workflow_state': 'Authorized',
                    }
                };
            });
        }
        frm.set_query('budgeting_to', 'project_details', () => {
            return {
                filters: {
                    'working_type_ace': ['in', cost_packagetype]
                }
            };
        });
        frm.set_query('working_type', 'indirect_cost_detail', () => {
            return {
                filters: {
                    'working_type': ['in', working_types]
                }
            };
        });
        frm.set_query('working_category', 'indirect_cost_detail', () => {
            return {
                filters: {
                    'work_category': ['in', category]
                }
            };
        });
        frm.set_query('work_name_main', 'indirect_cost_detail', () => {
            return {
                filters: {
                    'work_name_main': ['in', workname]
                }
            };
        });
        if (packagename != []) {
            frm.set_query('cost_package_code', 'indirect_cost_detail', () => {
                return {
                    filters: {
                        'name': ['in', packagename],
                        'workflow_state': 'Authorized',
                    }
                };
            });
        }
        frm.set_query('work_sub_category_ii', 'indirect_cost_detail', () => {
            return {
                filters: {
                    'name': ['in', category1]
                }
            };
        });
        frm.set_query('work_sub_category_iii', 'indirect_cost_detail', () => {
            return {
                filters: {
                    'name': ['in', category2]
                }
            };
        });
        frm.set_query('units', 'indirect_cost_detail', () => {
            return {
                filters: {
                    'uom_name': ['in', unit]
                }
            };
        });
        frm.set_query('cost_group_code', 'indirect_cost_detail', () => {
            return {
                filters: {
                    'name': ['in', groupname],
                    'workflow_state': 'Authorized',
                }
            };
        });
       },
    
    search_boq_no: function (frm) {
        console.log("hii")
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.update_project_setup',
            args: {
                "project": frm.doc.project_code,
                // "search": frm.doc.search_boq_no
            },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    var search = frm.doc.search_boq_no;
                    var value = res.message;
                    console.log("val", value)
                    for (var i = 0; i < value.length; i++) {
                        if (search == value[i].boq_no) {
                            console.log("value:", value[i].sales_rate);
                            console.log("value:", value[i].boq_type);
                            console.log("value:", value[i].boq_name);
                            var row = frm.add_child('project_details', {
                                boq_type: value[i].boq_type,
                                boq_name: value[i].boq_name,
                                cost_family_codename: value[i].cost_family_codename,
                                boq_no: value[i].boq_no,
                                items: value[i].items,
                                short_specification: value[i].short_specification,
                                unit: value[i].units,
                                quantity: value[i].quantityi,
                                sales_rate: value[i].sales_ratei,
                                amount: value[i].sales_amount_basic_i,
                                gst: value[i].gsti,
                                gst_rate: value[i].gst_ratei,
                                net_amount: value[i].net_amounti
                                    
                            });
                            frm.refresh_field('project_details');
                        }
                    }
                }
            }
        });
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.get_boqName',
            args: {
                "project": frm.doc.project_code,
            },
            callback: function (res) {
                if (res.message) {
                    console.log("boq", res.message)
                }
            }
        });
        
    },
     after_save: function (frm) {
        frm.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.Create_ProjectRegister',
            args: {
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
         
     
    },
    
   
});

frappe.ui.form.on("Project Setup Direct Cost Details", {

    // project_details_add: function (frm, cdt, cdn) {
    //     var child = locals[cdt][cdn];
    //     frm.set_query('cost_package_codes', 'project_details', () => {
    //         return {
    //             filters: {
    //                 cost_types: 'Direct',
    //             }
    //         };
    //     });
    //     //  frm.set_query('cost_group_codes', 'project_details', () => {
    //     //     return {
    //     //         filters: {
    //     //             cost_type: 'Direct',
    //     //         }
    //     //     };
    //     // });
    // },
    cost_package_type: function (frm, cdt, cdn) { 
            var d = locals[cdt][cdn];
            var type = d.cost_package_type;
            console.log(type)
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.cost_package_type',
            args: {
                "costtype":type
            },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    var value = res.message;
                    console.log(value);
                 
                    for (var i = 0; i < value.length; i++) {
                        cost_packagetype.push(value[i].working_type_ace);
                    }
                    console.log(cost_packagetype);
                }
            }
       });
    },

    
    sales_rate_basic: function (frm, cdt, cdn) { 
        var d = locals[cdt][cdn];
        var qty = d.quantitys;
        console.log(qty)
        var salesrate = d.sales_rate_basic;
        console.log(salesrate)
        var combine = qty * salesrate;
        console.log(combine)
         frappe.model.set_value(cdt, cdn, 'budget_amount', combine);
    },
    
    cost_type: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn];
        var costType = d.cost_type;
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.get_name_cost_package',
            args: {
                "costtype": costType
            },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    var value = res.message;
                    console.log(value);
                    // var working_types = [];
                    for (var i = 0; i < value.length; i++) {
                        working_types.push(value[i].working_type);
                    }
                    console.log(working_types);
                }
            }
       });
    },
    working_type: function (frm, cdt, cdn) {
         var d = locals[cdt][cdn];
        var costType = d.cost_type; 
        var workingtype = d.working_type
           frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.get_name_cost_packagework',
            args: {
                "costtype": costType,
                "workingtype": workingtype
            },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    var value = res.message;
                    console.log(value);
                    
                    for (var i = 0; i < value.length; i++) {
                        category.push(value[i].working_category);
                    }
                    console.log(category);
                   
                }
            }
       });

    },
    working_category: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn];
        var costType = d.cost_type; 
        var workingtype = d.working_type;
        var category =d.working_category
           frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.get_name_cost_packagecat',
            args: {
                "costtype": costType,
                "workingtype": workingtype,
                "category": category
            },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    var value = res.message;
                    console.log(value);
                  
                    for (var i = 0; i < value.length; i++) {
                        workname.push(value[i].works_name_main);
                    }
                    console.log(workname);
                   
                }
            }
       });

    },
    work_name_main: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn];
        var costType = d.cost_type; 
        var workingtype = d.working_type;
        var category = d.working_category;
        var workname = d.work_name_main;
           frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.get_name_cost_packagename',
            args: {
                "costtype": costType,
                "workingtype": workingtype,
                "category": category,
                "workname":workname
            },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    var value = res.message;
                    console.log(value);
                  
                    for (var i = 0; i < value.length; i++) {
                        packagename.push(value[i].name);
                    }
                    console.log(packagename);
                   
                }
            }
       });

    },
    
    work_sub_category: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn];
        var categoryi = d.work_sub_category;
        console.log(categoryi)
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.get_name_cost_groupcatgoryi',
            args: {
                "category": categoryi
            },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    var value = res.message;
                    console.log(value);
                   
                    for (var i = 0; i < value.length; i++) {
                        category1.push(value[i].work_sub_category_ii);
                    }
                    console.log(category1);
                }
            }
       });

    },
     work_sub_category_ii: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn];
         var categoryi = d.work_sub_category;
         var categoryii = d.work_sub_category_ii
           console.log(categoryii)
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.get_name_cost_groupcatgoryii',
            args: {
                "category": categoryi,
                "categoryii": categoryii
            },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    var value = res.message;
                    console.log(value);
                   
                    for (var i = 0; i < value.length; i++) {
                        category2.push(value[i].work_sub_category_iii);
                    }
                    console.log(category2);
                }
            }
       });

    },
    work_sub_category_iii: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn];
        var categoryi = d.work_sub_category;
        var categoryii = d.work_sub_category_ii;
        var categoryiii = d.work_sub_category_iii;
        console.log(categoryiii)
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.get_name_cost_groupcatgoryiii',
            args: {
                "category": categoryi,
                "categoryii": categoryii,
                "categoryiii": categoryiii
            },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    var value = res.message;
                    console.log(value);
                   
                    for (var i = 0; i < value.length; i++) {
                        unit.push(value[i].unit);
                    }
                    console.log(unit);
                }
            }
       });

    },
   units: function (frm, cdt, cdn) { 
         var d = locals[cdt][cdn];
         var categoryi = d.work_sub_category;
         var categoryii = d.work_sub_category_ii;
         var categoryiii = d.work_sub_category_iii;
         var unit =d.units
       console.log(categoryiii)
       console.log(unit)
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.get_name_cost_groupname',
            args: {
                "category": categoryi,
                "categoryii": categoryii,
                "categoryiii": categoryiii,
                "unit": unit
            },
            callback: function (res) {
                if (res.message) {
                    var value = res.message;
                    for (var i = 0; i < value.length; i++) {
                        groupname.push(value[i].name);
                    }
                }
            }
       });
  
    },
    sales_rate: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn];
        var qty = d.sales_rate * d.quantity;
       console.log(qty);
        frappe.model.set_value(cdt, cdn, 'budget_amount', qty);
       
    },
  
    project_details_add: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var parent = locals[child.parenttype][child.parent];
        var current_idx = child.idx;
        console.log(current_idx)
         if (current_idx >1) {
                    var previous_row = parent.project_details[current_idx - 2];
                    console.log(previous_row)
                    var field_value = previous_row.cost_family_codename;
                    console.log(field_value)
                    if (field_value) {
                       
                        frappe.model.set_value(cdt, cdn, 'cost_family_codename',field_value);
                        frm.refresh_field("project_details");
        }
    }


             frm.set_query('cost_family_codename', 'project_details', () => {
                        return {
                            filters: {
                                cost_family_types: "Direct",
                                workflow_state: 'Authorized',
                            }
                        };
             });
        
         frm.set_query('cost_package_codes', 'project_details', () => {
            return {
                filters: {
                    cost_types: 'Direct',
                }
            };
         });
         frm.set_query('cost_group_codes', 'project_details', () => {
            return {
                filters: {
                    cost_type: 'Direct',
                }
            };
         });
         frm.set_query('cost_package_code', 'project_details', () => {
            return {
                filters: {
                    cost_types: 'Direct',
                }
            };
         });
           frm.set_query('cost_group_code', 'project_details', () => {
            return {
                filters: {
                    cost_type: 'Direct',
                }
            };
        });
    },  

    
})

frappe.ui.form.on("Indirect Cost", {
   cost_type: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn];
        var costType = d.cost_type;
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.get_name_cost_package',
            args: {
                "costtype": costType
            },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    var value = res.message;
                    console.log(value);
                    // var working_types = [];
                    for (var i = 0; i < value.length; i++) {
                        working_types.push(value[i].working_type);
                    }
                    console.log(working_types);
                }
            }
       });
    },
    working_type: function (frm, cdt, cdn) {
         var d = locals[cdt][cdn];
        var costType = d.cost_type; 
        var workingtype = d.working_type
           frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.get_name_cost_packagework',
            args: {
                "costtype": costType,
                "workingtype": workingtype
            },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    var value = res.message;
                    console.log(value);
                    
                    for (var i = 0; i < value.length; i++) {
                        category.push(value[i].working_category);
                    }
                    console.log(category);
                   
                }
            }
       });

    },
       working_category: function (frm, cdt, cdn) {
         var d = locals[cdt][cdn];
        var costType = d.cost_type; 
        var workingtype = d.working_type;
        var category =d.working_category
           frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.get_name_cost_packagecat',
            args: {
                "costtype": costType,
                "workingtype": workingtype,
                "category": category
            },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    var value = res.message;
                    console.log(value);
                  
                    for (var i = 0; i < value.length; i++) {
                        workname.push(value[i].works_name_main);
                    }
                    console.log(workname);
                   
                }
            }
       });

    },
    work_name_main: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn];
        var costType = d.cost_type; 
        var workingtype = d.working_type;
        var category = d.working_category;
        var workname = d.work_name_main;
           frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.get_name_cost_packagename',
            args: {
                "costtype": costType,
                "workingtype": workingtype,
                "category": category,
                "workname":workname
            },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    var value = res.message;
                    console.log(value);
                  
                    for (var i = 0; i < value.length; i++) {
                        packagename.push(value[i].name);
                    }
                    console.log(packagename);
                   
                }
            }
       });

    },
    
    work_sub_category: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn];
        var categoryi = d.work_sub_category;
        console.log(categoryi)
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.get_name_cost_groupcatgoryi',
            args: {
                "category": categoryi
            },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    var value = res.message;
                    console.log(value);
                   
                    for (var i = 0; i < value.length; i++) {
                        category1.push(value[i].work_sub_category_ii);
                    }
                    console.log(category1);
                }
            }
       });

    },
     work_sub_category_ii: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn];
         var categoryi = d.work_sub_category;
         var categoryii = d.work_sub_category_ii
           console.log(categoryii)
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.get_name_cost_groupcatgoryii',
            args: {
                "category": categoryi,
                "categoryii": categoryii
            },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    var value = res.message;
                    console.log(value);
                   
                    for (var i = 0; i < value.length; i++) {
                        category2.push(value[i].work_sub_category_iii);
                    }
                    console.log(category2);
                }
            }
       });

    },
    work_sub_category_iii: function (frm, cdt, cdn) {
        var d = locals[cdt][cdn];
        var categoryi = d.work_sub_category;
        var categoryii = d.work_sub_category_ii;
        var categoryiii = d.work_sub_category_iii;
        console.log(categoryiii)
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.get_name_cost_groupcatgoryiii',
            args: {
                "category": categoryi,
                "categoryii": categoryii,
                "categoryiii": categoryiii
            },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    var value = res.message;
                    console.log(value);
                   
                    for (var i = 0; i < value.length; i++) {
                        unit.push(value[i].unit);
                    }
                    console.log(unit);
                }
            }
       });

    },
   units: function (frm, cdt, cdn) { 
         var d = locals[cdt][cdn];
         var categoryi = d.work_sub_category;
         var categoryii = d.work_sub_category_ii;
         var categoryiii = d.work_sub_category_iii;
         var unit =d.units
       console.log(categoryiii)
       console.log(unit)
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.get_name_cost_groupname',
            args: {
                "category": categoryi,
                "categoryii": categoryii,
                "categoryiii": categoryiii,
                "unit": unit
            },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    var value = res.message;
                    console.log(value);
                   
                    for (var i = 0; i < value.length; i++) {
                        groupname.push(value[i].name);
                    }
                    console.log(groupname);
                }
            }
       });
  
    },

    
  budget: function (frm, cdt, cdn) {
    console.log("hlooo")
    var d = locals[cdt][cdn];
    var Amount = frm.doc.cost_amounti;
    var qty = d.budget / Amount * 100;
    var roundedQty = (qty * 100 / 100).toFixed(2);

    console.log("qty",roundedQty);
    frappe.model.set_value(cdt, cdn, 'cost', roundedQty);
},

    
    indirect_cost_detail_add: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        frm.set_query('cost_package', 'indirect_cost_detail', () => {
            return {
                filters: {
                 workflow_state:'Authorized',
                }
            };
        });
        frm.set_query('cost_group', 'indirect_cost_detail', () => {
            return {
                filters: {
                   workflow_state:'Authorized',
                }
            };
        });
        frm.set_query('cost_family_code', 'indirect_cost_detail', () => {
            return {
                filters: {
                   cost_family_types: "Indirect",
                   workflow_state: 'Authorized',
                }
            };
        });
          frm.set_query('cost_package', 'indirect_cost_detail', () => {
            return {
                filters: {
                    cost_types: 'Indirect',
                }
            };
         });
           frm.set_query('cost_group', 'indirect_cost_detail', () => {
            return {
                filters: {
                    cost_type: 'Indirect',
                }
            };
           });
          frm.set_query('cost_package_code', 'indirect_cost_detail', () => {
            return {
                filters: {
                    cost_types: 'Indirect',
                }
            };
         });
           frm.set_query('cost_group_code', 'indirect_cost_detail', () => {
            return {
                filters: {
                    cost_type: 'Indirect',
                }
            };
        });
    },
});


                    //     staffing_detail_add: function (frm, cdn, cdt) {
                    //         frm.set_query('cadre', 'staffing_detail', () => {
                    //             return {
                    //                 filters: {
                    //                     custom_job_code: frm.doc.code,
                    //                 }
                    //             };
                    //         });s
                        //    },
//
// var cadre = ""
// frappe.ui.form.on('Project Setup',{
//     refresh: function (frm) {
//         frm.set_query('ps_no', 'staffing_detail', () => {
//             return {
//                 filters: {
//                     grade: cadre
//                 }
//             };
//         });
//     }
// })
var cadre=""
frappe.ui.form.on('Staffing', {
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
        
                var child = locals[cdt][cdn];
                var FromDate = child.from_date;
                console.log(FromDate)
                var ToDate = child.to_date;
                console.log(ToDate)

                if (ToDate) {
                    var duration = frappe.datetime.get_day_diff(ToDate, FromDate) || 0;
                    console.log(duration)
                frappe.model.set_value(cdt, cdn, 'duration', duration);
                } else {
                frappe.model.set_value(cdt, cdn, 'duration', 0);
                }
    },
});


frappe.ui.form.on('Labour Project Setup Details', {
   


    labour_detail_add: function(frm, cdt, cdn) {
        var project_name = frm.doc.project_name;
        console.log(project_name);
        frappe.model.set_value(cdt, cdn, 'projects_name', project_name);
    },




    
    month: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var holiday = child.holiday_list;
        console.log(holiday);
        var month = child.month;
        console.log(month);
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.holiday_calculation',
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


    monthi: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var holiday = child.holiday_list;
        console.log(holiday);
        var month = child.monthi;
        console.log(month);
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.holiday_calculationapprover',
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
    

});



frappe.ui.form.on('Semiskilled Detail', {
    
    semiskilled_detail_add: function(frm, cdt, cdn) {
        var project_name = frm.doc.project_name;
        console.log(project_name);
        frappe.model.set_value(cdt, cdn, 'project_name', project_name);
    },

    month: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var holiday = child.holiday_list;
        console.log(holiday);
        var month = child.month;
        console.log(month);
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.holiday_calculation',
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

    no_of_labours_per_day_01: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var cal = child.calculated;
        console.log(cal);
        var labours = child.no_of_labours_per_day_01;
        console.log(labours);
        var calculate = cal * labours;
        console.log(calculate)
        frappe.model.set_value(cdt, cdn, 'total_working_days_per_month', calculate);
    },


    
    month_i: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var holiday = child.holiday_list;
        console.log(holiday);
        var month = child.month_i;
        console.log(month);
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.holiday_calculationapprover',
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
    no_of_labours_per_day: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var cal = child.cal_i;
        console.log(cal);
        var labours = child.no_of_labours_per_day;
        console.log(labours);
        var calculate = cal * labours;
        console.log(calculate)
        frappe.model.set_value(cdt, cdn, 'total_working_days_per_month_i', calculate);
    },
    

});
frappe.ui.form.on('Unskilled Detail', {
    
    unskilled_datails_add: function(frm, cdt, cdn) {
        var project_name = frm.doc.project_name;
        console.log(project_name);
        frappe.model.set_value(cdt, cdn, 'project_name', project_name);
    },

    month: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var holiday = child.holiday_list;
        console.log(holiday);
        var month = child.month;
        console.log(month);
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.holiday_calculation',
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

    no_of_labours_per_day_01: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var cal = child.calculated;
        console.log(cal);
        var labours = child.no_of_labours_per_day_01;
        console.log(labours);
        var calculate = cal * labours;
        console.log(calculate)
        frappe.model.set_value(cdt, cdn, 'total_working_days_per_month', calculate);
    },


    
    month_i: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var holiday = child.holiday_list;
        console.log(holiday);
        var month = child.month_i;
        console.log(month);
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.holiday_calculationapprover',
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
    no_of_labours_per_day: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var cal = child.cal_i;
        console.log(cal);
        var labours = child.no_of_labours_per_day;
        console.log(labours);
        var calculate = cal * labours;
        console.log(calculate)
        frappe.model.set_value(cdt, cdn, 'total_working_days_per_month_i', calculate);
    },
    

});































































































//       month_02: function (frm, cdt, cdn) {
//         var child = locals[cdt][cdn];
//         var holiday = child.holiday_list;
//         console.log(holiday)
//        var month = child.month_02;
//         console.log(month)
//         frappe.call({
//             method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.holiday_calculation01',
//             args: {
//                 "holiday": holiday,
//                 "month": month,
//             },
//             callback: function (response) {
//                 if (response.message) {
//                     console.log(response.message);
//                     var val = response.message
//                     frappe.model.set_value(cdt, cdn, 'calculated_no_working_days01', val);
//                 }
//             }
//         });
//     },
    
// no_of_labours_per_day_ii  : function (frm, cdt, cdn) { 
//         var child = locals[cdt][cdn];
//         var cal = child.calculated_no_working_days01;
//         var labours =child.no_of_labours_per_day_ii
//         console.log(cal)
//         var calculate = cal * labours
//         frappe.model.set_value(cdt, cdn, 'total__working_days_per_month2', calculate);
//     },
//        month_03: function (frm, cdt, cdn) {
//         var child = locals[cdt][cdn];
//         var holiday = child.holiday_list;
//         console.log(holiday)
//        var month = child.month_03;
//         console.log(month)
//         frappe.call({
//             method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.holiday_calculation02',
//             args: {
//                 "holiday": holiday,
//                 "month": month,
//             },
//             callback: function (response) {
//                 if (response.message) {
//                     console.log(response.message);
//                      var val = response.message
//                     frappe.model.set_value(cdt, cdn, 'calculated_no_working_days02', val);
//                 }
//             }
//         });
//     },
        
//     no_of_labours_per_day_iii: function (frm, cdt, cdn) { 
//         var child = locals[cdt][cdn];
//         var cal = child.calculated_no_working_days02;
//         var labours =child.no_of_labours_per_day_iii
//         console.log(cal)
//         var calculate = cal * labours
//         frappe.model.set_value(cdt, cdn, 'total_working_days_per_month3', calculate);
//     },




//   monthii: function (frm, cdt, cdn) {
    //     var child = locals[cdt][cdn];
    //     var holiday = child.holiday_list;
    //     console.log(holiday);
    //     var month = child.monthii;
    //     console.log(month);
    //     frappe.call({
    //         method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.holiday_calculationapprover02',
    //         args: {
    //             "holiday": holiday,
    //             "month": month
    //         },
    //         callback: function (response) {
    //             if (response.message) {
    //                 console.log(response.message);
    //                 frappe.model.set_value(cdt, cdn, 'cal_ii', response.message);
    //             }
    //         }
    //     });
    // },
       
    // no_of_labours_per_dayii: function (frm, cdt, cdn) {
    //     var child = locals[cdt][cdn];
    //     var cal = child.cal_ii;
    //     console.log(cal);
    //     var labours = child.no_of_labours_per_dayii;
    //     console.log(labours);
    //     var calculate = cal * labours;
    //     console.log(calculate)
    //     frappe.model.set_value(cdt, cdn, 'total_working_days_per_month_ii', calculate);
    // },
    //  monthiii: function (frm, cdt, cdn) {
    //     var child = locals[cdt][cdn];
    //     var holiday = child.holiday_list;
    //     console.log(holiday);
    //     var month = child.monthii;
    //     console.log(month);
    //     frappe.call({
    //         method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.holiday_calculationapprover03',
    //         args: {
    //             "holiday": holiday,
    //             "month": month
    //         },
    //         callback: function (response) {
    //             if (response.message) {
    //                 console.log(response.message);
    //                 frappe.model.set_value(cdt, cdn, 'cal_iii', response.message);
    //             }
    //         }
    //     });
    // },
     
    // no_of_labours_per_dayiii: function (frm, cdt, cdn) {
    //     var child = locals[cdt][cdn];
    //     var cal = child.cal_iii;
    //     console.log(cal);
    //     var labours = child.no_of_labours_per_dayiii;
    //     console.log(labours);
    //     var calculate = cal * labours;
    //     console.log(calculate)
    //     frappe.model.set_value(cdt, cdn, 'total_working_days_per_month_iii', calculate);
    // },







































































































































     // frm.set_query('cost_package_code', 'project_details', () => {
            //     return {
            //         filters: {
            //             workflow_state: 'Authorized',
            //         }
            //     };
            // });
            // frm.set_query('cost_group_code', 'project_details', () => {
            //     return {
            //         filters: {
            //             workflow_state: 'Authorized',
            //         }
            //     };
            // });








//    search_abstract_no: function (frm) {
       
//     },
//     before_save: function (frm) {
     
        
            
// //        frappe.call({
// //     method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.abstract_number',
// //     args: {
// //         "project": frm.doc.project_code,
// //     },
// //     callback: function (res) {
// //         if (res.message) {
// //             console.log(res.message);
// //             var values = res.message;
// //             console.log("values", values);

// //             for (var i = 0; i < values.length; i++) {
// //                 var boqNo = values[i].boq_no;
// //                 console.log(boqNo)
// //                 var boqExists = false;

                
// //                 for (var j = 0; j < frm.doc.direct_cost_abstract_detail.length; j++) {
// //                     var row = frm.doc.direct_cost_abstract_detail[j];
// //                     console.log(row)
// //                     console.log(row.boq_no)
// //                     if (row.boq_no == boqNo) {
// //                         boqExists = true;
// //                         row.budget_amount+=values[i].cost_amount
// //                         break;
// //                     }
// //                 }

// //                 if (!boqExists) {
// //                     console.log(boqExists)
// //                     console.log(boqNo);
// //                     var row = frm.add_child('direct_cost_abstract_detail', {
// //                         boq_type: values[i].boq_type,
// //                         boq_name: values[i].boq_name,
// //                         boq_no: boqNo,
// //                         boq_short_item: values[i].short_specification,
// //                         unit: values[i].unit,
// //                         qty: values[i].qty,
// //                         rate: values[i].rate,
// //                         sales_amount: values[i].sales_amount,
// //                         budget_amount: values[i].cost_amount,
// //                         margin: values[i].sales_amount - values[i].cost_amount,
// //                         margin_: (values[i].sales_amount - values[i].cost_amount) / values[i].sales_amount,
// //                     });
// //                 }
// //             }

// //             frm.refresh_field('direct_cost_abstract_detail');
// //         }
// //     }
// // });


//     }     
 


       








































































// var d = locals[cdt][cdn];
        // var costType = d.cost_type_code;
        // var workingType = d.working_type_code;
        // console.log(workingType);
        // var workingcategory = d.working_category_code;
        // console.log(workingcategory);
        // var WorkNamel = d.work_name_main_code;
        // console.log(WorkNamel);
        // var WorkNameMain = d.work_name_main;
        // console.log(WorkNameMain);
        // var Combine = costType + workingType + workingcategory + WorkNamel + ";" + WorkNameMain;
        // console.log(Combine);
// frappe.model.set_value(cdt, cdn, 'cost_package_code_name', Combine);
        // gsts(frm, cdt, cdn) {
    //     var d = locals[cdt][cdn];
    //     var qty = d.sales_amount_basic * d.gsts / 100;
    //     console.log(qty);
    //     frappe.model.set_value(cdt, cdn, 'gst_rates', qty);
    // },
   
    // gst_rates: function(frm, cdt, cdn) {
    //    var d = locals[cdt][cdn];
    //        var amount = d.sales_amount_basic + d.gst_rates; 
    //        console.log(amount)
    //      frappe.model.set_value(cdt, cdn, 'budget_amount', amount);
    // },



































































































// frappe.call({
            //     method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.Set_SetupNameBoq',
            //     args: {
            //         "docname": frm.doc.name,
            //         "BOQName": frm.doc.boq_name
                   
            //     },
            //     callback: function (res) {
            //         if (res.message) {
            //             console.log(res.message);
            //         }
            //     }
// })
            
















  // frm.call({
    //         method: 'ect_infra_customizations.ect_infra_customizations.doctype.project_setup.project_setup.create_ProjectACE',
    //         args: {
    //             "docname": frm.doc.name,
    //             "project": frm.doc.project_code,
    //             "contract": frm.doc.contract_value_basic
               
    //         },
    //         callback: function (response) {
    //             if (response.message) {
    //                 console.log("success");
    //             }
    //         }
    //     });