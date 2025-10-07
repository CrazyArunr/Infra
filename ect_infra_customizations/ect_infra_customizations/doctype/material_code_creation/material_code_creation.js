// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.ControlLink.link_options = function (link) {
    if (link.df.fieldname == "material_category") {
        return [
            {
                html: '<span class="text-primary link-option">'
                    + '<i class="fa fa-plus" style="margin-right: 5px;"></i> '
                    + __("Create New Material Group Category")
                    + "</span>",
                label: __("Create New Material Group Category"),
                value: "custom__link_option",
                action: () => {
                    frappe.new_doc("Material Group Category", {
                        "group_code":link.frm.doc.material_group
                    })
                }
            }
        ];
    }
    if (link.df.fieldname == "class_01_des") {
        return [
            {
                html: '<span class="text-primary link-option">'
                    + '<i class="fa fa-plus" style="margin-right: 5px;"></i> '
                    + __("Create New Material Class I")
                    + "</span>",
                label: __("Create New Material Class I"),
                value: "custom__link_option",
                action: () => {
                    frappe.new_doc("Material Class I", {
                        "material_category_code":link.frm.doc.material_category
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
                    + __("Create New Material Class II")
                    + "</span>",
                label: __("Create New Material Class II"),
                value: "custom__link_option",
                action: () => {
                    frappe.new_doc("Material Class II", {
                        "material_class_i":link.frm.doc.class_01_des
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
                    + __("Create New Material Class III")
                    + "</span>",
                label: __("Create New Material Class III"),
                value: "custom__link_option",
                action: () => {
                    frappe.new_doc("Material Class III", {
                        "material_class_ii":link.frm.doc.class02_des
                    })
                }
            }
        ];
    }
   if (link.df.fieldname == "class04_des") {
    return [
        {
            html: '<span class="text-primary link-option">'
                + '<i class="fa fa-plus" style="margin-right: 5px;"></i> '
                + __("Create New Material Class IV")
                + "</span>",
            label: __("Create New Material Class IV"),
            value: "custom__link_option",
            action: () => {
                console.log(link.frm.doc.class_03_des);
                frappe.new_doc("Material Class IV", {
                    "material_class_iii": link.frm.doc.class_03_des
                });
            }
        }
    ];
}

     if (link.df.fieldname == "class05_des") {
        return [
            {
                html: '<span class="text-primary link-option">'
                    + '<i class="fa fa-plus" style="margin-right: 5px;"></i> '
                    + __("Create New Material Class V")
                    + "</span>",
                label: __("Create New Material Class V"),
                value: "custom__link_option",
                action: () => {
                    frappe.new_doc("Material Class V", {
                        "material_class_iv":link.frm.doc.class04_des
                    })
                }
            }
        ];
     }
    if (link.df.fieldname == "class06_des") {
        return [
            {
                html: '<span class="text-primary link-option">'
                    + '<i class="fa fa-plus" style="margin-right: 5px;"></i> '
                    + __("Create New Material Class VI")
                    + "</span>",
                label: __("Create New Material Class VI"),
                value: "custom__link_option",
                action: () => {
                    frappe.new_doc("Material Class VI", {
                        "material_class_v":link.frm.doc.class05_des
                    })
                }
            }
        ];
    }
}

frappe.ui.form.on('Material Code Creation', {
    refresh: function (frm) {

        $('head').append('<style>[data-fieldname="material_category"] li:nth-last-child(3) {display:none !important}</style>')
        $('head').append('<style>[data-fieldname="class_01_des"] li:nth-last-child(3) {display:none !important}</style>')
		$('head').append('<style>[data-fieldname="class02_des"] li:nth-last-child(3) {display:none !important}</style>')
        $('head').append('<style>[data-fieldname="class_03_des"] li:nth-last-child(3) {display:none !important}</style>')
        $('head').append('<style>[data-fieldname="class04_des"] li:nth-last-child(3) {display:none !important}</style>')
        $('head').append('<style>[data-fieldname="class05_des"] li:nth-last-child(3) {display:none !important}</style>')
        $('head').append('<style>[data-fieldname="class06_des"] li:nth-last-child(3) {display:none !important}</style>')

        // $('head').append('<style>[id="awesomplete_list_1"] li:nth-last-child(3) {display:none !important}</style>')
        // $('head').append('<style>[id="awesomplete_list_2"] li:nth-last-child(3) {display:none !important}</style>')
        // $('head').append('<style>[id="awesomplete_list_3"] li:nth-last-child(3) {display:none !important}</style>')
        // $('head').append('<style>[id="awesomplete_list_4"] li:nth-last-child(3) {display:none !important}</style>')
        // $('head').append('<style>[id="awesomplete_list_5"] li:nth-last-child(3) {display:none !important}</style>')
        // $('head').append('<style>[id="awesomplete_list_6"] li:nth-last-child(3) {display:none !important}</style>')
        // $('head').append('<style>[id="awesomplete_list_7"] li:nth-last-child(3) {display:none !important}</style>')
        // $('head').append('<style>[id="awesomplete_list_8"] li:nth-last-child(3) {display:none !important}</style>')
		
        
        
        
		// $('head').append('<style>[data-fieldname="class_01_des"] .siblings("ul") li:nth-last-child(3) {display:none !important}</style>')
		// $('[title="Create a new Material Class I"]').parents('li').css({"display":"none !important"})
        frm.set_query('material_category', () => {
            return {
                filters: {
                    group_code: frm.doc.material_group,
                }
            };
        });
         frm.set_query('class_01_des', () => {
            return {
                filters: {
                   material_category_code: frm.doc.material_category,
                }
            };
        });
        // frm.set_query('class_01', () => {
        //     return {
        //         filters: {
        //             material_category_code: frm.doc.material_category,
        //         }
        //     };
        // });
        frm.set_query('class02_des', () => {
            return {
                filters: {
                    material_class_i:frm.doc.class_01_des
                }
            }
        })
        // frm.set_query('class_02', () => {
        //     return {
        //         filters: {
        //             material_class_i: frm.doc.class_01,
        //         }
        //     };
            
        // });
        frm.set_query('class_03_des', () => {
            return {
                filters: {
                    material_class_ii: frm.doc.class02_des,
                }
            }
        });
        frm.set_query('class04_des', () => {
            return {
                filters: {
                    material_class_iii: frm.doc.class_03_des,
                }
            }
        });
        frm.set_query('class05_des', () => {
            return {
                filters: {
                   material_class_iv: frm.doc.class04_des,
                }
            }
        });
        frm.set_query('class06_des', () => {
            return {
                filters: {
                   material_class_v: frm.doc.class05_des,
                }
            }
        });
       
        frm.add_custom_button(__('Concatenate Fields'), function () {
            if (frm.doc.material_group && frm.doc.material_category && frm.doc.class_01_des && frm.doc.class02_des && frm.doc.class_03_des) {
                
                var category = frm.doc.material_category_description ? frm.doc.material_category_description + ';' : '';
                var group = frm.doc.material_group_description ? frm.doc.material_group_description + ';' : '';
                var class1des = frm.doc.class_i_des ? frm.doc.class_i_des + ';' : '';
                var class01 = frm.doc.class_01 ? frm.doc.class_01 + ';' : '';
                var class02 = frm.doc.class_ii_des ? frm.doc.class_ii_des + ';' : '';
                var class02des = frm.doc.class02 ? frm.doc.class02 + ';' : '';
                var class03 = frm.doc.class_iii_des ? frm.doc.class_iii_des + ';' : '';
                var class03des = frm.doc.class03 ? frm.doc.class03 + ';' : '';
                var class04 = frm.doc.class4des ? frm.doc.class4des + ';' : '';
                var class04des = frm.doc.class_04 ? frm.doc.class_04 + ';' : '';
                var class05 = frm.doc.classv_des ? frm.doc.classv_des + ';' : '';
                var class05des = frm.doc.class_05 ? frm.doc.class_05 + ';' : '';
                var class06 = frm.doc.classvi_des ? frm.doc.classvi_des + ';' : '';
                var class06des = frm.doc.class_06 ? frm.doc.class_06+ ';' : '';
                var classunit = frm.doc.class_07_unit ? frm.doc.class_07_unit + ';' : '';
                var class07 = frm.doc.unit_short_form ? frm.doc.unit_short_form + ';' : '';
    
                var combined = category + group + class1des + class01 + class02 + class02des + class03 + class03des + class04 + class04des + class05 + class05des + class06 + class06des + classunit + class07;
                console.log(combined); 
                
                frm.set_value('material_name', combined)
                frm.refresh_field('material_name');
            }
            else {
                frappe.throw(__('Please fill all the required fields before concatenating.'));
            }
        });


        // if (!frm.doc.__unsaved) {
        //     frm.add_custom_button(__('Create Material'), function () {
        //         frappe.new_doc("Item", {
        //             "custom_material_status":frm.doc.material_status
        //         });
        //     });
        // }
        if (frm.doc.workflow_state == "Rejected") {
            console.log("custom_workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.material_code_creation.material_code_creation.set_Reject',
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
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.material_code_creation.material_code_creation.set_State',
                args: {
                    "docname": frm.doc.name,
                },
                callback: function (res) {
                    if (res.message) {
                    
                    }
                }
            });
        }
        
        if (frm.doc.workflow_state == "Waiting For Approval") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.material_code_creation.material_code_creation.set_State',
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
            frm.remove_custom_button('Concatenate Fields');
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.material_code_creation.material_code_creation.set_Approved',
                args: {
                    "docname": frm.doc.name,
                },
                callback: function (res) {
                    if (res.message) {
                       
                    }
                }
            });
           if (frm.doc.material_group_category_class === "1") {
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.material_code_creation.material_code_creation.create_fixed_asset',
                args: {
                    "name": frm.doc.name,
                    "hsn": frm.doc.gst_hsn_code,
                    "assetcat": frm.doc.asset_category,
                    "naming": frm.doc.asset_naming_series,
                    "final_output": frm.doc.final_output,
                    "uom":frm.doc.class_07_unit,
                },
                callback: function (response) {
                    if (response.message) {
                        console.log("success");
                    }
                }
            });
        } else {
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.material_code_creation.material_code_creation.create_item',
                args: {
                    "name": frm.doc.name,
                    "hsn": frm.doc.gst_hsn_code,
                    "final_output": frm.doc.final_output,
                    "final_output": frm.doc.final_output,
                    "uom":frm.doc.class_07_unit,
                    
                },
                callback: function (response) {
                    if (response.message) {
                        console.log("success");
                    }
                }
            });
        }

        }

    },

    after_save: function (frm) {
    frm.call({
        method: 'ect_infra_customizations.ect_infra_customizations.doctype.material_code_creation.material_code_creation.create_register',
        args: {
            "docname": frm.doc.name,
            "creator": frm.doc.owner
        },
        callback: function (response) {
            console.log("response", response);
            if (response.message) {
                console.log("success");
              
            }
        }
    });
    var name = frm.doc.name
var category = frm.doc.material_category_description ? frm.doc.material_category_description + ';' : '';
var group = frm.doc.material_group_description ? frm.doc.material_group_description + ';' : '';
var class1des = frm.doc.class_i_des ? frm.doc.class_i_des + ';' : '';
var class01 = frm.doc.class_01 ? frm.doc.class_01 + ';' : '';
var class02 = frm.doc.class_ii_des ? frm.doc.class_ii_des + ';' : '';
var class02des = frm.doc.class02 ? frm.doc.class02 + ';' : '';
var class03 = frm.doc.class_iii_des ? frm.doc.class_iii_des + ';' : '';
var class03des = frm.doc.class03 ? frm.doc.class03 + ';' : '';
var class04 = frm.doc.class4des ? frm.doc.class4des + ';' : '';
var class04des = frm.doc.class_04 ? frm.doc.class_04 + ';' : '';
var class05 = frm.doc.classv_des ? frm.doc.classv_des + ';' : '';
var class05des = frm.doc.class_05 ? frm.doc.class_05 + ';' : '';
var class06 = frm.doc.classvi_des ? frm.doc.classvi_des + ';' : '';
var class06des = frm.doc.class_06 ? frm.doc.class_06+ ';' : '';
var classunit = frm.doc.class_07_unit ? frm.doc.class_07_unit + ';' : '';
var class07 = frm.doc.unit_short_form ? frm.doc.unit_short_form + ';' : '';
var combined = name+";"+category + group + class1des + class01 + class02 + class02des + class03 + class03des + class04 + class04des + class05 + class05des + class06 + class06des + classunit + class07;

    frm.set_value("final_output", combined)
    // var material_name = frm.doc.material_name;
    // var name = frm.doc.name;
    // var output = name+ ';' +  material_name 
    // frm.set_value("final_output", output)
    frm.set_value("material_code_generate" , name)
    frm.save()


},
from_price:function(frm){
    if(frm.doc.workflow_state == "Authorized"){
        frappe.call({
            doc:frm.doc,
            method:'price_update',
            callback:function(r){
                console.log(r)
               var current_value=r.message[1]
               var starting_value=r.message[0]
               var old_amount=r.message[2]
              
                if(current_value <= starting_value){
                    frm.set_value("from_price",old_amount)
                    frappe.throw(`From Price ${current_value} should be greater than ${starting_value}`)
                }
                    
            }
        })
    }
},
last_price:function(frm){
    if(frm.doc.workflow_state == "Authorized"){
        frappe.call({
            doc:frm.doc,
            method:'price_update_last_price',
            callback:function(r){
                console.log(r)
               var current_value=r.message[1]
               var starting_value=r.message[0]
               var old_amount=r.message[2]
               
                if(current_value >= starting_value){
                    frm.set_value("last_price",old_amount)
                    frappe.throw(`Last Price ${current_value} should be lesser than ${starting_value}`)
                }
                    
            }
        })
    }
}
});

