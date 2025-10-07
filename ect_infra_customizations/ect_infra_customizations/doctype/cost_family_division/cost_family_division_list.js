// var roles = ["Approval Manager", "Approval Manager II", "Approval Manager III"];
// console.log("User Roles:", frappe.user_roles);
// var hasRole = roles.some(role => frappe.user_roles.includes(role));
// console.log("Has Role:", hasRole);

// if (hasRole) {
//     frappe.set_route('List', 'Cost Family Division', 'List', {
//         'workflow_state': "Waiting For Approval"
//     });
// }


frappe.listview_settings['Cost Family Division'] = {
    hide_name_column: true,
    hide_name_filter: true,
};