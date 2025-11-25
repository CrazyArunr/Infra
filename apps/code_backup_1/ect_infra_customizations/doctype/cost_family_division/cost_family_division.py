# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class CostFamilyDivision(Document):
	pass

@frappe.whitelist()
def value_filter():
    value = frappe.db.get_all('Cost Family Sub Division Name', fields=['link'])
    resList = []
    for each in value:
        if each:
            resList.append(each)
    return resList


@frappe.whitelist()
def cost_family_code_generate(code=None, output=None, types=None):
    update_register = frappe.new_doc('Cost Family Code Generate', )
    update_register.cost_family = code
    update_register.cost_family_types = types
    update_register.final_output = output
    update_register.save()
    frappe.db.commit()





@frappe.whitelist()
def cost_register(request=None, createdon=None, name=None,type=None,code=None,status=None,familycreator=None,output=None,finalcode=None):
    try:
        exists_doc = frappe.db.exists({"doctype": "Cost Family Division Register", "cost_family_final_code": finalcode})
        frappe.log_error(exists_doc)

        if not exists_doc:
            cost_register = frappe.new_doc('Cost Family Division Register')
           
            cost_register.document_no_division = name
            cost_register.cost_type_division = "Cost Family Division"
            cost_register.division_creator = createdon
            cost_register.cost_type = type
            cost_register.creator_name =familycreator
            cost_register.status = status
            cost_register.cost_family_code =code
            cost_register.final_output =output
            cost_register.cost_family_final_code=finalcode
            cost_register.insert()
            frappe.db.commit()
        else:
            update_register = frappe.get_doc('Cost Family Division Register',{'cost_family_final_code':finalcode})
           
            update_register.document_no_division = name
            update_register.cost_type_division = "Cost Family Division"
            update_register.division_creator = createdon
            update_register.cost_type = type
            update_register.creator_name =familycreator
            update_register.status = status
            update_register.cost_family_code =code
            update_register.final_output =output
            update_register.cost_family_final_code=finalcode
            update_register.save()
            frappe.db.commit()
        return True 

    except Exception as e:
        frappe.log_error("Error creating Job Register: {}".format(str(e)))
        frappe.throw("An error occurred while creating Cost Family Division Register. Please check the log for details.")

@frappe.whitelist(allow_guest=True)
def set_state(finalcode):
    frappe.log_error(finalcode)
    cost_registers = frappe.get_doc("Cost Family Division Register",{'cost_family_final_code':finalcode})
    if cost_registers:
        frappe.log_error(cost_registers)
        cost_registers.division_status="Request For Approval"
        cost_registers.save()
        frappe.db.commit()
        
@frappe.whitelist(allow_guest=True)
def set_Resent(finalcode):
    frappe.log_error(finalcode)
    cost_registers = frappe.get_doc("Cost Family Division Register",{'cost_family_final_code':finalcode})
    if cost_registers:
        frappe.log_error(cost_registers)
        cost_registers.division_status="Resent"
        cost_registers.save()
        frappe.db.commit()  
        
        
              
@frappe.whitelist(allow_guest=True)
def set_approved(finalcode):
    frappe.log_error(finalcode)
    cost_registers = frappe.get_doc("Cost Family Division Register",{'cost_family_final_code':finalcode})
    if cost_registers:
        frappe.log_error(cost_registers)
        cost_registers.division_status="Authorized"
        cost_registers.save()
        frappe.db.commit()
        
                       
        
@frappe.whitelist(allow_guest=True)
def set_rejected(finalcode):
    frappe.log_error(finalcode)
    cost_registers = frappe.get_doc("Cost Family Division Register",{'cost_family_final_code':finalcode})
    if cost_registers:
        frappe.log_error(cost_registers)
        cost_registers.division_status="Rejected"
        cost_registers.save()
        frappe.db.commit()
        
        
        
@frappe.whitelist(allow_guest=True)
def update_created_by(owner=None, creation=None, list=None):
  
    try:
        frappe.log_error(title="list",message=list)
        cost_family_code = frappe.get_doc("Cost Family Division Code", list)
        frappe.log_error(title="cost_family_code",message=cost_family_code)

        if cost_family_code:
            cost_family_code.created_on = creation
            cost_family_code.created_by = owner

            cost_family_code.save()
            frappe.db.commit()

    except Exception as e:
        frappe.log_error(f"Error in update_created_by: {e}")


@frappe.whitelist(allow_guest=True)
def update_approved_by(owner=None, creation=None, list=None):
   
    try:
        frappe.log_error(title="list",message=list)
        cost_family_codes = frappe.get_doc("Cost Family Division Code", list)
        frappe.log_error(title="cost_family_codes",message=cost_family_codes)

        if cost_family_codes:
            cost_family_codes.approved_on = creation
            cost_family_codes.approved_by = owner

            cost_family_codes.save()
            frappe.db.commit()

    except Exception as e:
        frappe.log_error(f"Error in update_created_by: {e}")        
        
        
   