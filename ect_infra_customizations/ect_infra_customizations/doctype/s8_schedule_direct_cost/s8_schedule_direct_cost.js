// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('S8 Schedule Direct Cost', {
	refresh: function(frm) {
    	frm.set_query("job", function() {
        return {
            filters: {
                "status": "Authorized",
                "status_mis": "Authorized",
                "status_warehouse": "Authorized",
            }
        };
    }); 
	},
	achieved: function (frm) {
		console.log("plan")
		frappe.call({
			method: 'ect_infra_customizations.ect_infra_customizations.doctype.s8_schedule_direct_cost.s8_schedule_direct_cost.get_previous_value',
			args: {
				"job": frm.doc.job_no,
			},
			callback: function (res) {
				if (res.message) {
					console.log(res.message)
					var planned = res.message.cum_planned
					console.log(planned)
					var plan = frm.doc.planned;
					var combine = planned + plan;
					console.log(combine)
					console.log(plan)
					frm.set_value("cum_planned", combine)
					
					var achieved = res.message.cum_achieved;
					console.log(achieved)
					var achieve = frm.doc.achieved;
					var com = achieved + achieve;
					console.log(com)
					console.log(achieve)
					frm.set_value("cum_achieved", com)
				}
				
			}
		})

	}
});


// if (res.message) {
// 					console.log("pavi")
// 					console.log(res.message)
// 					var mes = res.message;
// 					if (mes = 0) {
// 						var plan = frm.doc.planned;	
// 						frm.set_value("cum_planned", planned)
// 						var achieve = frm.doc.achieved;
// 						frm.set_value("cum_achieved", achieved)
// 					}


// frappe.ui.form.on('S8 Schedule Direct Cost Detail', {
	
//     achieved : function (frm, cdt, cdn) {
// 		var child = locals[cdt][cdn];
// 		var parent = locals[child.parenttype][child.parent];
// 		var current_idx = child.idx;
// 		console.log(current_idx)
// 		if (current_idx > 1) {
// 			var previous_row = parent.project_details[current_idx - 2];
// 			console.log(previous_row)
// 			var d = locals[cdt][cdn];
//             var planned = d.planned; 
//             var achieved = d.achieved;
// 			var cumplanned = previous_row.cum_planned;
// 			var cumachieved = previous_row.cum_achieved;
// 			var plan = planned + cumplanned;
// 			var achieve = achieved + cumachieved
// 			console.log(field_value)
// 			if (cumplanned && cumachieved) {
                       
// 				frappe.model.set_value(cdt, cdn, 'cum_planned', plan);
// 				frappe.model.set_value(cdt, cdn, 'cum_achieved', achieve);

// 				frm.refresh_field("s8_schedule_direct_cost_detail");
// 			}
// 		}
// 	}

// });


frappe.ui.form.on('S8 Schedule Direct Cost Detail', {
    achieved: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var parent = locals[child.parenttype][child.parent];
        var current_idx = child.idx;
        console.log(current_idx);

        if (current_idx > 1) {
            var previous_row = parent.s8_schedule_direct_cost_detail[current_idx - 2];
            console.log(previous_row);

			var planned = child.planned; 
			
			var achieved = child.achieved;
			 console.log(planned, achieved);
            var cum_planned = previous_row.cum_planned;
            var cum_achieved = previous_row.cum_achieved;

            var plan = planned + cum_planned;
            var achieve = achieved + cum_achieved;

            console.log(plan, achieve); // Corrected log statement

            if (cum_planned) {
                frappe.model.set_value(cdt, cdn, 'cum_planned', plan);
                frappe.model.set_value(cdt, cdn, 'cum_achieved', achieve);

                frm.refresh_field("s8_schedule_direct_cost_detail");
            }
        }
    }
});
