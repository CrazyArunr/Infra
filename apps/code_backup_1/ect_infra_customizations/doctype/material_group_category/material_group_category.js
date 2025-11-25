frappe.ui.form.on('Material Group Category', {
    before_save: function (frm) {
        var material_name = frm.doc.material_type;
        console.log(material_name);
        
        if (material_name != "Combined") {
            if (material_name == "Civil" || material_name == "Mech") {
                frm.call({
                    method: "ect_infra_customizations.ect_infra_customizations.doctype.material_group_category.material_group_category.generate_serial_no",
                    args: {
                        materialclass: frm.doc.material_class_code,
                        materialtype: frm.doc.material_type_code
                    },
                    callback: function (res) {
                        console.log(res.message);
                        // if (res.message) {
                            var mes = parseInt(res.message);
                            console.log(mes);
                            var combined;
                            if (mes === 0) {
                                combined = frm.doc.material_class_code + frm.doc.material_type_code + "001";
                            } else {
                                var num = (mes + 1).toString().padStart(3, '0');
                                console.log("num", num);
                                combined = frm.doc.material_class_code + frm.doc.material_type_code + num;
                            }
                            console.log(combined);
                        frm.set_value("category_code", combined);
                        frm.set_value("name1", combined);
                        // }
                    }
                });
            } else {
                frm.call({
                    method: "ect_infra_customizations.ect_infra_customizations.doctype.material_group_category.material_group_category.generate_serial_no",
                    args: {
                        materialclass: frm.doc.material_class_code,
                        materialtype: frm.doc.material_type_code
                    },
                    callback: function (res) {
                        console.log(res.message);
                        // if (res.message) {
                            var mes = parseInt(res.message);
                            console.log(mes);
                            var combined;
                            if (mes = 0) {
                                combined = frm.doc.material_class_code + frm.doc.material_type_code + "01";
                            } else {
                                var num = (mes + 1).toString().padStart(2, '0');
                                combined = frm.doc.material_class_code + frm.doc.material_type_code + num;
                            }
                            console.log(combined);
                        frm.set_value("category_code", combined);
                        frm.set_value("name1", combined);
                        // }
                    }
                });
            }
        }
        
        if (material_name == "Combined") {
            if (frm.doc.material_type_code) {
                var combine = frm.doc.material_class_code + frm.doc.material_type_code;
                console.log(combine);
                frm.set_value("category_code", combine);
                frm.set_value("name1", combine);
			}
			else {
				  frappe.throw("Please Enter the Combined Type Class Code");
			}
        }
	},
	
	material_type: function (frm) {
	
		
		frm.call({
			method: "ect_infra_customizations.ect_infra_customizations.doctype.material_group_category.material_group_category.material_type",
			args: {
				material: frm.doc.material_type,
			},
			callback: function (res) {
				console.log(res.message)
				if (res.message) {
					frm.set_value("material_type_code" , res.message)
				}
			}
		})
	}
});
