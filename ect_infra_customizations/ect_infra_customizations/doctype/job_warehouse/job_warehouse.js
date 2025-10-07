// Copyright (c) 2023, tridots and contributors
// For license information, please see license.txt
 //  cur_frm.fields_dict.job_code_no_hub.df.options = '\nNew\nOld'
    //     cur_frm.refresh_field('job_code_no_hub')
frappe.ui.form.on('Job Warehouse', {
  
    refresh: function (frm) {
        
        
        var options = '';
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_warehouse.job_warehouse.get_job_mis',
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);

                    res.message.forEach(function (option) {
                        options += '\n' + option;
                    });
                    cur_frm.fields_dict.job_code_nohub.df.options = options;
                    cur_frm.refresh_field('job_code_nohub');
            
                }
            }
        });

        if (!frm.is_new()) {
            frm.add_custom_button(__('Address'), function () {
                frappe.new_doc("Address", {
                    "address_title": frm.doc.name,
                    "custom_doctype": frm.doc.doctype,
                    "custom_docname": frm.doc.name
                });
            }, __('Create'));
        }
           
        if (frm.doc.workflow_state == "Waiting For Approval") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_warehouse.job_warehouse.set_state',
                args: {
                    "docname": frm.doc.job_request_no,
              
                },
                callback: function (res) {
                    if (res.message) {
                        console.log("succeed");
                    }
                }
            });

    
        }
        if (frm.doc.workflow_state == "Authorized") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_warehouse.job_warehouse.set_approved',
                args: {
                    "docname": frm.doc.job_request_no,
                    
              
                },
                callback: function (res) {
                    if (res.message) {
                        console.log("succeed123");
                    }
                }
            });
            frm.call({
                method: "ect_infra_customizations.ect_infra_customizations.doctype.job_warehouse.job_warehouse.create_warehouse",
                args: {
                    "warehouse_name": frm.doc.warehouse_name,
                    "company_name": frm.doc.company_name

                },
                callback: function (res) {
                    console.log(res.message)
                }
            })
        }
        if (frm.doc.workflow_state == "Rejected") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_warehouse.job_warehouse.set_rejected',
                args: {
                    "docname": frm.doc.job_request_no,
              
                },
                callback: function (res) {
                    if (res.message) {
                       
                    }
                }
            });
        }
        if (frm.doc.company_name) {
        frappe.call({
        method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_warehouse.job_warehouse.warehouse_filter',
        args: {
            company: frm.doc.company_name,
        },
        callback: function (response) {
            if (response.message) {
                console.log(response.message);

                const address_fields = [
                    "address",
                    "bill_address",
                    "warehouse_address",
                    "additional_address_1",
                    "store_address",
                    "store2_address",
                    "additional_address_2"
                ];

                address_fields.forEach(field => {
                    frm.set_query(field, function () {
                        return {
                            filters: {
                                name: ['in', response.message]
                            }
                        };
                    });
                });
            }
        }
        });
             frm.set_query("mini_warehouse", function () {
            return {
                filters: {
                    company: frm.doc.company_name
                }
            };
        });   
        }
    },

    job_code_nohub: function (frm) {
        var value = frm.doc.job_code_nohub
        console.log(value)
     
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_warehouse.job_warehouse.getDoc_mis',
            args: {
                'jobmis': value,
                      
            },
            callback: function (res) {
                if (res.message) {
                    console.log(res.message);
                    var jobMis = res.message
                    frm.set_value('job_warehouse_code', jobMis.job_warehouse_code)
                    frm.set_value('bussiness_unit', jobMis.bussiness_unit)
                    frm.set_value('companyletter', jobMis.companyletter)
                    frm.set_value('address', jobMis.primary_address)
                    frm.set_value('bill_address', jobMis.bill_address)
                    frm.set_value('warehouse_address', jobMis.warehouse_address)
                    frm.set_value('store_address', jobMis.store_address)
                    frm.set_value('store2_address', jobMis.store2_address)
                    frm.set_value('job_request_no', jobMis.job_request_no)
                    frm.set_value('company_name', jobMis.company_name)
                    // frm.set_value('')
                    //  frm.refresh_fields()
                     
                        
                }
            }
        });
          
            
     

    },
    
    after_save: function (frm) {
    
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_warehouse.job_warehouse.create_register',
            args: {
                "docname": frm.doc.job_request_no,
                "code": frm.doc.job_code_nohub,
                "warehouse": frm.doc.warehouse_name,
                "date": frm.doc.month_date_year,
                "job_warehouse_code": frm.doc.job_warehouse_code,
                "jobprofile": frm.doc.job_profile,
                "name": frm.doc.name,
                
            },
            callback: function (response) {
                if (response.message) {
                    console.log("success");
               
                }
            }
        })
    },
    company_name: function (frm) {
        frm.set_query("mini_warehouse", function () {
            return {
                filters: {
                    company: frm.doc.company_name
                }
            };
        });     
       frappe.call({
        method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_warehouse.job_warehouse.warehouse_filter',
        args: {
            company: frm.doc.company_name,
        },
        callback: function (response) {
            if (response.message) {
                console.log(response.message);

                const address_fields = [
                    "address",
                    "bill_address",
                    "warehouse_address",
                    "additional_address_1",
                    "store_address",
                    "store2_address",
                    "additional_address_2"
                ];

                address_fields.forEach(field => {
                    frm.set_query(field, function () {
                        return {
                            filters: {
                                name: ['in', response.message]
                            }
                        };
                    });
                });
            }
        }
    });
    },
   
}),

