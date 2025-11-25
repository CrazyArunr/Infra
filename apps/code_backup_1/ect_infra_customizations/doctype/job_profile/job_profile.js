// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('Job Profile', {
   contract_value: function(frm) {
    frm.call({
        method: "ect_infra_customizations.ect_infra_customizations.doctype.job_profile.job_profile.contract_value",
        args: {
            contract_value: frm.doc.contract_value,
            unit: frm.doc.currency_unit
        },
        callback: function(res) {
            if (res && res.message) {
                console.log(res.message);
                frm.set_value("contract_currency", res.message);
            } else {
                console.error("No message received from server");
            }
        },
        error: function(err) {
            console.error("Error calling server method:", err);
        }
    });
},

  




    refresh: function (frm) {
        
//   var roles = ["Approval Manager", "Approval Manager II", "Approval Manager III"];
// console.log("User Roles:", frappe.user_roles);
// var hasRole = roles.some(role => frappe.user_roles.includes(role));
// console.log("Has Role:", hasRole);

// if (hasRole) {
//     frappe.set_route('List', 'Job Profile', 'List', {
//         'custom_workflow_state': "Waiting For Approval"
//     });
// }
//    frm.call({
//             method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_profile.job_profile.create_userpermission',
//            callback: function (response) {
//                 if (response.message) {
//                     console.log("success");
//                 }
//             }
//         });

        frm.set_df_property('address', 'only_select', true)
        frm.set_df_property('bill_address','only_select',true)
        frm.set_df_property('warehouse_address', 'only_select', true)
        frm.set_df_property('store_address', 'only_select', true)
        frm.set_df_property('store2_address','only_select',true)

      if (frm.doc.__unsaved) {
            frm.set_intro('Please save the form to add the address', 'green');
        } 
	var Primary = "Primary Address";
        if (frm.doc.custom_workflow_state === "Draft" || frm.doc.custom_workflow_state === "Waiting For Approval") {
            if (!frm.is_new()) {
                frm.add_custom_button(__('Primary Address'), function () {
                    var PrimaryAddress = true;
                    if (PrimaryAddress) {
                        frappe.new_doc("Address", {
                            "address_title": frm.doc.name,
                            "custom_doctype": frm.doc.doctype,
                            "custom_docname": frm.doc.name,
                            "custom_address": Primary
                        })
                    }
                    console.log("Address created successfully");
                }, __('Create'));
            }


            frm.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_profile.job_profile.set_address',
                args: {
                    docname: frm.doc.name,
                    address: Primary,
                },
                callback: function (response) {
                    if (response.message) {
                        var addresses = response.message;
                        console.log(addresses);
                        if (addresses) {
                            console.log("helloppp");
                            frm.set_value('address', addresses[0].name);
                        }
                    }
                }
            });
    
        
            var Bill = "Bill Address";
            if (!frm.is_new()) {
                frm.add_custom_button(__('Bill Address'), function () {
                    var BillAddress = true;
                    if (BillAddress) {
                        frappe.new_doc("Address", {
                            "address_title": frm.doc.name,
                            "custom_doctype": frm.doc.doctype,
                            "custom_docname": frm.doc.name,
                            "custom_address": Bill
                        })
               
           
                    }
                }, __('Create'));
            }
            frm.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_profile.job_profile.set_address',
                args: {
                    docname: frm.doc.name,
                    address: Bill,
                },
                callback: function (response) {
                    if (response.message) {
                        var addresses = response.message;
                        console.log(addresses);
                        if (addresses.length > 0) {
                            console.log("hello");
                            frm.set_value('bill_address', addresses[0].name);
                        }
                    }
                }
            });
         
            var warehouse = "Warehouse Address";
            if (!frm.is_new()) {
                frm.add_custom_button(__('Warehouse Address'), function () {
                    var warehouseAddress = true;
                    if (warehouseAddress) {
                        frappe.new_doc("Address", {
                            "address_title": frm.doc.name,
                            "custom_doctype": frm.doc.doctype,
                            "custom_docname": frm.doc.name,
                            "custom_address": warehouse,
                            "company_name":frm.doc.company_name
                        })
               
           
                    }
                }, __('Create'));
            }
            frm.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_profile.job_profile.set_address',
                args: {
                    docname: frm.doc.name,
                    address: warehouse,
                },
                callback: function (response) {
                    if (response.message) {
                        var addresses = response.message;
                        console.log(addresses);
                        if (addresses.length > 0) {
                            console.log("hello");
                            frm.set_value('warehouse_address', addresses[0].name);
                        }
                    }
                }
            });
            var store1 = "Store Address";
            if (!frm.is_new()) {
                frm.add_custom_button(__('Store Address'), function () {
                    var store1Address = true;
                    if (store1Address) {
                        frappe.new_doc("Address", {
                            "address_title": frm.doc.name,
                            "custom_doctype": frm.doc.doctype,
                            "custom_docname": frm.doc.name,
                            "custom_address": store1
                        })
                        frm.call({
                            method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_profile.job_profile.set_address',
                            args: {
                                docname: frm.doc.name,
                                address: store1,
                            },
                            callback: function (response) {
                                if (response.message) {
                                    var addresses = response.message;
                                    console.log(addresses);
                                    if (addresses.length > 0) {
                                        console.log("hello");
                                        frm.set_value('store_address', addresses[0].name);
                                    }
                                }
                            }
                        });
          
                    }
                }, __('Create'));
            }
            frm.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_profile.job_profile.set_address',
                args: {
                    docname: frm.doc.name,
                    address: store1,
                },
                callback: function (response) {
                    if (response.message) {
                        var addresses = response.message;
                        console.log(addresses);
                        if (addresses.length > 0) {
                            console.log("hello");
                            frm.set_value('store_address', addresses[0].name);
                        }
                    }
                }
            });
          
        
            var store = "Store2 Address";
            if (!frm.is_new()) {
                frm.add_custom_button(__('Store2 Address'), function () {
                    var StoreAddress = true;
                    if (StoreAddress) {
                        frappe.new_doc("Address", {
                            "address_title": frm.doc.name,
                            "custom_doctype": frm.doc.doctype,
                            "custom_docname": frm.doc.name,
                            "custom_address": store
                        })
                
          
                    }
                }, __('Create'));
            }
        
            frm.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_profile.job_profile.set_address',
                args: {
                    docname: frm.doc.name,
                    address: store,
                },
                callback: function (response) {
                    if (response.message) {
                        var addresses = response.message;
                        console.log(addresses);
                        if (addresses.length > 0) {
                            console.log("hello");
                            frm.set_value('store2_address', addresses[0].name);
                        }
                    }
                }
            });
        }
        
        if (frm.doc.custom_workflow_state == "Authorized") {
            console.log("workflow_state");
            frm.add_custom_button(__('Job MIS'), function () {
                frappe.new_doc("Job MIS", {
                    "job_request_no": frm.doc.name,
                    "job_code": frm.doc.job_code,
                    "business_unit": frm.doc.business_unit_short_form,
                    "warehouse_number":frm.doc.contract_no
                });
            }, __('JOB MIS'));
        }
        if (frm.doc.custom_workflow_state == "Waiting For Approval") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_profile.job_profile.set_state',
                args: {
                    "docname": frm.doc.name,
              
                },
                callback: function (res) {
                    if (res.message) {
                        console.log("succeed");
                    }
                }
            });
      
        }
        if (frm.doc.custom_workflow_state == "Authorized") {
            console.log("custom_workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_profile.job_profile.set_approved',
                args: {
                    "docname": frm.doc.name,
              
                },
                callback: function (res) {
                    if (res.message) {
                        console.log("succeed123");
                    }
                }
            });
        }
        if (frm.doc.custom_workflow_state == "Rejected") {
            console.log("custom_workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_profile.job_profile.set_rejected',
                args: {
                    "docname": frm.doc.name,
              
                },
                callback: function (res) {
                    if (res.message) {
                        console.log("succeed12345");
                    }
                }
            });
        }

        
          },
    contract_end_date: function(frm) {
    var startDate = frm.doc.contract_start_date;
    var endDate = frm.doc.contract_end_date;

    if (endDate) {
        var duration = frappe.datetime.get_day_diff(endDate, startDate) || 0;
        frm.set_value('contract_duration', duration);
    } else {
        frm.set_value('contract_duration', 0);
    }
      
},

  before_save: function (frm) {
frappe.call({
    method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_profile.job_profile.generate_serial_number',
    async: false,
    callback: function (res) {
        if (res.message) {
            var serial_value2 = res.message
            console.log(serial_value2)
            var result = parseInt(serial_value2, 16);
            var formattedResult = result.toString(16).toUpperCase().padStart(3, '0');
            frm.set_value('number', formattedResult);
            console.log(formattedResult);
        } else {
            console.error('Failed to retrieve serial number.');
            frm.set_value('number', "001"); 
        }
    }
});
frappe.call({
    method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_profile.job_profile.generate_serial_number',
    async: false,
    callback: function (res) {
        if (res.message) {
            var serial_value = res.message;
            console.log(serial_value);
            var startingValue = parseInt(serial_value, 10) + 500;
            frm.set_value('house_number', startingValue);
        } else {
            console.error('Failed to retrieve serial house_number.');
            frm.set_value('house_number', "500");
        }
    }
});
var company = frm.doc.company_letter; 
var Num = frm.doc.number;
var currentYear = new Date().getFullYear();
var lastTwoDigits = currentYear % 100;
console.log("The last two digits of the current year are: " + lastTwoDigits);


      
// var extractedYear = new Date(frm.doc.date).getFullYear() % 100;
 var businessUnit = frm.doc.business_unit_short_form
        var houseNum =frm.doc.house_number
        
    var Code = company + lastTwoDigits  + businessUnit + Num;
    console.log("Job Code set:", Code);
    frm.set_value('job_code', Code)
    var Codes = company + '-' + lastTwoDigits + '-' + businessUnit + '-' + houseNum ;
    console.log("Job Code set:", Codes);
      frm.set_value('job_warehouse_code', Codes)
       
     },
after_save: function (frm) {
    frm.call({
        method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_profile.job_profile.create_register',
        args: {
            "docname": frm.doc.name,
            "date": frm.doc.date,
            "contract": frm.doc.contract_value,
            "company": frm.doc.company_letter,
            "business": frm.doc.business_unit_short_form,
            "shortdes": frm.doc.job_short_description,
            "gst":frm.doc.contract_value_exgst,
        },
        callback: function (response) {
            console.log("response", response);
            if (response.message) {
                console.log("success");
                // frappe.msgprint("Job Register Created Successfully");
            }
        }
    });
}

       

    
});























    
        