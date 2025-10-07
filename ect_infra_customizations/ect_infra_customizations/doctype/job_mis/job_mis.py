# Copyright (c) 2023, tridots and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class JobMIS(Document):

#   save validation for mis

    def validate(self):
        value = frappe.db.get_value('Job Profile', filters={'custom_workflow_state': 'Authorized', "name":self.job_request_no}, pluck='name')
        frappe.log_error('list', value)
        if value:
           frappe.log_error("list")
        else:
            frappe.throw('This document was not submitted because the job profile is in Draft state.')
  



@frappe.whitelist()
def value_filter():
    value = frappe.db.get_all('Job MIS', pluck='job_request_no')
    frappe.log_error('listv', value)
    resList = []
    for each in value:
        if each:
            resList.append(each)
    return resList

   












@frappe.whitelist(allow_guest=True)
def create_register(docname,  code=None, jobprofile=None, name=None, date=None, workorder=None):
    try:
        exists_job = frappe.db.exists({"doctype": "Job Register", "job_request_no": docname})
        frappe.log_error(exists_job)

        if not exists_job:
            
            job_mis = frappe.new_doc("Job Register")
            job_mis.doc_number = name
            job_mis.request_type_mis = "Job MIS"
            job_mis.job_profile_no = jobprofile
            job_mis.job_code = code
            job_mis.request_date_mis = date
            job_mis.work_order_number =workorder
            job_mis.insert()
            frappe.db.commit()
        else:
           
            update_mis = frappe.get_doc("Job Register", {"name": docname})
            update_mis.doc_number = name
            update_mis.request_type_mis = "Job MIS"
            update_mis.job_profile_no = jobprofile
            update_mis.job_code = code
            update_mis.request_date_mis = date
            update_mis.work_order_number =workorder
            update_mis.save()
            frappe.db.commit()

      

        return True

    except Exception as e:
        frappe.log_error("Error creating Job Register: {}".format(str(e)))
        frappe.throw("An error occurred while creating Job Register. Please check the log for details.")

    
@frappe.whitelist(allow_guest=True)
def set_state(docname):
    frappe.log_error(docname)
    job_registers = frappe.get_doc("Job Register",docname)
    if job_registers:
        frappe.log_error(job_registers)
        job_registers.status_mis="Request For Approval"
        job_registers.save()
        frappe.db.commit()

           
@frappe.whitelist(allow_guest=True)
def set_approved(docname):
    frappe.log_error(docname)
    job_registers = frappe.get_doc("Job Register",docname)
    if job_registers:
        frappe.log_error(job_registers)
        job_registers.status_mis="Authorized"
        job_registers.save()
        frappe.db.commit()         

@frappe.whitelist(allow_guest=True)
def set_rejected(docname):
    frappe.log_error(docname)
    job_registers = frappe.get_doc("Job Register",docname)
    if job_registers:
        frappe.log_error(job_registers)
        job_registers.status_mis="Rejected"
        job_registers.save()
        frappe.db.commit()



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









# @frappe.whitelist()
# def value_filter():
#     job_profile_codes = frappe.db.get_all('Job Profile', pluck='name', filters={'custom_workflow_state': 'Authorized'})
#     frappe.log_error('Job Profile codes', job_profile_codes)
    
#     job_mis_codes = frappe.db.get_list('Job MIS', pluck='job_request_no')
#     frappe.log_error('Job MIS codes', job_mis_codes)
    
#     res_list = [code for code in job_profile_codes if code not in job_mis_codes]
#     frappe.log_error('Missing codes', res_list)
    
#     return res_list























# @frappe.whitelist()
# def set_address(docname):
#     try:
#         frappe.log_error(f"Attempting to get address for docname: {docname}")

#         query_result = frappe.db.sql(f"""
#             SELECT 
#             A.name,
#             FROM `tabAddress` AS A 
#             INNER JOIN `tabDynamic Link` AS DL 
#             ON DL.parent = A.name 
#             WHERE DL.link_name='{docname}'
#         """, as_dict=True)

#         frappe.log_error(f"Query result: {query_result}")

#         return query_result or []

#     except Exception as e:
#         frappe.log_error(f"Error in set_address: {e}")
#         return []


    
    


    # try:
    #     new_address = frappe.new_doc('Address')
    #     new_address.name = None
    #     new_address.address_title = None
    #     # new_address.address_type = "Billing"
    #     # new_address.address_line1 = ""
    #     # new_address.address_title = ""
    #     # new_address.city = ""
    #     # new_address.country = "India"

    #     new_row = new_address.append('links', {})
    #     new_row.link_doctype = 'Job MIS'
    #     new_row.link_name = docname

    #     new_address.insert(ignore_permissions=True, ignore_links=True,ignore_mandatory=True)
    #     frappe.db.commit()
    #     return True
    # except Exception as e:
    #     frappe.log_error(f"Error: {str(e)}")
    #     return False
