// // Copyright (c) 2024, tridots and contributors
// // For license information, please see license.txt

// frappe.ui.form.on('Cost Family Division', {
// refresh: function (frm) {
//         frm.set_query('cost_family_code_main', function () {
//         return {
//             filters: {
//                     workflow_state :"Authorized"
                    
//             }
//         };
//     });
//     frm.set_query('cost_family_division_name', function () {
//         return {
//             filters: {
//                 cost_family_code: frm.doc.family_code
                    
//             }
//         };
//     });

//     frm.set_query('cost_family_sub_division_name', function () {
//         return {
//             filters: {
//                 link: frm.doc.cost_family_division_name
                    
//             }
//         };
//     });

//     if (frm.doc.workflow_state == "Authorized") {
//     frappe.call({
//     method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_division.cost_family_division.cost_family_code_generate',
//     args: {
        
//             code: frm.doc.cost_family_code,
//             output: frm.doc.final_output,
//             types: frm.doc.cost_family_types,
//             },
//     callback: function (response) {
//         if (response.message) {
//             console.log("Success - approved_by updated");
//         }
//     }
// });  



// frappe.call({
//     method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_division.cost_family_division.update_approved_by',
//     args: {
        
//             list: frm.doc.cost_family_division_name,
//             owner: frm.doc.owner,
//             creation: frm.doc.creation,
//     },
//     callback: function (response) {
//         if (response.message) {
//             console.log("Success - approved_by updated");
//         }
//     }
// });
    
// }

//     if (frm.doc.workflow_state == "Waiting For Approval") {
//         console.log("workflow_state");
//         frappe.call({
//         method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_division.cost_family_division.set_state',
//         args: {
//             "docname": frm.doc.name,
            
//         },
//         callback: function (res) {
//             if (res.message) {
//                 console.log("succeed");
//             }
//         }
//         });
//     //          frappe.call({
//     //      method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_division.cost_family_division.set_permissions',
//     //      callback: function(response) {
//     //     if (response.message) {
            
//     //     }
//     //   }
//     //  });
//         }
//     if (frm.doc.workflow_state == "Authorized") {
//         console.log("workflow_state");
//         frappe.call({
//         method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_division.cost_family_division.set_approved',
//         args: {
//             "docname": frm.doc.name,
            
//         },
//         callback: function (res) {
//             if (res.message) {
//                 console.log("succeed123");
//             }
//         }
//     });
//     }
//     if (frm.doc.workflow_state == "Resent") {
//     console.log("workflow_state");
//     frappe.call({
//     method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_division.cost_family_division.set_Resent',
//     args: {
//         "docname": frm.doc.name,
        
//     },
//     callback: function (res) {
//         if (res.message) {
//             console.log("succeed123");
//         }
//     }
// });
// }
//         if (frm.doc.workflow_state == "Rejected") {
//         console.log("workflow_state");
//         frappe.call({
//         method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_division.cost_family_division.set_rejected',
//         args: {
//             "docname": frm.doc.name,
            
//         },
//         callback: function (res) {
//             if (res.message) {
//                 console.log("succeed12345");
//             }
//         }
//     });
//     }
// },
// cost_family_sub_division_name: function (frm) {
//     var value = frm.doc.cost_family_sub_division_name
//     frm.set_value('cost_family_code',value)
// },
// before_save: function (frm) {
//     var value1 = frm.doc.cost_family_code
//     var value2 = frm.doc.name_cost_family
//     var value3 = frm.doc.cost_family_division
//     var value4 = frm.doc.cost_family_sub_division
//     var Combine_value = value1 + ';' + value2 + ';' + value3 + ';' + value4
//     console.log(Combine_value)
//     frm.set_value('final_output', Combine_value)
// },
// after_save: function (frm) {
//     frappe.call({
//         method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_division.cost_family_division.cost_register',
//         args: {
//             "request": frm.doc.cost_family_request_no,
//             "createdon": frm.doc.owner,
//             "name": frm.doc.name,
//             "type": frm.doc.cost_family_type,
//             "code": frm.doc.family_code,
//             "status": frm.doc.cost_family_status,
//             "familycreator": frm.doc.cost_family_creator__name,
//             "output": frm.doc.final_output
            
