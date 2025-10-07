// frappe.ui.form.on("Supplier", {
//     custom_category_of_works: function(frm) {
//         var category = frm.doc.custom_category_of_works;
//         console.log(category);
//         if (category == "Manufacturer" || category == "Trader") {
//             frm.set_value("custom_type_of_works", "Suppliers");
//         } else if (category == "Contractor") {
//             frm.set_query("custom_type_of_works", function() {
//                 return {
//                     filters: {
//                         name: ["in", ["Service", "Execution"]]
//                     }
//                 };
//             });

//         }
       
//     }
    
// });
frappe.ui.form.on("Supplier", {
    refresh: function (frm) {
        frm.set_df_property('naming_series', 'hidden', true);

     },


    custom_category_of_works: function(frm) {
        var category = frm.doc.custom_category_of_works;
        console.log(category);
        if (category == "Manufacturer" || category == "Trader") {
            frm.set_value("custom_type_of_works", "Suppliers");
        } else if (category == "Contractor") {
            frm.set_value("custom_type_of_works" , [])
            frm.set_query("custom_type_of_works", function() {
                return {
                    filters: {
                        name: ["in", ["Service", "Execution"]]
                    }
                };
            });
            frm.refresh_field("custom_type_of_works")
        }
       
    },
    before_save: function (frm) {
        if (frm.doc.custom_is_general_supplier) {
            frm.set_value("naming_series", "VGS.###");
        } else {
            var shortForm1 = frm.doc.custom_short_form || "";
            var shortForm2 = frm.doc.custom_shortform || "";
            var series = `V.${shortForm1}.${shortForm2}.###`;
            frm.set_value("naming_series", series);
        }
    }
});