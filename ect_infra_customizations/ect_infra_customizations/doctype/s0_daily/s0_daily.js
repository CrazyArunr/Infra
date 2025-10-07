// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('S0 Daily', {
	end_date: function(frm) {
    var startDate = frm.doc.start_date;
    var endDate = frm.doc.end_date;

    if (endDate) {
        var duration = frappe.datetime.get_day_diff(endDate, startDate) || 0;
        frm.set_value('duration_in_days', duration);
    } else {
        frm.set_value('duration_in_days', 0);
    }
     
    },
    project: function (frm) {
        if (frm.doc.project) {
            frappe.db.get_doc('Job Profile', frm.doc.project)
                .then(doc => {
                    console.log(doc);
                    frm.set_value("start_date", doc.contract_start_date);
                    frm.set_value("end_date", doc.contract_end_date);
                    frm.refresh_field("start_date");
                    frm.refresh_field("end_date");
                });
        }
    },


    
    refresh: function (frm) {
            frm.set_query("project", function() {
            return {
                filters: {
                    "status": "Authorized",
                    "status_mis": "Authorized",
                    "status_warehouse": "Authorized",
                }
            };
        }); 
        frm.set_query('work_breakdown_struct', () => {
            return {
                filters: {
                    project: frm.doc.project
                }
            };
		 });   


		 frm.set_query('work_breakdown_structure', () => {
            return {
                filters: {
                    name_of_the_work: frm.doc.name_of_work
                }
            };
		 }); 
		frm.set_query('work_breakdown_structure_ii', () => {
            return {
                filters: {
                   work_breakdown_structure: frm.doc.work_breakdown_structure
                }
            };
		}); 
		frm.set_query('work_breakdown_structure_iii', () => {
            return {
                filters: {
                  work_breakdown_structure: frm.doc.work_breakdown_structure_ii
                }
            };
        }); 
	},
	before_save: function(frm) {
        var total_qty = 0;

        frm.doc.so_daily_measurement.forEach(function(row) {
            total_qty += row.total_qty;
            console.log(total_qty);
        });

        frm.set_value("current_qty", total_qty);
    }

});

frappe.ui.form.on('SO Daily Measurement', {
    // length: function (frm, cdt, cdn) {
    //     var child = locals[cdt][cdn];
    //     var length = parseFloat(child.length) || 0;
    //     console.log(length);
    //     frappe.model.set_value(cdt, cdn, 'conversation_as_per_schedule', length)
    // },


    depth: function (frm, cdt, cdn) { 
        var child = locals[cdt][cdn];
        var nos = parseFloat(child.nos) || 0;
        console.log(nos);
        var length = parseFloat(child.length) || 0;
        console.log(length);
        var width = parseFloat(child.width) || 0;
        console.log(width);
        var depth = parseFloat(child.depth) || 0;
        console.log(depth);
        var combine = nos + length + width + depth;
        console.log(combine);
        frappe.model.set_value(cdt, cdn, 'total_qty', combine);
    }
});
