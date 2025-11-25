# Copyright (c) 2023, tridots and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class JobWarehouse(Document):
    def validate(self):
        value = frappe.db.get_value('Job MIS', filters={'workflow_state': 'Authorized', "job_code":self.job_code_nohub}, pluck='job_code')
        frappe.log_error('list', value)
        if value:
             frappe.log_error('list', value)
          
        else:
            frappe.throw('This document was not submitted because the job mis is in Draft state.')


 

@frappe.whitelist()
def get_job_mis():
    job_mis_codes = frappe.db.get_all('Job MIS', pluck='job_code', filters={'workflow_state': 'Authorized'})
    frappe.log_error('Job MIS codes', job_mis_codes)
    job_warehouse_codes = frappe.db.get_list('Job Warehouse', pluck='job_code_nohub')
    frappe.log_error('Job Warehouse codes', job_warehouse_codes)
    res_list = [code for code in job_mis_codes if code not in job_warehouse_codes]
    frappe.log_error('warehouse',res_list)
    return res_list



 

 

#  set-address & business_unit
@frappe.whitelist()
def getDoc_mis(jobmis=None): 
    frappe.log_error('listgetdoc',jobmis)
    value = frappe.db.get_all('Job MIS', filters={'job_code': jobmis})   
    name=value[0].name
    document= frappe.get_doc("Job MIS",name)  
    frappe.log_error('document',document)
    return document   


@frappe.whitelist(allow_guest=True)
def create_register(docname, warehouse=None, date=None, job_warehouse_code=None,  name=None):
    try:
        exists_job = frappe.db.exists({"doctype": "Job Register", "job_request_no": docname})
        frappe.log_error(exists_job)
        
        if not exists_job:
            job_warehouse = frappe.new_doc("Job Register")
            job_warehouse.doc_number_warehouse = name
            job_warehouse.request_type_warehouse = "Job Warehouse"
            job_warehouse.request_date_warehose = date
            job_warehouse.warehouse_location = warehouse
            job_warehouse.warehouse_code = job_warehouse_code
            job_warehouse.insert()
            frappe.db.commit()
        else:
            update_warehouse = frappe.get_doc("Job Register", {'name': docname})
            update_warehouse.doc_number_warehouse = name
            update_warehouse.request_type_warehouse = "Job Warehouse"
            update_warehouse.request_date_warehose = date
            update_warehouse.warehouse_location = warehouse
            update_warehouse.warehouse_code = job_warehouse_code
            update_warehouse.save()
            frappe.db.commit()

        return True

    except Exception as e:
        frappe.log_error("Error creating Job Register: {}".format(str(e)))
        frappe.throw("An error occurred while creating Job Register. Please check the log for details.")
        
        

# @frappe.whitelist(allow_guest=True)
# def set_address(docname):
#     get_address = frappe.db.get_list('Address',
#         filters={
#             'address_title': docname
#         },
#         fields=['name'],
#         order_by='creation asc',
         
#     )
# return get_address


@frappe.whitelist(allow_guest=True)
def set_state(docname):
    frappe.log_error(docname)
    job_registers = frappe.get_doc("Job Register",docname)
    if job_registers:
        frappe.log_error(job_registers)
        job_registers.status_warehouse="Request For Approval"
        job_registers.save()
        frappe.db.commit()

           
@frappe.whitelist(allow_guest=True)
def set_approved(docname):
    frappe.log_error(docname)
    job_registers = frappe.get_doc("Job Register",docname)
    if job_registers:
        frappe.log_error(job_registers)
        job_registers.status_warehouse="Authorized"
        job_registers.save()
        frappe.db.commit()         

@frappe.whitelist(allow_guest=True)
def set_rejected(docname):
    frappe.log_error(docname)
    job_registers = frappe.get_doc("Job Register",docname)
    if job_registers:
        frappe.log_error(job_registers)
        job_registers.status_warehouse="Rejected"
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
# ------------------------------------
@frappe.whitelist(allow_guest=True)
def create_warehouse(company_name= None, warehouse_name= None):
    try:
        exists_job = frappe.db.exists({"doctype": "Warehouse", "warehouse_name": warehouse_name})
        frappe.log_error(exists_job)
        
        if not exists_job:
            warehouse = frappe.new_doc("Warehouse")
            warehouse.warehouse_name = warehouse_name
            warehouse.is_group = "1"
            warehouse.company = company_name
            warehouse.insert()
            frappe.db.commit()
        else:
            warehouse_update = frappe.get_doc("Warehouse", {'warehouse_name': warehouse_name})
            warehouse_update.warehouse_name = warehouse_name
            warehouse_update.is_group = "1"
            warehouse_update.company = company_name
            warehouse_update.save()
            frappe.db.commit()  

        return True

    except Exception as e:
        frappe.log_error("Error creating Warehouse: {}".format(str(e)))


@frappe.whitelist(allow_guest=True)
def warehouse_filter(company=None):
 
    if not company:
        return []

   
    query = """
        SELECT DL.parent
        FROM `tabDynamic Link` AS DL
        WHERE DL.link_doctype = 'Company'
          AND DL.link_name = %(company)s
          AND DL.parenttype = 'Address'
    """
    result = frappe.db.sql(query, {'company': company}, as_list=1)

   
    return [row[0] for row in result]

    