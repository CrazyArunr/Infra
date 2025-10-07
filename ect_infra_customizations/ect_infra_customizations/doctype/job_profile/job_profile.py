# Copyright (c) 2024, tridots and contributors
#
import frappe
from frappe.utils import money_in_words
from frappe.model.document import Document
from frappe.contacts.address_and_contact import (
	delete_contact_and_address,
	load_address_and_contact,
)

class JobProfile(Document):
    pass
    # def onload(self):
    #      """Load address and contacts in `__onload`"""
    #      load_address_and_contact(self)
    
@frappe.whitelist(allow_guest=True)
def contract_value(contract_value=None, unit=None):
    
    result = money_in_words(contract_value, unit)
    
    return result



@frappe.whitelist(allow_guest=True)
def set_number():
    last_doc = frappe.get_last_doc('Job Profile')
    frappe.log_error(last_doc)
    if last_doc:
        return last_doc

    
    
    
@frappe.whitelist()
def generate_serial_number():
    count_doc = frappe.db.count('Job Profile')
    frappe.log_error("list",count_doc)
    return count_doc
    
@frappe.whitelist()
def get_address_count(docname):
	count = frappe.db.sql("SELECT count(*) as count FROM `tabAddress` A INNER JOIN `tabDynamic Link` DL ON DL.parent = A.name WHERE DL.link_name = %(docname)s", {'docname':docname}, as_dict = 1)
	if count:
		return count[0]
	else:
		return count


# @frappe.whitelist(allow_guest=True)
# def create_userpermission():
   
#         get_user = ["Approval Manager", "Approval Manager II", "Approval Manager III"]
#         users = frappe.get_all("User", filters={"role": ["in", get_user]})

#         status = ["Waiting For Approval", "Approved II", "Approved", "Authorized", "Rejected", "Resent"]
#         for user in users:
#             for state in status:
#                 exists_doc = frappe.db.exists("User Permission", {"for_value": state, "user": user.name})
#                 if not exists_doc:
#                     user_permission = frappe.new_doc('User Permission')
#                     user_permission.user = user.name
#                     user_permission.allow = "Workflow State"
#                     user_permission.for_value = state
#                     user_permission.insert()
#                     return True



@frappe.whitelist(allow_guest=True)
def create_register(docname=None,  date=None,company=None,business=None,contract=None,shortdes=None,gst=None):
    frappe.log_error("register",docname)
    frappe.log_error("register",shortdes)
    try:
        exists_job = frappe.db.exists({"doctype": "Job Register", "job_request_no": docname})
        frappe.log_error("Create Register",exists_job)
        
        if not exists_job:
            job_register = frappe.new_doc('Job Register')
            job_register.job_request_no = docname
            job_register.request_type = "Job Profile"
            job_register.request_date = date
            job_register.contract_value = contract
            job_register.business_unit = business
            job_register.company_letter = company
            job_register.job_short_description =shortdes
            job_register.contract_value_exgst=gst
            job_register.insert()
            frappe.db.commit()
        else:
            update_profile = frappe.get_doc('Job Register', {'name': docname})
            update_profile.job_request_no = docname
            update_profile.request_type = "Job Profile"
            update_profile.request_date = date
            update_profile.contract_value = contract
            update_profile.business_unit = business
            update_profile.company_letter = company
            update_profile.job_short_description =shortdes
            update_profile.contract_value_exgst=gst
            update_profile.save()
            frappe.db.commit()

        return True

    except Exception as e:
        frappe.log_error("Error creating Job Register: {}".format(str(e)))
        frappe.throw("An error occurred while creating Job Register. Please check the log for details.")



    
@frappe.whitelist(allow_guest=True)
def set_address(docname=None, address=None):
    get_address = frappe.db.get_list('Address',
        filters={
            'address_title': docname,
            'custom_address': address
        },
        fields=['name'],
        # order_by='creation asc',
         
    )
    
    return get_address

 

@frappe.whitelist(allow_guest=True)
def set_state(docname):
  
    job_registers = frappe.get_doc("Job Register",docname)
    if job_registers:
      
        job_registers.status="Request For Approval"
        job_registers.save()
        frappe.db.commit()
        
        
        
        
        
        


           
@frappe.whitelist(allow_guest=True)
def set_approved(docname):
 
    job_registers = frappe.get_doc("Job Register",docname)
    if job_registers:
       
        job_registers.status="Authorized"
        job_registers.save()
        frappe.db.commit()         

@frappe.whitelist(allow_guest=True)
def set_rejected(docname):
  
    job_registers = frappe.get_doc("Job Register",docname)
    if job_registers:
       
        job_registers.status="Rejected"
        job_registers.save()
        frappe.db.commit()
    
       








































    
    
    
    