# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document


class CostFamily(Document):
    pass

@frappe.whitelist()
def get_familycount():
    count_doc = frappe.db.count('Cost Family')
    frappe.log_error("list",count_doc)
    return count_doc 


   



@frappe.whitelist()
def cost_register(docname=None, createdon=None):
    try:
        exists_doc = frappe.db.exists({"doctype": "Cost Register", "cost_family_request_no": docname})
        frappe.log_error(exists_doc)

        if not exists_doc:
            cost_register = frappe.new_doc('Cost Register')
            cost_register.cost_family_request_no = docname
            cost_register.cost_type = "Cost Family"
            cost_register.creator_name = createdon
            cost_register.insert()
            frappe.db.commit()
        else:
            update_register = frappe.get_doc('Cost Register',{'name':docname})
            update_register.cost_family_request_no = docname
            update_register.cost_type = "Cost Family"
            update_register.creator_name = createdon
            update_register.save()
            frappe.db.commit()
        return True

    except Exception as e:
        frappe.log_error("Error creating Job Register: {}".format(str(e)))
        frappe.throw("An error occurred while creating Job Register. Please check the log for details.")
        
@frappe.whitelist(allow_guest=True)
def set_state(docname):
    frappe.log_error(docname)
    cost_registers = frappe.get_doc("Cost Register",docname)
    if cost_registers:
        frappe.log_error(cost_registers)
        cost_registers.status="Request For Approval"
        cost_registers.save()
        frappe.db.commit()
        


@frappe.whitelist(allow_guest=True)
def set_approved(docname):
    frappe.log_error(docname)
    cost_registers = frappe.get_doc("Cost Register",docname)
    if cost_registers:
        frappe.log_error(cost_registers)
        cost_registers.status="Authorized"
        cost_registers.save()
        frappe.db.commit()               
        
@frappe.whitelist(allow_guest=True)
def set_rejected(docname):
    frappe.log_error(docname)
    cost_registers = frappe.get_doc("Cost Register",docname)
    if cost_registers:
        frappe.log_error(cost_registers)
        cost_registers.status="Rejected"
        cost_registers.save()
        frappe.db.commit()
        



# @frappe.whitelist(allow_guest=True)
# def update_created_by(owner=None, creation=None, list=None):
  
#     try:
#         frappe.log_error(title="list",message=list)
#         cost_family_code = frappe.get_doc("Cost Family Main", list)
#         frappe.log_error(title="cost_family_code",message=cost_family_code)

#         if cost_family_code:
#             cost_family_code.created_on = creation
#             cost_family_code.created_by = owner

#             cost_family_code.save()
#             frappe.db.commit()

#     except Exception as e:
#         frappe.log_error(f"Error in update_created_by: {e}")


# @frappe.whitelist(allow_guest=True)
# def update_approved_by(owner=None, creation=None, list=None):
   
#     try:
#         frappe.log_error(title="list",message=list)
#         cost_family_codes = frappe.get_doc("Cost Family Main", list)
#         frappe.log_error(title="cost_family_codes",message=cost_family_codes)

#         if cost_family_codes:
#             cost_family_codes.approved_on = creation
#             cost_family_codes.approved_by = owner

#             cost_family_codes.save()
#             frappe.db.commit()

#     except Exception as e:
#         frappe.log_error(f"Error in update_created_by: {e}")


# @frappe.whitelist()
# def set_permissions():
#     users = ["approver@123.com", "approver2@123.com", "approver3@123.com"]
#     Status = ["Waiting For Approval", "Approved", "Authorized", "Rejected"]
#     for user in users:
#         for state in Status:
#             doc_share = frappe.new_doc("User Permission")
#             doc_share.user = user  
#             doc_share.allow = "Workflow State"
#             doc_share.for_value = state
#             doc_share.insert()
#     frappe.db.commit()
#     return True
            
              