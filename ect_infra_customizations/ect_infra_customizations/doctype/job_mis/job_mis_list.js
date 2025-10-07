// if (frappe.user.has_role("Approval Manager")) {
//     frappe.set_route('List', 'Job MIS', 'List', {
//         'workflow_state': "Waiting For Approval"
//     });
// }


// var roles = ["Approval Manager", "Approval Manager II", "Approval Manager III"];
// console.log("User Roles:", frappe.user_roles);
// var hasRole = roles.some(role => frappe.user_roles.includes(role));
// console.log("Has Role:", hasRole);

// if (hasRole) {
//     frappe.set_route('List', 'Job MIS', 'List', {
//         'workflow_state': "Waiting For Approval"
//     });
// }


frappe.listview_settings['Job MIS'] = {
    formatters:{
        job_code(value,jobCodeList,rowData){
            return rowData.workflow_state != 'Authorized' ? "-" : value
        }
    },    
}

