// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('Cost Family', {
    refresh: function (frm) {
   
        // frm.set_df_property('name', 'visibility', 'hidden');
         frm.set_df_property('name', 'read_only', 1);
    
     	

        if (frm.doc.workflow_state == "Waiting For Approval") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family.cost_family.set_state',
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
        if (frm.doc.workflow_state == "Authorized") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family.cost_family.set_approved',
                args: {
                    "docname": frm.doc.name,
              
                },
                callback: function (res) {
                    if (res.message) {
                        console.log("succeed123");
                    }
                }
            });
            // frappe.call({
            //     method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family.cost_family.update_approved_by',
            //     args: {
          
            //         list: frm.doc.cost_family_name,
            //         owner: frm.doc.owner,
            //         creation: frm.doc.creation,
            //     },
            //     callback: function (response) {
            //         if (response.message) {
            //             console.log("Success - approved_by updated");
            //         }
            //     }
            // });
            frm.add_custom_button(__('Cost Family Division'), function () {
                frappe.new_doc("Cost Family Division", {
                    "cost_family_request_no": frm.doc.name,
                    "cost_family_code_main":frm.doc.name

                });
            }, __('Create'));
        }
        if (frm.doc.workflow_state == "Rejected") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family.cost_family.set_rejected',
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
    after_save: function (frm) {
       var creator = frm.doc.owner;
        frm.set_value('created_by',creator)
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family.cost_family.cost_register',
            args: {
                "docname": frm.doc.name,
                "createdon": frm.doc.owner,
            },
            callback: function (response) {
                if (response.message) {
                 
                }
            }
        });

        // frappe.call({
        //     method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family.cost_family.update_created_by',
        //     args: {
        //         list: frm.doc.cost_family_name,
        //         owner: frm.doc.owner,
        //         creation: frm.doc.creation,
        //     },
        //     callback: function (response) {
        //         if (response.message) {
        //             console.log("Success - created_by updated");
        //         }
        //     }
        // });
        
//     },
  
//    before_save: function (frm) {
    frappe.call({
        method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family.cost_family.get_familycount',
        async: false,
        callback: function (res) {
            if (res.message) {
                var value = res.message;
                console.log(value);
                var result = parseInt(value, 16);
                var formattedResult = result.toString(16).toUpperCase().padStart(3, '0');
                frm.set_value('cost_family_number', formattedResult);
                console.log(formattedResult);
                frm.save()
            } else {
                console.error('Failed to retrieve serial number.');
                frm.set_value('cost_family_number', "001");
            }
        }
    });

    var defaultValue = frm.doc.default_value || ''; 
    var number = frm.doc.cost_family_number || ''; 
    var combineValue = defaultValue + number;
    frm.set_value('cost_family_code', combineValue);
}

     

});