//         },
//         callback: function (response) {
//             if (response.message) {
//                 console.log("success");
//             }
//         }
//     });
//         frappe.call({
//         method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_division.cost_family_division.update_created_by',
//         args: {
//             list: frm.doc.cost_family_division_name,
//             owner: frm.doc.owner,
//             creation: frm.doc.creation,
//         },
//         callback: function (response) {
//             if (response.message) {
//                 console.log("Success - created_by updated");
//             }
//         }
//     });
// }
// });


frappe.ui.form.on('Cost Family Division', {
	refresh: function (frm) {
		frm.set_df_property('cost_family_code_main','only_select',true)
		frm.set_query('cost_family_code_main', function () {
			return {
				filters: {
					workflow_state: "Authorized"
				}
			};
		});

		frm.set_query('cost_family_division_name', function () {
			return {
				filters: {
					cost_family_code: frm.doc.family_code
				}
			};
		});

		frm.set_query('cost_family_sub_division_name', function () {
			return {
				filters: {
					link: frm.doc.cost_family_division_name
				}
			};
		});

		if (frm.doc.workflow_state == "Authorized") {
			// frappe.call({
			// 	method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_division.cost_family_division.cost_family_code_generate',
			// 	args: {
			// 		code: frm.doc.cost_family_code,
			// 		output: frm.doc.final_output,
			// 		types: frm.doc.cost_family_types,
			// 	},
			// 	callback: function (response) {
			// 		if (response.message) {
			// 			console.log("Success - approved_by updated");
			// 		}
			// 	}
			// });

			frappe.call({
				method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_division.cost_family_division.update_approved_by',
				args: {
					list: frm.doc.cost_family_division_name,
					owner: frm.doc.owner,
					creation: frm.doc.creation,
				},
				callback: function (response) {
					if (response.message) {
						console.log("Success - approved_by updated");
					}
				}
			});
		}

		if (frm.doc.workflow_state == "Waiting For Approval") {
			console.log("workflow_state");
			frappe.call({
				method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_division.cost_family_division.set_state',
				args: {
					"finalcode": frm.doc.cost_family_code,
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
				method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_division.cost_family_division.set_approved',
				args: {
					"finalcode": frm.doc.cost_family_code,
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
				method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_division.cost_family_division.set_Resent',
				args: {
					"finalcode": frm.doc.cost_family_code,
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
				method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_division.cost_family_division.set_rejected',
				args: {
					"finalcode": frm.doc.cost_family_code,
				},
				callback: function (res) {
					if (res.message) {
						console.log("succeed12345");
					}
				}
			});
		}
	},
	cost_family_sub_division_name: function (frm) {
		var value = frm.doc.cost_family_sub_division_name
		frm.set_value('cost_family_code', value)
	},
	before_save: function (frm) {
		var value1 = frm.doc.cost_family_code
		var value2 = frm.doc.name_cost_family
		var value3 = frm.doc.cost_family_division
		var value4 = frm.doc.cost_family_sub_division
		var Combine_value = value1 + ';' + value2 + ';' + value3 + ';' + value4
		console.log(Combine_value)
		frm.set_value('final_output', Combine_value)
	},
	after_save: function (frm) {
		frappe.call({
			method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_division.cost_family_division.cost_register',
			args: {
				"request": frm.doc.cost_family_request_no,
				"createdon": frm.doc.owner,
				"name": frm.doc.name,
				"type": frm.doc.cost_family_type,
				"code": frm.doc.family_code,
				"status": frm.doc.cost_family_status,
				"familycreator": frm.doc.cost_family_creator__name,
                "output": frm.doc.final_output,
                "finalcode":frm.doc.cost_family_code
			},
			callback: function (response) {
				if (response.message) {
					console.log("success");
				}
			}
		});

		frappe.call({
			method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_division.cost_family_division.update_created_by',
			args: {
				list: frm.doc.cost_family_division_name,
				owner: frm.doc.owner,
				creation: frm.doc.creation,
			},
			callback: function (response) {
				if (response.message) {
					console.log("Success - created_by updated");
				}
			}
		});
	}
});
