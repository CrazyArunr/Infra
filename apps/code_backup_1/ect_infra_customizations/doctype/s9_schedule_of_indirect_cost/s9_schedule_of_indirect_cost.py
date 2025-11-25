# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class S9ScheduleOfIndirectCost(Document):
	pass


# @frappe.whitelist()
# def formatted_date(date=None):
#     frappe.log_error("type",date)
#     sql_query = """
#        SELECT
#        DATE_FORMAT(SIDC.date, '%b-%y') AS month
#     FROM
#         `tabS9 Schedule Of Indirect Cost Detail` AS SIDC;
#     """
  
#     result = frappe.db.sql(sql_query, {'date': date}, as_dict=True)
#     frappe.log_error("res", result)
#     return result