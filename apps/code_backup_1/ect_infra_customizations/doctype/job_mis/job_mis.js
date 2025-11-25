
frappe.ui.form.on('Job MIS', {
    refresh: function (frm) {
        if (frm.is_new()) { 
            
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_mis.job_mis.value_filter',
                async: false,
                callback: function(res) {
                    if (res.message) {
                        console.log(res.message);
                        var filter_value = res.message;
                        
                        frm.set_query('job_request_no',  function() {
                            return {
                                filters: {
                                    custom_workflow_state: 'Authorized',
                                    name: ['not in', filter_value]
                                }
                            };
                        });
                    }
                }
            });
        }
		     if (frm.doc.workflow_state == "Authorized") {
                console.log("workflow_state");
                frm.add_custom_button(__('Job Warehouse'), function () {
                    frappe.new_doc("Job Warehouse", {
                        "job_code_no_hub": frm.doc.job_code,
                        "job_warehouse_code": frm.doc.job_warehouse_code,
                        "address": frm.doc.primary_address,
                        "bill_address": frm.doc.bill_address,
                        "warehouse_address": frm.doc.store_address,
                        "store_address": frm.doc.store_address,
                        "store2_address": frm.doc.store2_address,
                        "job_profile": frm.doc.job_request_no,
                        "companyletter": frm.doc.companyletter,
                        "bussiness_unit": frm.doc.bussiness_unit,
                        "job_request_no": frm.doc.job_request_no,
                        "company_name": frm.doc.company_name
                        

                    });
                }, __('Job Warehouse'));
            }
            if (frm.doc.workflow_state == "Waiting For Approval") {
            console.log("workflow_state");
            frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_mis.job_mis.set_state',
            args: {
                    "docname": frm.doc.job_request_no,
                },
            callback: function (res) {
                if (res.message) {
                    console.log("succeed");
                }
            }
            });
        //      frappe.call({
        //      method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_mis.job_mis.set_permissions',
        //      callback: function(response) {
        //     if (response.message) {
               
        //     }
        //   }
        //  });
  
            }
        if (frm.doc.workflow_state == "Authorized") {
            console.log("workflow_state");
            frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_mis.job_mis.set_approved',
            args: {
                "docname": frm.doc.job_request_no,
              
            },
            callback: function (res) {
                if (res.message) {
                    console.log("succeed123");
                }
            }
        });
        }
         if (frm.doc.workflow_state == "Rejected") {
            console.log("workflow_state");
            frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_mis.job_mis.set_rejected',
            args: {
                "docname": frm.doc.job_request_no,
              
            },
            callback: function (res) {
                if (res.message) {
                    console.log("succeed12345");
                }
            }
        });
        }
    },
//     validate: function (frm) {
//        console.log("132342")
// var JobRequestNo = frm.doc.job_request_no;
// console.log(JobRequestNo);

// frappe.call({
//     method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_mis.job_mis.msg_print',
//     async: false,
//     callback: function (res) {
//         if (res.message) {
//             console.log(res.message);
//             var msg = res.message;
//             console.log(msg);
//             if (msg.includes(JobRequestNo)) {
//                 console.log("success123")
//                 frappe.msgprint('Job MIS Saved Successfully');
//             } else {
//                  console.log("error");
//                 frappe.msgprint('This document was not submitted because the job profile is in Draft state.');
//             }
//         }
//     }
// });


//    },



    before_save: function (frm) {
        

        var gstinField = frm.doc.gstin;
       
        if (gstinField && !isValidGSTIN(gstinField)) {
            console.log("123")
            frappe.msgprint(__("Invalid GSTIN number. Please enter a valid GSTIN."));
            frappe.validated = false;
        } 
           function isValidGSTIN(gstin) {
            var regex = /^[A-Za-z0-9]{15}$/;
            return regex.test(gstin);
           }
        function validatePAN(pan) {
   
        if (pan.length !== 10) {
            return false;
        }
    
        if (!/^[a-zA-Z0-9]+$/.test(pan)) {
            return false;
        }
        return true;
}


  var pan = frm.doc.pan_no;
if (validatePAN(pan)) {
   } else {
    
     frappe.throw(__("Invalid Pan number. Please enter a valid Pan."));
}

        
    },

	after_save: function (frm) {
    console.log("hi");
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_mis.job_mis.create_register',
            args: {
				"docname": frm.doc.job_request_no,
                "name":frm.doc.name,
                "code": frm.doc.job_code,
                "jobprofile": frm.doc.job_request_no,
                "date": frm.doc.month_date_year,
                "workorder": frm.doc.warehouse_number

               },
            callback: function (response) {
                if (response.message) {
                    console.log("success");
                }
            }
        })
    },
});





























// frappe.ui.form.on('Job MIS', {

//     after_save: function (frm) {
//         if (!frm.fields_dict['address_html']._button_added) {
//             console.log("opened");

//             frm.fields_dict['address_html'].$wrapper.append(
//                 `<button class="btn btn-default btn-xs" id="openAddress">Open Address</button>`
//             );

//             frm.fields_dict['address_html']._button_added = true;

//             frm.fields_dict['address_html'].$wrapper.on('click', '#openAddress', function () {
//                 frappe.new_doc('Address', {
				
// 				}, function (address_doc) {
// 					console.log("Address document created:", address_doc);
//                     let row = frm.add_child('links', {
//                         link_doctype: 'Address',
//                         link_name: address_doc.name,
					
//                     });

//                     frm.refresh_field('links');

//                     console.log("Address document created:", address_doc);
//                     console.log("Button Clicked!");
//                 });
//             });
//         }
//     }
// });

	// frappe.call({
		// 	method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_mis.job_mis.set_address',
		// 	args: {
		// 		docname: frm.doc.name
		// 	},
		// 	callback: function (res) {
		// 			if (res) {
						
		// 				frm.set_value("text", res.message[0].name);
		// 				frm.refresh_field("text")
		// 			}
					
					
		// 	},
		
// });
		// frappe.ui.form.on('Job MIS', {

			// after_save: function (frm) {
			// 	if (!frm.fields_dict['address_html']._button_added) {
			// 		console.log("opened");

			// 		frm.fields_dict['address_html'].$wrapper.append(
			// 			`<button class="btn btn-default btn-xs" id="openAddress">Open Address</button>`
			// 		);

			// 		frm.fields_dict['address_html']._button_added = true;

			// 		frm.fields_dict['address_html'].$wrapper.on('click', '#openAddress', function () {
			// 		 frappe.set_route('Form', 'Address');
			// 			frappe.call({
			// 				method: 'ect_infra_customizations.ect_infra_customizations.doctype.job_mis.job_mis.create_address',
			// 				args: {
			// 					"docname": frm.doc.name
			// 				},
			// 				callback: function (response) {
			// 					if (response.message) {
							
			// 					}
			// 				}
			// 			});

					
			// 			console.log("Button Clicked!");
			// 		});
			// 	}
			// },


			
			
		
	


