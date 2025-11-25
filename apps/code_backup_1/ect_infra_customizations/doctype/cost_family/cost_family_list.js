// var roles = ["Approval Manager", "Approval Manager II", "Approval Manager III"];
// console.log("User Roles:", frappe.user_roles);
// var hasRole = roles.some(role => frappe.user_roles.includes(role));
// console.log("Has Role:", hasRole);

// if (hasRole) {
//     frappe.set_route('List', 'Cost Family', 'List', {
//         'workflow_state': "Waiting For Approval"
//     });
// }







// frappe.listview_settings['Cost Family'] = {
//     refresh: function (listview) {
//             // $(".ID").hide();
//         // $('.list-row-col:contains(ID)').hide();
        
//     }
// };

frappe.listview_settings['Cost Family'] = {
    hide_name_column: true,
    hide_name_filter: true,
};
