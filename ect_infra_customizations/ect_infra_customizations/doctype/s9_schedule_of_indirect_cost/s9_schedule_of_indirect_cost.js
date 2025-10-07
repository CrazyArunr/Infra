// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('S9 Schedule Of Indirect Cost', {
	refresh: function(frm) {
      frm.set_query('cost_family_code',  function() {
                        return {
                            filters: {
                              cost_family_types: 'Indirect',
                            }
                        };
      });
       
    	frm.set_query("job_no", function() {
        return {
            filters: {
                "status": "Authorized",
                "status_mis": "Authorized",
                "status_warehouse": "Authorized",
            }
        };
    }); 
	}
	
});
frappe.ui.form.on('S9 Schedule Of Indirect Cost Detail', {
	// s9_schedule_of_indirect_cost_detail_add: function (frm, cdt, cdn) {
	// 	var child = locals[cdt][cdn];
	// 	frm.set_query('cost_family_code', 's9_schedule_of_indirect_cost_detail', () => {
	// 		return {
	// 			filters: {
                 
	// 				cost_family_types: 'Indirect',
	// 			}
	// 		};
	// 	});
	// }

	 achieved: function (frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var parent = locals[child.parenttype][child.parent];
        var current_idx = child.idx;
        console.log(current_idx);
         if (current_idx == 1) {
            console.log("0")
            var plan = child.planned;
            console.log(plan)
            var actual = child.achieved;
            console.log(actual)
                frappe.model.set_value(cdt, cdn, 'cum_planned', plan);
                frappe.model.set_value(cdt, cdn, 'cum_achieved', actual);
        }
        if (current_idx > 1) {
            var previous_row = parent.s9_schedule_of_indirect_cost_detail[current_idx - 2];
            console.log(previous_row);

			var planned = child.planned; 
			
			var achieved = child.achieved;
			 console.log(planned, achieved);
            var cum_planned = previous_row.cum_planned;
            var cum_achieved = previous_row.cum_achieved;
            console.log(cum_planned, cum_achieved);
            var plan = planned + cum_planned;
            var achieve = achieved + cum_achieved;

            console.log(plan, achieve); // Corrected log statement

            if (cum_planned) {
                frappe.model.set_value(cdt, cdn, 'cum_planned', plan);
                frappe.model.set_value(cdt, cdn, 'cum_achieved', achieve);

                frm.refresh_field("s9_schedule_of_indirect_cost_detail");
            }
        }
    },
    // date: function (frm, cdt, cdn) {
    //     var d = locals[cdt][cdn];
    //     var date = d.date
    //     console.log(date)
    //     frm.call({
    //         method: 'ect_infra_customizations.ect_infra_customizations.doctype.s9_schedule_of_indirect_cost.s9_schedule_of_indirect_cost.formatted_date',
    //         args: {
    //              "date": frm.doc.date,
    //         },
    //         callback: function (response) {
    //             console.log("response", response);
    //             if (response.message) {
    //                 console.log(response.message);
    //                 var val = response.message.month
    //                   frappe.model.set_value(cdt, cdn, 'formatted_date', val);
    //             }
    //         }
    //     });
    //  }

});