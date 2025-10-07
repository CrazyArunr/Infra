# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class CostGroup(Document):
	pass
@frappe.whitelist()
def generate_serial_number():
    last_doc = frappe.get_last_doc('Cost Group')
    frappe.log_error(last_doc)
    if last_doc:
        return last_doc
    
@frappe.whitelist()
def cost_register(createdon=None,output=None):
    try:
        exists_doc = frappe.db.exists({"doctype": "Cost Group Register", "cost_group_code": output})
        frappe.log_error(exists_doc)

        if not exists_doc:
            cost_register = frappe.new_doc('Cost Group Register')
            
            cost_register.type = "Cost Group"
            cost_register.creator_name = createdon
            cost_register.cost_group_code = output
            cost_register.insert()
            frappe.db.commit()
        else:
            update_register = frappe.get_doc('Cost Group Register',{'cost_group_code':output})
            
            update_register.type = "Cost Group"
            update_register.creator_name = createdon
            update_register.cost_group_code = output
            update_register.save()
            frappe.db.commit()
        return True 

    except Exception as e:
        frappe.log_error("Error creating Job Register: {}".format(str(e)))
        frappe.throw("An error occurred while creating Cost Group Register. Please check the log for details.")  
    
@frappe.whitelist(allow_guest=True)
def set_state(output):
    frappe.log_error(output)
    cost_registers = frappe.get_doc("Cost Group Register",{'cost_group_code':output})
    if cost_registers:
        frappe.log_error(cost_registers)
        cost_registers.status="Request For Approval"
        cost_registers.save()
        frappe.db.commit()
        
@frappe.whitelist(allow_guest=True)
def set_approved(output):
    frappe.log_error(output)
    cost_registers = frappe.get_doc("Cost Group Register",{'cost_group_code':output})
    if cost_registers:
        frappe.log_error(cost_registers)
        cost_registers.status="Authorized"
        cost_registers.save()
        frappe.db.commit()               
        
@frappe.whitelist(allow_guest=True)
def set_rejected(output):
    frappe.log_error(output)
    cost_registers = frappe.get_doc("Cost Group Register",{'cost_group_code':output})
    if cost_registers:
        frappe.log_error(cost_registers)
        cost_registers.status="Rejected"
        cost_registers.save()
        frappe.db.commit()
    
@frappe.whitelist(allow_guest=True)
def set_Resent(output):
    frappe.log_error(output)
    cost_registers = frappe.get_doc("Cost Group Register",{'cost_group_code':output})
    if cost_registers:
        frappe.log_error(cost_registers)
        cost_registers.status="Resent"
        cost_registers.save()
        frappe.db.commit()