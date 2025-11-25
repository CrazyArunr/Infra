# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt
import frappe
from frappe.model.document import Document

class JobRegister(Document):
	pass

@frappe.whitelist()
def set_status(docname):
    frappe.log_error(set_status)
    job_profile = frappe.get_doc("Job Profile",docname)
    if job_profile:
        frappe.log_error(job_profile)
        job_profile.workflow_state="Resended"
        job_profile.save()
        frappe.db.commit()
@frappe.whitelist()
def set_job_mis_status(docname):
    frappe.log_error(set_job_mis_status)
    job_mis = frappe.get_doc("Job MIS", docname)
    if job_mis:
        frappe.log_error(job_mis)
        job_mis.workflow_state = "Resended"
        job_mis.save()
        frappe.db.commit()

@frappe.whitelist()
def set_job_warehouse_status(docname):
    frappe.log_error(set_job_warehouse_status)
    job_warehouse = frappe.get_doc("Job Warehouse", docname)
    if job_warehouse:
        frappe.log_error(job_warehouse)
        job_warehouse.workflow_state = "Resended"
        job_warehouse.save()
        frappe.db.commit()
        
        
# @frappe.whitelist()
# def set_status(doctype, docname):
#     if doctype == "Job Profile":
#         set_workflow_state("Job Profile", docname)
#     elif doctype == "Job MIS":
#         set_workflow_state("Job MIS", docname)
#     elif doctype == "Job Warehouse":
#         set_workflow_state("Job Warehouse", docname)

# def set_workflow_state(doctype, docname):
#     doc = frappe.get_doc(doctype, docname)
#     if doc:
#         doc.workflow_state = "Resended"
#         doc.save()
#         frappe.db.commit()
#         frappe.log_error(f"{doctype} - {docname} workflow state set to Resended")
        