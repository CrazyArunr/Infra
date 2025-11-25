# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt
import frappe
from frappe.model.document import Document

class MaterialGroupCategory(Document):
      pass
  
@frappe.whitelist()
def generate_serial_no(materialclass=None, materialtype=None):
    count_doc = frappe.db.sql("""
                        SELECT
                        COUNT(MGC.material_type_code) AS count
                        FROM
                        `tabMaterial Group Category` AS MGC
                        WHERE
                        MGC.material_class_code = %(materialclass)s AND MGC.material_type_code = %(materialtype)s
                       """, {'materialclass': materialclass, 'materialtype': materialtype}, as_dict=1)
    
   
    frappe.log_error("Result", str(count_doc))
    
  
    count_value = count_doc[0].get('count') if count_doc else 0
    
    return count_value

@frappe.whitelist()
def material_type (material):
    type = frappe.db.get_value("Material Type", material ,['code'])
    frappe.log_error("type", type)
    return type
  
  


#   @frappe.whitelist()
# def generate_serial_no(materialclass=None, materialtype=None):
#     count_doc = frappe.db.sql("""
#                         SELECT
#                         COUNT(MGC.material_type_code) AS count,
#                         MGC.category_code,
#                         MGC.material_class_code,
#                         MGC.material_type_code
#                         FROM
#                         `tabMaterial Group Category` AS MGC
#                         WHERE
#                         MGC.material_class_code = %(materialclass)s AND MGC.material_type_code = %(materialtype)s
#                        """, {'materialclass': materialclass, 'materialtype': materialtype}, as_dict=1)
    
#     frappe.log_error("Result", str(count_doc))
    
#     if count_doc:
#         count_value = (count_doc[0].get('count'), count_doc[0].get('material_class_code'), count_doc[0].get('material_type_code'))
#     else:
#         count_value = (0, None, None)
    
#     return count_value  
    
    
    
    
    
    
	