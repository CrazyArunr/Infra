# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt
import json
import calendar
from datetime import datetime
import frappe
from frappe.model.document import Document

class BudgetAllocation(Document):
    pass

@frappe.whitelist()
def value_filter():
    value = frappe.db.get_all('Budget Allocation', pluck='custom_project_code')
    frappe.log_error('listv', value)
    resList = []
    for each in value:
        if each:
            resList.append(each)
    return resList

@frappe.whitelist(allow_guest=True)
def getproject_data(project=None):
    sql_query = """
        SELECT
         PSD.contract_value,
         PSD.request_amount,
         PSD.sanctioned_amount,
         PSD.provisoned_amount,
         PSD.committed_amount,
         PSD.balance_amount,
         PSD.elapsed,
         PSD.over_run,
         PSD.edition,
         PSD.edition_date,
         PSD.project_startup_request_no,
         PSD.amendment__no
        FROM 
          `tabPlan Startup Detail` AS PSD
        INNER JOIN
           `tabProject` AS P
        ON P.name = PSD.parent 
        WHERE 
          P.name = %(project)s
    """
    results = frappe.db.sql(sql_query, {'project': project}, as_dict=True)
    frappe.log_error("res", results)
    return results






@frappe.whitelist()
def holiday_calculation(holiday=None, month=None):
    if not (holiday and month):
        return None

    current_year = datetime.now().year
    days_in_month = get_days_in_month(month, current_year)

    frappe.log_error("year", current_year)
    frappe.log_error("Month", month)
    frappe.log_error("Holiday", holiday)
    frappe.log_error("days", days_in_month)

    sql_query = """
        SELECT 
            COUNT(*) AS count
        FROM 
            `tabHoliday` AS H
        WHERE
            H.parent = %(holiday)s AND MONTHNAME(H.holiday_date) = %(month)s
    """

    result = frappe.db.sql(sql_query, {'month': month, 'holiday': holiday}, as_dict=True)
    if result:
        holiday_count = result[0].get('count', 0)
        calculated = days_in_month - holiday_count
        frappe.log_error("calculated", calculated)
        return calculated

    return None

@frappe.whitelist()
def holiday_calculation01(holiday=None, month=None):
    if not (holiday and month):
        return None

    current_year = datetime.now().year
    days_in_month = get_days_in_month(month, current_year)

    frappe.log_error("year", current_year)
    frappe.log_error("Month", month)
    frappe.log_error("Holiday", holiday)
    frappe.log_error("days", days_in_month)

    sql_query = """
        SELECT 
            COUNT(*) AS count
        FROM 
            `tabHoliday` AS H
        WHERE
            H.parent = %(holiday)s AND MONTHNAME(H.holiday_date) = %(month)s
    """

    result = frappe.db.sql(sql_query, {'month': month, 'holiday': holiday}, as_dict=True)
    if result:
        holiday_count = result[0].get('count', 0)
        calculated = days_in_month - holiday_count
        frappe.log_error("calculated", calculated)
        return calculated

    return None






@frappe.whitelist()
def holiday_calculation02(holiday=None, month=None):
    if not (holiday and month):
        return None

    current_year = datetime.now().year
    days_in_month = get_days_in_month(month, current_year)

    frappe.log_error("year", current_year)
    frappe.log_error("Month", month)
    frappe.log_error("Holiday", holiday)
    frappe.log_error("days", days_in_month)

    sql_query = """
        SELECT 
            COUNT(*) AS count
        FROM 
            `tabHoliday` AS H
        WHERE
            H.parent = %(holiday)s AND MONTHNAME(H.holiday_date) = %(month)s
    """

    result = frappe.db.sql(sql_query, {'month': month, 'holiday': holiday}, as_dict=True)
    if result:
        holiday_count = result[0].get('count', 0)
        calculated = days_in_month - holiday_count
        frappe.log_error("calculated", calculated)
        return calculated

    return None


