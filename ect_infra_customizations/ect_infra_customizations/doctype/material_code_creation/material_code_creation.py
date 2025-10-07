# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class MaterialCodeCreation(Document):
    @frappe.whitelist(allow_guest=True)
    def price_update(self):
        old_doc=self.get_doc_before_save()
        old_amount=old_doc.from_price
        from_amount=(old_doc.from_price*15)/100
        starting_value=old_doc.from_price - from_amount
        current_from_value=self.from_price
        frappe.log_error(current_from_value)
        # if current_from_value <= starting_value:
        #     frappe.throw("From Price {0} should be greater than {1}.".format(current_from_value,starting_value))
            # frappe.db.set_value("from_price",old_doc.from_price)
        return [starting_value,current_from_value,old_amount]
    
    
    @frappe.whitelist(allow_guest=True)
    def price_update_last_price(self):
        old_doc=self.get_doc_before_save()
        old_amount=old_doc.last_price
        last_amount=(old_doc.last_price*15)/100
        starting_last_value=old_doc.last_price + last_amount
        current_last_value=self.last_price
        frappe.log_error(current_last_value)
        # if current_last_value >= starting_last_value:
        #     frappe.throw("Last price {0} should be lesser than {1}.".format(current_last_value,starting_last_value))
        return [starting_last_value,current_last_value,old_amount]
   
   
@frappe.whitelist(allow_guest=True)
def create_item(name=None, hsn=None, final_output=None,uom=None):
    try:
        exists_job = frappe.db.exists({"doctype": "Item", "custom_material_code": name})
        frappe.log_error(exists_job)

        if not exists_job:
            
            item = frappe.new_doc("Item")
            item.custom_material_code =name
            item.item_group = "Material Group"
            item.is_stock_item = 1
            item.item_code = name
            item.gst_hsn_code = hsn
            item.custom_tittle= final_output
            item.description= final_output
            item.stock_uom= uom
            
            item.insert(ignore_mandatory=True)
            frappe.db.commit()
        else:
           
            item_update = frappe.get_doc("Item", {"custom_material_code":name })
            item_update.custom_material_code =name
            item_update.item_group = "Material Group"
            item_update.is_stock_item = 1
            item_update.item_code = name
            item_update.gst_hsn_code = hsn
            item_update.custom_tittle= final_output
            item_update.description= final_output
            item_update.stock_uom= uom
            item_update.save()
            frappe.db.commit()

      

        return True

    except Exception as e:
        frappe.log_error("Error creating Item: {}".format(str(e)))
        frappe.throw("An error occurred while creating Item. Please check the log for details.")
        
        
@frappe.whitelist(allow_guest=True)
def create_fixed_asset(name=None, hsn=None, assetcat=None, naming=None,final_output=None):
    try:
        exists_job = frappe.db.exists({"doctype": "Item", "custom_material_code": name})
        frappe.log_error(exists_job)

        if not exists_job:
            frappe.log_error("Item does not exist, creating new item...")

            item = frappe.new_doc("Item")
            item.custom_material_code = name
            item.item_group = "Asset Group"
            item.is_fixed_asset = True
            item.auto_create_assets = True
            item.item_code = name
            item.gst_hsn_code = hsn
            item.asset_category = assetcat
            item.asset_naming_series = naming
            item.custom_tittle= final_output
            item.is_stock_item = False
            item.description= final_output
            item.insert(ignore_mandatory=True)
            frappe.db.commit()
    except Exception as e:
        frappe.log_error(f"Error creating item: {str(e)}")
        frappe.throw(f"An error occurred while creating the item: {str(e)}")

    #     else:
          
    #         frappe.log_error("Item already exists, updating item...")

    #         item_update = frappe.get_doc("Item", {"custom_material_code": name})
    #         item_update.custom_material_code = name
    #         item_update.item_group = "Asset Group"
    #         item_update.is_fixed_asset = "1"
    #         item_update.auto_create_assets = "1"
    #         item_update.item_code = name
    #         item_update.gst_hsn_code = hsn
    #         item_update.asset_category = assetcat
    #         item_update.is_stock_item = 0
    #         item_update.asset_naming_series = naming
    #         item_update.save()
    #         frappe.db.commit()

    #     return True

    # except Exception as e:
    #     frappe.log_error("Error creating/updating Item: {}".format(str(e)))
    #     frappe.throw("An error occurred while creating/updating Item. Please check the log for details.")

    
@frappe.whitelist(allow_guest=True)
def create_register(docname=None, creator=None):
    try:
        exists_job = frappe.db.exists({"doctype": "Material Register", "request_no": docname})
        frappe.log_error(exists_job)
        
        if not exists_job:
            plan_register = frappe.new_doc('Material Register')
            plan_register.request_no = docname
            plan_register.type = "Material Code"
            plan_register.creator_name= creator
            plan_register.insert()
            frappe.db.commit()
        else:
            update_plan = frappe.get_doc('Material Register', {'name': docname})
            update_plan.request_no = docname
            update_plan.type = "Material Code"
            update_plan.creator_name= creator
            update_plan.save()
            frappe.db.commit()

        return True

    except Exception as e:
        frappe.log_error("Error creating project Register: {}".format(str(e)))
        frappe.throw("An error occurred while creating Material Register.")






@frappe.whitelist(allow_guest=True)
def set_State(docname):
    frappe.log_error(docname)
    project_registers = frappe.get_doc("Material Register",docname)
    if project_registers:
        project_registers.status="Request For Approval"
        project_registers.save()
        frappe.db.commit()
        
        
@frappe.whitelist(allow_guest=True)
def set_Approved(docname):
    
    project_registers = frappe.get_doc("Material Register",docname)
    if project_registers:
        project_registers.status="Authorized"
        project_registers.save()
        frappe.db.commit()
        
@frappe.whitelist(allow_guest=True)
def set_Rejected(docname):
   
    project_registers = frappe.get_doc("Material Register",docname)
    if project_registers:
        project_registers.status="Rejected"
        project_registers.save()
        frappe.db.commit()

@frappe.whitelist(allow_guest=True)
def set_Resent(docname):
   
    project_registers = frappe.get_doc("Material Register",docname)
    if project_registers:
        project_registers.status="Resend"
        project_registers.save()
        frappe.db.commit()


    