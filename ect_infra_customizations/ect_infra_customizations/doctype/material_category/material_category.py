# Copyright (c) 2024, Tridots and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class MaterialCategory(Document):
    def after_insert(self):
        name = self.name
        code = self.category_description
        combine = f"{name}-{code}"
        print(combine)  # Debugging output

        if self.material_category_code != combine:
            self.db_set("material_category_code", combine)  # Update field in DB
            self.save()  # Save the document
