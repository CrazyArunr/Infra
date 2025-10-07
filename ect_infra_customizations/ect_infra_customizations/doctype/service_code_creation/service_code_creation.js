// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt
var globalVariable = 1; // Initialize globalVariable to 1
frappe.ui.form.ControlLink.link_options = function (link) {
    if (link.df.fieldname == "nature_of_work") {
        return [
            {
                html: '<span class="text-primary link-option">'
                    + '<i class="fa fa-plus" style="margin-right: 5px;"></i> '
                    + __("Create New Nature Of Work")
                    + "</span>",
                label: __("Create New Nature of Work"),
                value: "custom__link_option",
                action: () => {
                    frappe.new_doc("Nature Of Work", {
                        "service_group": link.frm.doc.service_group
                    })
                }
            }
        ];
    }
    if (link.df.fieldname == "class01_des") {
        return [
            {
                html: '<span class="text-primary link-option">'
                    + '<i class="fa fa-plus" style="margin-right: 5px;"></i> '
                    + __("Create New Service Code Class 01 Des")
                    + "</span>",
                label: __("Create New Service Code Class 01 Des"),
                value: "custom__link_option",
                action: () => {
                    frappe.new_doc("Service Code Class 01 Des", {
                        "nature_of_work": link.frm.doc.nature_of_work
                    })
                }
            }
        ];
    }
    if (link.df.fieldname == "class02_des") {
        return [
            {
                html: '<span class="text-primary link-option">'
                    + '<i class="fa fa-plus" style="margin-right: 5px;"></i> '
                    + __("Create New Service Code Class 02 Des")
                    + "</span>",
                label: __("Create New Service Code Class 02 Des"),
                value: "custom__link_option",
                action: () => {
                    frappe.new_doc("Service Code Class 02 Des", {
                        "service_code_class_01_des": link.frm.doc.class01_des
                    })
                }
            }
        ];
    }
     if (link.df.fieldname == "class_03_des") {
        return [
            {
                html: '<span class="text-primary link-option">'
                    + '<i class="fa fa-plus" style="margin-right: 5px;"></i> '
                    + __("Create New Service Code Class 03 Des")
                    + "</span>",
                label: __("Create New Service Code Class 03 Des"),
                value: "custom__link_option",
                action: () => {
                    frappe.new_doc("Service Code Class 03 Des", {
                        "service_code_class_02_des": link.frm.doc.class02_des
                    })
                }
            }
        ];
    }
}
frappe.ui.form.on('Service Code Creation', {
    class02_des: function (frm) {
        if (frm.doc.class02_des) {
            frm.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.service_code_creation.service_code_creation.class02',
                args: {
                    class02: frm.doc.class02_des
                },
                callback: function (res) {
                    console.log(res.message)
                    frm.set_value("class_02", res.message)
                    
                }
            })
        }
    },



    unit: function (frm) {
        frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.service_code_creation.service_code_creation.calNumber',
            args: {
                "classi": frm.doc.class_01,
                "classii": frm.doc.class_02,
                "classiii": frm.doc.class_03,
                "unit": frm.doc.unit
            },
            callback: function (res) {
                if (res.message) {
                    var value = res.message
                    console.log(value)
                    frm.set_value("number", value);
                  
                }
                
            }
        });
    },
    additional_detail: function (frm) {
        if (frm.doc.additional_detail) {
            frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.service_code_creation.service_code_creation.setNumber',
            args: {
                
                "number": frm.doc.number
            },
            callback: function (res) {
                if (res.message) {
                    var value = res.message
                    console.log(value)
                    frm.set_value("alphabet", value);
                  
                }
                
            }
        }); 
        }
      
    },
    
    // class02_des: function (frm) {
        
    // },

    refresh: function (frm) {
        $('head').append('<style>[data-fieldname="nature_of_work"] li:nth-last-child(3) {display:none !important}</style>')
        $('head').append('<style>[data-fieldname="class01_des"] li:nth-last-child(3) {display:none !important}</style>')
		$('head').append('<style>[data-fieldname="class02_des"] li:nth-last-child(3) {display:none !important}</style>')
        $('head').append('<style>[data-fieldname="class_03_des"] li:nth-last-child(3) {display:none !important}</style>')
        
        // $('[data-fieldname="class01_des"]').siblings('ul').append('<style>li:nth-last-child(3) {display:none !important}</style>')
        // $('[data-fieldname="class02_des"]').siblings('ul').append('<style>li:nth-last-child(3) {display:none !important}</style>')
        // $('[data-fieldname="class_03_des"]').siblings('ul').append('<style>li:nth-last-child(3) {display:none !important}</style>')
        // $('head').append('<style>[data-fieldname="class01_des"].siblings() ul li:nth-last-child(3) {display:none !important}</style>')
        // $('head').append('<style>[data-fieldname="class02_des"].siblings() ul li:nth-last-child(3) {display:none !important}</style>')
        // $('head').append('<style>[data-fieldname="class_03_des"].siblings() ul li:nth-last-child(3) {display:none !important}</style>')
        // $('head').append('<style>[data-fieldname="class04_des"].siblings() ul li:nth-last-child(3) {display:none !important}</style>')
        // $('head').append('<style>[data-fieldname="class01_des"].siblings() ul li:nth-last-child(3) {display:none !important}</style>')
        // $('head').append('<style>[id="awesomplete_list_6"] li:nth-last-child(3) {display:none !important}</style>')
        // $('head').append('<style>[id="awesomplete_list_7"] li:nth-last-child(3) {display:none !important}</style>')
        // $('head').append('<style>[id="awesomplete_list_8"] li:nth-last-child(3) {display:none !important}</style>')
        // $('head').append('<style>[id="awesomplete_list_9"] li:nth-last-child(3) {display:none !important}</style>')
        frm.set_query('nature_of_work', () => {
            return {
                filters: {
                        service_group: frm.doc.service_group,
                }
            }
         });

         frm.set_query('class01_des', () => {
            return {
                filters: {
                        nature_of_work: frm.doc.nature_of_work,
                }
            }
         });
        frm.set_query('class02_des', () => {
            return {
                filters: {
                        service_code_class_01_des: frm.doc.class01_des,
                }
            }
        });
        frm.set_query('class_03_des', () => {
            return {
                filters: {
                       service_code_class_02_des: frm.doc.class02_des,
                }
            }
        });







       
        frm.add_custom_button("Concatenate", function () {
            if (frm.doc.class01_des && frm.doc.class02_des && frm.doc.class_03_des && frm.doc.unit && frm.doc.additional_detail) {
                
                var service_group = frm.doc.service_group ? frm.doc.service_group +';':'';
                var service_group_code = frm.doc.service_group_code ? frm.doc.service_group_code + ';' : '';
                var nature_group = frm.doc.nature_of_work ? frm.doc.nature_of_work + ';' : '';
                var nature_code = frm.doc.nature_of__work_code ? frm.doc.nature_of__work_code + ';' : '';
                var classi = frm.doc.class_01 ? frm.doc.class_01 + ';' : '';
                var classides = frm.doc.class_i_des ? frm.doc.class_i_des +';' :'';
                var classii = frm.doc.class_02 ?  frm.doc.class_02 +';':'';
                var classiides = frm.doc.class_ii_des ? frm.doc.class_ii_des +';':'';
                var classiii = frm.doc.class_03 ? frm.doc.class_03 +';':'';
                var classiiides = frm.doc.class_iii_des ? frm.doc.class_iii_des + ';': '';
                var addtional = frm.doc.custom_additional_detail_des ? frm.doc.custom_additional_detail_des + ';':''
                var unit = frm.doc.unit ? frm.doc.unit + ';' : '';
                var short_form = frm.doc.short_form ? frm.doc.short_form + ';' : '';
   
                var combine = service_group_code  + nature_code  + classides + classi   + classiides + classii + classiiides + classiii + unit + short_form + addtional
                console.log(combine);
                frm.set_value("work_name", combine);

                var service_group1 = frm.doc.service_group;
                var nature_group1 = frm.doc.nature_of_work;
                var num1 = frm.doc.number; 
                console.log(num1)
                var alpha = frm.doc.alphabet;
                console.log(alpha)
                var concatenate = service_group1 + nature_group1 + alpha
                console.log(concatenate)
                frm.set_value("service_code_generate", concatenate)
                var classidesi = frm.doc.class_i_des ? frm.doc.class_i_des +':' :'';
                var classi1 = frm.doc.class_01 ? frm.doc.class_01 + ';' : '';
                var classiidesii = frm.doc.class_ii_des ? frm.doc.class_ii_des + ':' : '';
                var classii2 = frm.doc.class_02 ? frm.doc.class_02 + ';' : '';
                var classiiidesiii = frm.doc.class_iii_des ? frm.doc.class_iii_des + ':' : '';
                var classiii3 = frm.doc.class_03 ? frm.doc.class_03 + ';' : '';
                var unit1 = frm.doc.unit ? frm.doc.unit + ':' : '';
                var short_form1 = frm.doc.short_form ? frm.doc.short_form + ';' : '';
                var addtional = frm.doc.custom_additional_detail_des ? frm.doc.custom_additional_detail_des + ';':''
                var  combined = classidesi+ classi1+ classiidesii+ classii2+ classiiidesiii+ classiii3 + unit1 + short_form1 + addtional
                var output = concatenate+ ';' + "\n" + combined
                console.log(output)
                frm.set_value("final_output", output);
                frm.refresh_field("final_output")
            
            }
            else {
                frappe.throw("Please fill the required fields");
            }

    });
            
    



       if (frm.doc.workflow_state == "Rejected") {
            console.log("custom_workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.service_code_creation.service_code_creation.set_Reject',
                args: {
                    "code": frm.doc.service_code_generate,
              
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
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.service_code_creation.service_code_creation.set_State',
                args: {
                    "code": frm.doc.service_code_generate,
                },
                callback: function (res) {
                    if (res.message) {
                    
                    }
                }
            });
        }
        if (frm.doc.workflow_state == "Authorized") {
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.service_code_creation.service_code_creation.set_Approved',
                args: {
                    "code": frm.doc.service_code_generate,
                },
                callback: function (res) {
                    if (res.message) {
                       console.log("successdsdsdf");
                    }
                }
            });
          frappe.call({
            method: 'ect_infra_customizations.ect_infra_customizations.doctype.service_code_creation.service_code_creation.create_item',
            args: {
                "name": frm.doc.name,
                "hsn": frm.doc.gst_hsn_code,
                "final_output": frm.doc.final_output,
                "uom":frm.doc.unit
               },
            callback: function (response) {
                if (response.message) {
                    console.log("success");
                }
            }
        })



        }
        if (frm.doc.workflow_state == "Waiting For Approval") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.service_code_creation.service_code_creation.set_State',
                args: {
                    "code": frm.doc.service_code_generate,
                },
                callback: function (res) {
                    if (res.message) {
                    console.log("success1223");
                    }
                }
            });
        }
    },
after_save: function (frm) {
    frm.call({
        method: 'ect_infra_customizations.ect_infra_customizations.doctype.service_code_creation.service_code_creation.create_register',
        args: {
            "code": frm.doc.service_code_generate,
            "creator": frm.doc.owner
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

	

