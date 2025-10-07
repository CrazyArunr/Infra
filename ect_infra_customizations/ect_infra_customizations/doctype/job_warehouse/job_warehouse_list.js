// if (frappe.user.has_role("Approval Manager")) {
//     frappe.set_route('List', 'Job Warehouse', 'List', {
//         'workflow_state': "Waiting For Approval"
//     });
// }

// var roles = ["Approval Manager", "Approval Manager II", "Approval Manager III"];
// console.log("User Roles:", frappe.user_roles);
// var hasRole = roles.some(role => frappe.user_roles.includes(role));
// console.log("Has Role:", hasRole);

// if (hasRole) {
//     frappe.set_route('List', 'Job Warehouse', 'List', {
//         'workflow_state': "Waiting For Approval"
//     });
// }
