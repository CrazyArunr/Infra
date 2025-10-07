// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('Cost Family Code Generate', {
	refresh: function (frm) {
		frm.set_query('cost_family_division', function () {
			return {
				filters: {
					cost_family_code: frm.doc.cost_family
                      
				}
			};
		});

		frm.set_query('cost_family_sub_division', function () {
			return {
				filters: {
					link: frm.doc.cost_family_division
                      
				}
			};
		});

	},
	before_save: function (frm) {
		var value1 = frm.doc.cost_family_code
		var value2 = frm.doc.cost_family
		var value3 = frm.doc.cost_family_division
		var value4 = frm.doc.cost_family_sub_division
		var Combine_value = value1 + ';' + value2 + ';' + value3 + ';' + value4
		console.log(Combine_value)
	}
	
    // before_save: function (frm) {
    //     frappe.call({
    //         method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_code_generate.cost_family_code_generate.value_filter',
    //         async: false,
    //         callback: function (res) {
    //             if (res.message) {
    //                 console.log(res.message);
    //                 var filter_value = res.message;
    //                 console.log(filter_value);

    //                 var division_name = frm.doc.cost_family_division;
    //                 console.log(division_name);

	// 				if (filter_value == division_name) {
	// 					  console.log("123");
	// 					var code = "001";	
	// 					console.log(code)
    //                     frm.set_value('code', code);
    //                 } else {
                        
    //                 }
    //             }
    //         }
    //     });
	// },
	// after_save:function
});

 