@frappe.whitelist()
def holiday_calculationapprover(holiday=None, month=None):
    if not (holiday and month):
        return None

    current_year = datetime.now().year
    days_in_month = get_days_in_month(month, current_year)

    frappe.log_error("year", current_year)
    frappe.log_error("Month", month)
    frappe.log_error("Holiday", holiday)
    frappe.log_error("days", days_in_month)

    sql_query = """
        SELECT 
            COUNT(*) AS count
        FROM 
            `tabHoliday` AS H
        WHERE
            H.parent = %(holiday)s AND MONTHNAME(H.holiday_date) = %(month)s
    """

    result = frappe.db.sql(sql_query, {'month': month, 'holiday': holiday}, as_dict=True)
    if result:
        holiday_count = result[0].get('count', 0)
        calculated = days_in_month - holiday_count
        frappe.log_error("calculated", calculated)
        return calculated

    return None


@frappe.whitelist()
def holiday_calculationapprover02(holiday=None, month=None):
    if not (holiday and month):
        return None

    current_year = datetime.now().year
    days_in_month = get_days_in_month(month, current_year)

    frappe.log_error("year", current_year)
    frappe.log_error("Month", month)
    frappe.log_error("Holiday", holiday)
    frappe.log_error("days", days_in_month)

    sql_query = """
        SELECT 
            COUNT(*) AS count
        FROM 
            `tabHoliday` AS H
        WHERE
            H.parent = %(holiday)s AND MONTHNAME(H.holiday_date) = %(month)s
    """

    result = frappe.db.sql(sql_query, {'month': month, 'holiday': holiday}, as_dict=True)
    if result:
        holiday_count = result[0].get('count', 0)
        calculated = days_in_month - holiday_count
        frappe.log_error("calculated", calculated)
        return calculated

    return None


@frappe.whitelist()
def holiday_calculationapprover03(holiday=None, month=None):
    if not (holiday and month):
        return None

    current_year = datetime.now().year
    days_in_month = get_days_in_month(month, current_year)

    frappe.log_error("year", current_year)
    frappe.log_error("Month", month)
    frappe.log_error("Holiday", holiday)
    frappe.log_error("days", days_in_month)

    sql_query = """
        SELECT 
            COUNT(*) AS count
        FROM 
            `tabHoliday` AS H
        WHERE
            H.parent = %(holiday)s AND MONTHNAME(H.holiday_date) = %(month)s
    """

    result = frappe.db.sql(sql_query, {'month': month, 'holiday': holiday}, as_dict=True)
    if result:
        holiday_count = result[0].get('count', 0)
        calculated = days_in_month - holiday_count
        frappe.log_error("calculated", calculated)
        return calculated

    return None

def get_days_in_month(month_name, year):
    month_name = month_name.capitalize()
    try:
        month_num = list(calendar.month_name).index(month_name)
    except ValueError:
        return None
    
    num_days = calendar.monthrange(year, month_num)[1]
    return num_days





    
    
@frappe.whitelist()
def value_filter():
    value = frappe.db.get_all('Budget Allocation', pluck='custom_project_code')
    resList = []
    for each in value:
        if each:
            resList.append(each)
    return resList


@frappe.whitelist(allow_guest=True)
def Create_ProjectRegister(project=None, creator=None, jobcode=None, docname=None):
    try:
        exists_job = frappe.db.exists("Project Management Register", {"project_startup_request_no": project})
      
        frappe.log_error(docname)
       
        
        if not exists_job:
            plan_register = frappe.new_doc('Project Management Register')
            plan_register.project_startup_request_no = project
            plan_register.budget_allocation_request_no = docname
            plan_register.budget_allocation_type = "Project Startup- Budget Allocation"
            plan_register.budget_allocation_creater_name = creator
            plan_register.budget_allocation_job_code = jobcode
            plan_register.budget_allocation_status = "Request For Approval"
            plan_register.insert()
            frappe.db.commit()
        else:
            update_plan = frappe.get_doc("Project Management Register", project)
            update_plan.budget_allocation_request_no = docname
            update_plan.budget_allocation_type = "Project Startup- Budget Allocation"
            update_plan.budget_allocation_creater_name = creator
            update_plan.budget_allocation_job_code = jobcode
            update_plan.budget_allocation_status = "Request For Approval"
            update_plan.save()
            frappe.db.commit()

        return True

    except Exception as e:
        frappe.log_error("Error creating project Register: {}".format(str(e)))
        frappe.throw("An error occurred while creating Project Management Register.")



