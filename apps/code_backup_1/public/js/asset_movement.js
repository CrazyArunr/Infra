// frappe.ui.form.on('Asset Movement Item', {
//     asset: function (frm, cdt, cdn) {
//         console.log("asset");
//         var child = locals[cdt][cdn];
//         var asset = child.asset;
//         console.log(asset);
        
//         frm.call({
//             method: "ect_infra_customizations.ect_infra_customizations.api.asset_movement",
//             args: {
//                 asset: asset
//             },
//             callback: function (res) {
//                 if (res.message) {
//                     console.log(res.message);
//                     frappe.model.set_value(cdt, cdn, 'custom_from_cost_center', res.message);
//                 }
//             }
//         });
//     },
// });

// frappe.ui.form.on('Asset Movement', {
//     before_save: function (frm) {
//         var children = frm.doc.assets;
//         if (children && children.length > 0) {
//             children.forEach(function (child) {
//                 var asset = child.asset;
//                 console.log(asset);
//                 frm.call({
//                     method: "ect_infra_customizations.ect_infra_customizations.api.asset_movement",
//                     args: {
//                         asset: asset
//                     },
//                     callback: function (res) {
//                         if (res.message) {
//                             console.log(res.message);
//                         }
//                     }
//                 });
//             });
//         }
//     }
// });

