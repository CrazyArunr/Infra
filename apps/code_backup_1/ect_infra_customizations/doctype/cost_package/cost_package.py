# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt
import frappe
from frappe.model.document import Document

class CostPackage(Document):
    pass

@frappe.whitelist()
def generate_serial_number():
    last_doc = frappe.get_last_doc('Cost Package')
    frappe.log_error(last_doc)
    if last_doc:
        return last_doc

@frappe.whitelist()
def cost_register(createdon=None, output=None):
    try:
        exists_doc = frappe.db.exists({"doctype": "Cost Package Register", "cost_package_code_generate": output})
        frappe.log_error(exists_doc)

        if not exists_doc:
            cost_register = frappe.new_doc('Cost Package Register')
            cost_register.type = "Cost Package"
            cost_register.creator_name = createdon
            cost_register.cost_package_code_generate =output
            cost_register.insert()
            frappe.db.commit()
        else:
            update_register = frappe.get_doc('Cost Package Register',{'cost_package_code_generate':output})
            
            update_register.type = "Cost Package"
            update_register.creator_name = createdon
            update_register.cost_package_code_generate =output
            update_register.save()
            frappe.db.commit()
        return True 

    except Exception as e:
        frappe.log_error("Error creating Job Register: {}".format(str(e)))
        frappe.throw("An error occurred while creating Cost Package. Please check the log for details.")  


@frappe.whitelist(allow_guest=True)
def set_state(output):
    frappe.log_error(output)
    cost_registers = frappe.get_doc("Cost Package Register",{'cost_package_code_generate':output})
    if cost_registers:
        frappe.log_error(cost_registers)
        cost_registers.status="Request For Approval"
        cost_registers.save()
        frappe.db.commit()
        
@frappe.whitelist(allow_guest=True)
def set_approved(output):
    frappe.log_error(output)
    cost_registers = frappe.get_doc("Cost Package Register",{'cost_package_code_generate':output})
    if cost_registers:
        frappe.log_error(cost_registers)
        cost_registers.status="Authorized"
        cost_registers.save()
        frappe.db.commit()               
        
@frappe.whitelist(allow_guest=True)
def set_rejected(output):
    frappe.log_error(output)
    cost_registers = frappe.get_doc("Cost Package Register",{'cost_package_code_generate':output})
    if cost_registers:
        frappe.log_error(cost_registers)
        cost_registers.status="Rejected"
        cost_registers.save()
        frappe.db.commit()
    

@frappe.whitelist(allow_guest=True)
def set_Resent(output):
    frappe.log_error(output)
    cost_registers = frappe.get_doc("Cost Package Register",{'cost_package_code_generate':output})
    if cost_registers:
        frappe.log_error(cost_registers)
        cost_registers.status="Rejected"
        cost_registers.save()
        frappe.db.commit()




# for i in range():  
#     current_numeric_part = str(i).zfill(3)
#     code = "A" + current_numeric_part
  
# current_numeric_part = "001"
# incremented_numeric_part = str(int(current_numeric_part) + 1).zfill(3)

#  running_series_acer1 = format(int(running_series_acer1, 16) + 1, 'X').zfill(2)
    #    serial_number_value2 = format(int(serial_number_value2, 4) + 1, 'X').zfill(4)


   





