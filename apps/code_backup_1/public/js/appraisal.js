// frappe.ui.form.on('Appraisal', {
//     refresh: function (frm) {
//         if (frm.doc.__islocal){
//             frm.call({
//                 method: "ect_infra_customizations.ect_infra_customizations.api.appraisal",
//                 args: {
//                     docname: frm.doc.name
//                 },
//                 callback: function (res) {
//                     if (res.message) {
//                         console.log("success");
//                     }
//                 }
//         });
//     }
// },







    // before_save: function(frm) {
      
    //     console.log("[")
            
    //         frm.clear_table("custom_self_vs_goals");
        
    //         var child = frm.doc.appraisal_kra;
    //         console.log(child);
        
    //         for (var i = 0; i < child.length; i++) {
    //             var total_kra = child[i].kra;
    //             var weightage = child[i].per_weightage;
    //             console.log(total_kra);
    //             console.log(weightage);
            
               
    //             var new_child = frm.add_child("custom_self_vs_goals");
    //             new_child.kra = total_kra;
    //             new_child.per_weightage = weightage;
    //         }

          
    //         frm.refresh_field("custom_self_vs_goals");
        
  
        
    // }
// });
