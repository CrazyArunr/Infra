# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class MaterialClassI(Document):
 def autoname(self):
        
        existing_names = frappe.get_list('Material Class I',
                                         fields=['name'],
                                         order_by='creation DESC')

       
        name_dict = {}
        for name in existing_names:
            name_dict[name.get('name')] = True
        alphabets = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
        for alphabet in alphabets:
          
            if self.material_category_code + alphabet not in name_dict:
                self.name = self.material_category_code + alphabet
                break
        else:
            self.name = self.material_category_code + 'A'
        if not self.name:
            frappe.throw('Failed to generate unique name')