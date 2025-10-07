# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class FeedbackVerification(Document):
	pass

@frappe.whitelist()
def background_verification(employee):
    verification = frappe.db.get_value(
        'Employee Background Verification', 
        {'employee': employee, 'docstatus': 1}, 
        'verification'
    )
    return verification


@frappe.whitelist()
def document_verification(employee):
    verification = frappe.db.get_value(
        'Employee Document', 
        {'name1': employee, 'docstatus': 1}, 
        'verification'
    )
    return verification


@frappe.whitelist()
def education_verification(employee):
    verification = frappe.db.get_value(
        'Employee Education Detail', 
        {'employee': employee, 'docstatus': 1}, 
        'verification'
    )
    return verification