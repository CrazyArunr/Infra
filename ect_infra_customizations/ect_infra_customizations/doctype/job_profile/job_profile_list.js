




// var roles = ["Approval Manager", "Approval Manager II", "Approval Manager III"];
// console.log("User Roles:", frappe.user_roles);
// var hasRole = roles.some(role => frappe.user_roles.includes(role));
// console.log("Has Role:", hasRole);

// if (hasRole) {
//     frappe.set_route('List', 'Job Profile', 'List', {
//         'custom_workflow_state': "Waiting For Approval"
//     });
// }
// function ButtonFunction(listview) {
//      console.log("ButtonFunction");
//      frappe.msgprint("ButtonFunction");
// }
 
// frappe.listview_settings['Job Profile'] = {
//     refresh: function(listview) {
//         listview.page.add_inner_button("Job Profiles", function() {
//             ButtonFunction(listview);
//         });;
//     },
// };