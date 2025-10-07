# Copyright (c) 2024, tridots and contributors
# For license information, please see license.t
import frappe
from frappe.model.document import Document

class CostFamilyDivisionCode(Document):
    def autoname(self):
        
        existing_names = frappe.get_list('Cost Family Division Code',
                                         fields=['name'],
                                         order_by='creation DESC')

       
        name_dict = {}
        for name in existing_names:
            frappe.log_error("name",name)
            name_dict[name.get('name')] = True
        alphabets = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
        for alphabet in alphabets:
            frappe.log_error("alpha",alphabet)
            frappe.log_error("crt")
            if self.cost_family_code + alphabet not in name_dict:
                self.name = self.cost_family_code + alphabet
                break
        else:
            frappe.log_error("Default")
            self.name = self.cost_family_code + 'A'
        if not self.name:
            frappe.throw('Failed to generate unique name')






























# @frappe.whitelist()
# def generate_serial_number():
#     last_doc = frappe.get_last_doc('Cost Family Division Code')
#     frappe.log_error(last_doc)
#     if last_doc:
#         return last_doc

# @frappe.whitelist()
# def generate_serial_number():
#     last_doc = frappe.get_list('Cost Family Division Code',
#                                fields=['cost_family_code', 'alphabetic', 'code'],
#                                order_by='creation DESC',)
  
#     if last_doc:
#         return last_doc[0]
#     else:
#         return {'cost_family_code': '', 'alphabetic': '', 'code': ''} 






# @frappe.whitelist()
# def generate_naming_series(starting_value, number_of_series):
#     series_list = []

#     for i in range(number_of_series):
#         series_list.extend([f"{starting_value}{chr(j)}" for j in range(65, 91)])

#         # Increment the CF number
#         starting_value = f"CF{int(starting_value[2:]) + 1:03d}"

#     return series_list



