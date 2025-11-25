// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt
frappe.ui.form.on('Cost Family Sub Division Name', {
//     after_save: function (frm) {
//         frappe.call({
//             method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_family_sub_division_name.cost_family_sub_division_name.value_filter',
// 			async: false,
// 			args: {
// 			division: frm.doc.link
// 			},
			
//             callback: function (res) {
              
//     if (res.message) {
//             console.log(res.message);
//             var filter_value = res.message;
//         console.log(filter_value);
//         frm.set_value('code',filter_value)
         
// }

//             }
//         });
//     }
});












// frappe.call({
//     method: 'your_module.your_module.file_name.value_filter',
//     args: { division: your_division_value },
//     callback: function(response) {
//         console.log(response.message); // This will log the JavaScript object as [object Object]
        
//         // Instead, you can log each key-value pair individually
//         for (var key in response.message) {
//             if (response.message.hasOwnProperty(key)) {
//                 console.log(key + ': ' + response.message[key]);
//             }
//         }
//     }
// });