function warehouse_filters(frm) {
   
}


















        // frappe.call({
        //     method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_warehouse.job_warehouse.set_address',
        //     args: {
        //         docname: frm.doc.name,
        //     },
        //     callback: function (response) {
        //         if (response.message) {
        //             var addresses = response.message;
        //             console.log(addresses);

        //         for (var i = 0; i < addresses.length && i < 5; i++) {
        //                 var field_name = ['address', 'bill_address', 'warehouse_address', 'store_address', 'store2_address'][i];
        //                 console.log("hello" + i);
        //                 frm.set_value(field_name, addresses[i].name);
        //             }
        //         }
        //     }
// });
              //     frappe.call({
        //         method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_warehouse.job_warehouse.set_address',
        //         args: {
        //             docname: frm.doc.name,
        //         },
        //         callback: function (response) {
        //             if (response.message) {
        //                 console.log(response.message);
        //                 existing_records = response.message
        //                 // address_type = 'Primary' if not existing_records else 'Billing'
        //                 if(existing_records in address)
        //                 frm.set_query("address", function () {
                        
        //                     return {
        //                         "filters": {
        //                             "name": ['in', [response.message[0].name]]
        //                         }
        //                     };
        //                 });
        //                 console.log("hi123");
        //             }
        //         }
        //     });
// },
        






//       validate: function (frm) {
//        console.log("132342")
// var JobRequestNo = frm.doc.job_code_nohub;
// console.log(JobRequestNo);

// frappe.call({
//     method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_warehouse.job_warehouse.msg_print',
//     async: false,
//     callback: function (res) {
//         if (res.message) {
//             console.log(res.message);
//             var msg = res.message;
//             console.log(msg);
//             if (msg.includes(JobRequestNo)) {
//                 console.log("success123")
//                
//             } else {
//                  console.log("error");
//                 frappe.throw('This document was not submitted because the job mis is in Draft state.');
//             }
//         }
//     }
// });


//    },




// frappe.call({
//     method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_warehouse.job_warehouse.set_address',
//     args: {
//         docname: frm.doc.name,
//     },
//     callback: function (response) {
//         if (response.message) {
//             var addresses = response.message;
//             console.log(addresses);
           
//             if (addresses.length > 0) {
//                 console.log("hello");
//                 frm.set_value('address', addresses[0].name);
//             }

//             if (addresses.length > 1) {
//                 console.log("hello1");
//                 frm.set_value('bill_address', addresses[1].name);
//             }

//             if (addresses.length > 2) {
//                 console.log("hello2");
//                 frm.set_value('warehouse_address', addresses[2].name);
//             }

//             if (addresses.length > 3) {
//                 console.log("hello3");
//                 frm.set_value('store_address', addresses[3].name);
//             }

//             if (addresses.length > 4) {
//                 console.log("hello4");
//                 frm.set_value('store2_address', addresses[4].name);
//             }
//         }
//     }
// });



//  var options = '';
// frappe.call({
//     method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_warehouse.job_warehouse.get_job_mis',
//     callback: function (res) {
//         if (res.message) {
//             console.log(res.message[0]);
            
           
//             for (var i = 0; i < res.message.length; i++) {
//                 options += '\n' + res.message[i];
//             }
//             cur_frm.fields_dict.job_code_no_hub.df.options = options;
//             cur_frm.refresh_field('job_code_no_hub');
//         }
//     }
// });


// frappe.call({
//     method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_warehouse.job_warehouse.value_filter',
//     args: {
//         "options":options
//     },
//     async: false,
//     callback: function (res) {
//         if (res.message) {
//             console.log(res.message);
//             var filter_value = res.message;
//             console.log('filter', filter_value);
//             for (i = 0; i < filter_value.length; i++){
//                 if (i not in options) {
//                   frm.set_value('job_code_no_hub',filter_value)  
//                 }
//             }
           
           
//         }
//     }
//         });
        
//         frappe.call({
//     method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_warehouse.job_warehouse.value_filter',
//     async: false,
//     callback: function (res) {
//         if (res.message) {
//             console.log(res.message);
//             var filter_value = res.message;
//             console.log('filter', filter_value);
//             var options = cur_frm.fields_dict.job_code_no_hub.df.options;
//             for (var i = 0; i < filter_value.length; i++) {
//                 if (options.indexOf(filter_value[i]) === -1) {
//                     options += '\n' + filter_value[i];
//                 }
//             }
//             cur_frm.fields_dict.job_code_no_hub.df.options = options;
//             cur_frm.refresh_field('job_code_no_hub');
//         }
//     }
        // });
        
// frappe.ui.form.on('Job Warehouse', {
//     refresh: function(frm) {
//         frappe.call({
//             method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_warehouse.job_warehouse.get_job_mis',
//             callback: function(res) {
//                 if (res.message) {
//                     console.log(res.message[0]);
//                     var options = res.message.join('\n');
//                     cur_frm.set_df_property('job_code_no_hub', 'options', options);
//                     cur_frm.refresh_field('job_code_no_hub');
//                 }
//             }
//         });

//     }
// });