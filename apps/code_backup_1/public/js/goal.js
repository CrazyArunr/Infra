frappe.ui.form.on('Goal', {

    
    before_save: function (frm) {
        var type = frm.doc.custom_type;
        if (frm.doc.__islocal) {
            if (type === "Organization") {
                frm.set_value("custom_status_of_type", "Approved");
            } else {
                frm.set_value("custom_status_of_type", "Pending Approval");
            }
        }
      var type = frm.doc.custom_type;
    if (type === "Self") {
        console.log("99")
         var status = frm.doc.custom_status_of_type;
         console.log(status);
        if (status === "Approved") {
            console.log("999")
            
                frappe.call({
                    method: "ect_infra_customizations.ect_infra_customizations.api.goal_update",
                    args: {
                        employee: frm.doc.employee_name,
                        cycle: frm.doc.appraisal_cycle,
                        kra: frm.doc.kra,
                        avg: frm.doc.custom_avg,
                        progress: frm.doc.progress
                    },
                    callback: function (res) {
                        if (res.message) {
                            console.log("success");
                        }
                    }
                });
            
        }
        }
    //   if (frm.doc.progress) {
    //         frm.call({
    //             method: "ect_infra_customizations.ect_infra_customizations.api.avg_calculate",
    //             args: {
    //              kra: frm.doc.kra   
    //             },
    //             callback: function (res) {
    //                 if (res.message) {
    //                     console.log(res.message)
    //                     var avg = res.message
    //                     console.log(avg)
    //                     frm.set_value("custom_avg" ,avg)
    //              }
    //          }   
    //        })
    //    }
    },
 
  
    
   refresh: function (frm) {
        var role = "HR User";
        // console.log("User Roles:", frappe.user_roles);
        var hasRole = frappe.user_roles.includes(role);
        // console.log("Has Role:", hasRole);
        
        if (hasRole) {
         
            var type = frm.doc.custom_type;
            console.log(type);
            if (type === "Self") {
                
                frm.add_custom_button(__('Approve'), function () {
                    
                    frm.set_value("custom_status_of_type", "Approved");
                });
            }
        }
    },
    // progress: function (frm) {
      
//    }

    
});
























  // after_save: function (frm) {
    //     var type = frm.doc.custom_type;
    //     console.log(type)
    //     var roles = frappe.session.user_roles; 
    //     console.log(roles)
    //     if (roles.includes("HR Manager") || roles.includes("HR User")) {
    //         if (type === "Self") {
    //             frm.add_custom_button("Approve", function() {
    //                 frm.set_value("custom_status_of_type", "Approved");
    //             });
    //         }
    //     }
    // }