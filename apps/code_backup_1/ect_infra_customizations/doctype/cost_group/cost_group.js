// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt
frappe.ui.form.ControlLink.link_options = function (link) { 
    if (link.df.fieldname == "work_sub_category_ii") {
        return [
            {
                html: '<span class="text-primary link-option">'
                    + '<i class="fa fa-plus" style="margin-right: 5px;"></i> '
                    + __("Create New Work Sub Category II")
                    + "</span>",
                label: __("Create New Work Sub Category II"),
                value: "custom__link_option",
                action: () => {
                    frappe.new_doc("Work Sub Category II", {
                        "work_sub_category_i":link.frm.doc.work_sub_category
                    })
                }
            }
        ];
    }
    if (link.df.fieldname == "work_sub_category_iii") {
        return [
            {
                html: '<span class="text-primary link-option">'
                    + '<i class="fa fa-plus" style="margin-right: 5px;"></i> '
                    + __("Create New Work Sub Category III")
                    + "</span>",
                label: __("Create New Work Sub Category III"),
                value: "custom__link_option",
                action: () => {
                    frappe.new_doc("Work Sub Category III", {
                        "work_sub_category_ii": link.frm.doc.work_sub_category_ii
                    })
                }
            }
        ];
    }
}

frappe.ui.form.on('Cost Group', {
    refresh: function (frm) {
        $('head').append('<style>[data-fieldname="work_sub_category_ii"] li:nth-last-child(3) {display:none !important}</style>')
        $('head').append('<style>[data-fieldname="work_sub_category_iii"] li:nth-last-child(3) {display:none !important}</style>')

    		frm.set_query('work_sub_category_ii', function () {
			return {
				filters: {
					work_sub_category_i: frm.doc.work_sub_category
        }
    };
            });
        frm.set_query('work_sub_category_iii', function () {
			return {
				filters: {
					work_sub_category_ii: frm.doc.work_sub_category_ii

        }
    };
   });
		

		frm.add_custom_button(__('Concatenate Fields'), function () {
			var input = frm.doc.unit_code;
            console.log(input);
            var output = input.slice(-2)
            console.log(output)
		
			var field1 = frm.doc.work_sub_category_i
			var field2 = frm.doc.work_sub_category_ii
			var field3 = frm.doc.work_sub_category_iii
			var field4 = output

			var combine_field =  field3 + '-' + field4 ;
			console.log(combine_field)

			frm.set_value('cost_group_code', combine_field);
		
		

			var value1 = frm.doc.working_sub_category_default
			var value2 = frm.doc.working_sub_category_default_ii
			var value3 = frm.doc.working_sub_category_default_iii
			var combine_value = value1 + ';' + value2 + ';' + value3
			console.log(combine_value)
			frm.set_value('cost_group_name', combine_value);


			var output = combine_field + '-' + combine_value;
			console.log(output)
            frm.set_value('final_output', output);
		})

         if (frm.doc.workflow_state == "Waiting For Approval") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_group.cost_group.set_state',
                args: {
                    "output":frm.doc.cost_group_code
              
                },
                callback: function (res) {
                    if (res.message) {
                        console.log("succeed");
                    }
                }
            });
        //      frappe.call({
        //      method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_group.cost_group.set_permissions',
        //      callback: function(response) {
        //     if (response.message) {
               
        //     }
        //   }
        //  });
         }
        
        
        if (frm.doc.workflow_state == "Authorized") {
            frm.remove_custom_button('Concatenate Fields')
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_group.cost_group.set_approved',
                args: {
                  
                   "output":frm.doc.cost_group_code
              
                },
                callback: function (res) {
                    if (res.message) {
                        console.log("succeed123");
                    }
                }
            });
      
        }
                if (frm.doc.workflow_state == "Resent") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_group.cost_group.set_Resent',
                args: {
                   "output":frm.doc.cost_group_code
                 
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
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_group.cost_group.set_rejected',
                args: {
                   "output":frm.doc.cost_group_code
              
                },
                callback: function (res) {
                    if (res.message) {
                        console.log("succeed12345");
                    }
                }
            });
        }
        console.log("123");
      
   
        var input = frm.doc.unit_code;
        console.log(input);
        var output = input.slice(-2)
        console.log(output)
        // lastOneDigits = input.slice(-1);
        // console.log(lastOneDigits);
        frm.add_custom_button(__('Concatenate Fields'), function () {
          
            
            var field1Value = frm.doc.cost_type_code || '';
            var field2Value = frm.doc.working_type_code || '';
            var field3Value = frm.doc.working_category_code || '';
            var field4Value = frm.doc.work_name_alphabetic || '';
            var field5Value = frm.doc.value1 || '';
            var field6Value = frm.doc.work || '';
            var field7Value = frm.doc.category_ii_alphabetic || '';
            var field8Value = frm.doc.category_iii_alphabetic || '';
            var field9Value = output;
            var concatenatedValue = field1Value + field2Value + field3Value + field4Value + field5Value + '-' + field7Value + field6Value + '-' + field8Value + field6Value + field9Value;
            console.log(concatenatedValue);
            
            frm.set_value('cost_package_no_generate', concatenatedValue);

            var category1 = frm.doc.works_name_main || '';
            var category2 = frm.doc.work_sub_category_i || '';
            var category3 = frm.doc.work_sub_category_ii || '';
            var category4 = frm.doc.work_sub_category_iii || '';
             
            var values1 = category1 + '-' + category2 + '-' + category3 + '-' + category4;
            console.log(values1);
            frm.set_value('cost_package_name', values1);

            var Finaloutput = concatenatedValue + '-' + values1;
            console.log(Finaloutput);
            frm.set_value('final_output', Finaloutput);
        });
    },

	after_save: function (frm) {
		frappe.call({
		method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_group.cost_group.cost_register',
			args: {
				
				"createdon": frm.doc.owner,
				"output":frm.doc.cost_group_code
            },
             callback: function (response) {
            if (response.message) {
                console.log("success");

              
               
            }
        }
		})
    },
    });

// 	on_submit: function (frm) {
// 		frappe.call({
// 			method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_group.cost_group.generate_serial_number',
// 			callback: function (res) {
// 				if (res.message) {
// 					console.log(res.message);
// 					var serial_value2 = res.message.working_sub_category_value_ii;
// 					console.log(serial_value2);
// 					if (serial_value2) {
// 						var result = parseInt(serial_value2) + 1 || "001";
// 						var formattedResult = result.toString(16).toUpperCase().padStart(3, '0');
// 						frm.set_value('working_sub_category_value_ii', formattedResult);
// 					}
// 				}
// 			}
// 		});
// 		frappe.call({
//     method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_group.cost_group.generate_serial_number',
// 			callback: function (res) {
// 		    console.log("hii")
//         if (res.message) {
//             console.log(res.message);
//             var serial_number = res.message.working_sub_category_value_i;
//             console.log(serial_number);
// 			if (serial_number) {
// 				 console.log("hii123")
//                 // var set_number = parseInt(serial_number) + 1 || "100";
// 				var startingValue = parseInt(serial_number || "100", 10) + 1;
				
//                 console.log(startingValue);
//                 frm.set_value('working_sub_category_value_i', startingValue);
//             }
//         }
//     }
// });

// }