# @frappe.whitelist(allow_guest=True)
# def set_State(project):
#     project_registers = frappe.get_doc("Project Management Register", project)
#     if project_registers:
#         project_registers.budget_allocation_status = "Request For Approval"
#         project_registers.save()
#         frappe.db.commit()

        
        
@frappe.whitelist(allow_guest=True)
def set_Approved(project):
    
    project_registers = frappe.get_doc("Project Management Register",project)
    if project_registers:
        project_registers.budget_allocation_status="Authorized"
        project_registers.save()
        frappe.db.commit()
        
@frappe.whitelist(allow_guest=True)
def set_Rejected(project):
   
    project_registers = frappe.get_doc("Project Management Register",project)
    if project_registers:
        project_registers.budget_allocation_status="Rejected"
        project_registers.save()
        frappe.db.commit()

@frappe.whitelist(allow_guest=True)
def set_Resent(project):
   
    project_registers = frappe.get_doc("Project Management Register",project)
    if project_registers:
        project_registers.budget_allocation_status="Resend"
        project_registers.save()
        frappe.db.commit()












































# @frappe.whitelist()
# def holiday_calculation(dictList):
#     dict_list = json.loads(dictList)
#     results = []

#     for dictItem in dict_list:
#         month = dictItem.get('month')
#         month1 = dictItem.get('month_02')
#         month2 = dictItem.get('month_03')
#         holiday = dictItem.get('holiday')
       
#         current_year = datetime.now().year
#         days_in_month = get_days_in_month(month, current_year)
#         # days_in_month1 = get_days_in_month(month1, current_year)
#         # days_in_month2 = get_days_in_month(month2, current_year)

#         frappe.log_error("year", current_year)
#         frappe.log_error("Month", month)
#         frappe.log_error("Holiday", holiday)
#         frappe.log_error("days", days_in_month)

#         sql_query = """
#             SELECT 
#                 COUNT(*) AS count
#             FROM 
#                 `tabHoliday` AS H
#             WHERE
#                 H.parent = %(holiday)s AND MONTHNAME(H.holiday_date) = %(month)s
#         """

#         result = frappe.db.sql(sql_query, {'month': month, 'holiday': holiday}, as_dict=True)
#         if result:
#             for res in result:
#                 holiday_count = res['count']
#                 calculated = days_in_month - holiday_count
#                 frappe.log_error("calculated", calculated)
#                 results.append(calculated)

        
#     return results














# result1 = frappe.db.sql(sql_query, {'month': month1, 'holiday': holiday}, as_dict=True)
#         if result1:
#             for res in result1:
#                 holiday_count1 = res['count']
#                 calculated1 = days_in_month1 - holiday_count1
#                 frappe.log_error("calculated1", calculated1)
#                 results.append(calculated1)

#         result2 = frappe.db.sql(sql_query, {'month': month2, 'holiday': holiday}, as_dict=True)
#         if result2:
#             for res in result2:
#                 holiday_count2 = res['count']
#                 calculated2 = days_in_month2 - holiday_count2
#                 frappe.log_error("calculated2", calculated2)
#                 results.append(calculated2)









# @frappe.whitelist(allow_guest=True)
# def create_budget(jobcode=None):
#     doc = frappe.get_doc('Project', {'job_code': jobcode})
#     child_table_entries = doc.get('plan_startup_detail')
#     child_table = doc.append('plan_startup_detail', {})
#     child_table.contract_value = child_table_entries.contract_value 
#     doc.save()
#     frappe.db.commit()
