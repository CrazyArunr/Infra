// frappe.ui.form.on('Job Applicant', {
//     validate: function (frm) {
//         var totalyear = 0; 
//         for (var i = 0; i < frm.doc.custom_work_experience_detail.length; i++) {
//             var row = frm.doc.custom_work_experience_detail[i];
//             totalyear += row.experience_years;
//         }
//         frm.set_value('custom_total', totalyear);
//     }
// });

frappe.ui.form.on('Job Applicant', {
    refresh: function(frm) {
        frm.add_custom_button('Total', function() {
            var totalYears = 0; 
            for (var i = 0; i < frm.doc.custom_work_experience_detail.length; i++) {
                var row = frm.doc.custom_work_experience_detail[i];
                totalYears += row.experience_years;
            }
            frm.set_value('custom_total', totalYears);
          
        });
    }
});


