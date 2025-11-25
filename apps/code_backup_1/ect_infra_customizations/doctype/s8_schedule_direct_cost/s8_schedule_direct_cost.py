# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class S8ScheduleDirectCost(Document):
	pass
@frappe.whitelist(allow_guest=True)
def get_previous_value(job=None):
    frappe.log_error("job",job)
    task = frappe.get_list('S8 Schedule Direct Cost',
                           filters={"job_no": job},
                           fields=['cum_planned', 'cum_achieved'],
                           order_by='creation desc')
    if task:
        frappe.log_error("task",task)
        return task[0]
    else:
        return 0
