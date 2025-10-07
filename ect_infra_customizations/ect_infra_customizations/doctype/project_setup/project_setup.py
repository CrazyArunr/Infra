# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt
import calendar
from datetime import datetime
import frappe
from frappe.model.document import Document
from frappe.model.mapper import get_mapped_doc

class ProjectSetup(Document):
    pass



@frappe.whitelist()
def value_filter():
    query = """
        SELECT 
            T.custom_project_code
        FROM 
            `tabTask` AS T
        WHERE 
            T.workflow_state = 'Authorized'
            AND T.custom_project_code NOT IN (
                SELECT PS.project_code 
                FROM `tabProject Setup` AS PS
            )
    """
    result = frappe.db.sql(query, as_dict=False)
    
    project_codes = [row[0] for row in result] if result else []
    
    return project_codes



   
@frappe.whitelist()
def total_direct(name=None):
    data = frappe.db.sql("""
        SELECT
            PSDCD.boq_no,
            PSDCD.amount AS sales_amount,
            SUM(PSDCD.budget_amount) AS cost_amount,
            PSDCD.amount - SUM(PSDCD.budget_amount) AS margin_amount,
            ROUND((PSDCD.amount - SUM(PSDCD.budget_amount)) / PSDCD.amount * 100, 3) AS percentage

        FROM
            `tabProject Setup Direct Cost Details` AS PSDCD
        INNER JOIN
            `tabProject Setup` AS PS
            ON PSDCD.parent = PS.name
        WHERE
            PS.name = %(name)s
        GROUP BY
            PSDCD.boq_no
        """, {"name": name}, as_dict=True)

    return data

    
    
    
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



def get_days_in_month(month_name, year):
    month_name = month_name.capitalize()
    try:
        month_num = list(calendar.month_name).index(month_name)
    except ValueError:
        return None
    
    num_days = calendar.monthrange(year, month_num)[1]
    return num_days




@frappe.whitelist(allow_guest=True)
def Create_projectIndirect(source_name):
    doclist = get_mapped_doc(
        "Project Setup",
        source_name, 
        
        {
            "Project Setup": {
                "doctype": "Project ACE"
               
            },
            "Indirect Cost": {
                "doctype": "Indirect Cost"
            },
            "Payment": {
                "doctype": "Payment"
            },
            "Staffing": {
                "doctype": "Staffing"
            },
           
            "Working Type Execution": {
                "doctype": "Working Type Execution"
            },
            "Working Type Service": {
                "doctype": "Working Type Service"
            },
            "Working Type SITC": {
                "doctype": "Working Type SITC"
            },
            "Working Type Supply": {
                "doctype": "Working Type Supply"
            },
            "Project Setup Direct Cost Details": {
                "doctype": "Project Setup Direct Cost Details"
            }
        }
    )
    return doclist

@frappe.whitelist()
def update_project_setup(project):
    sql_query = """
        SELECT T.name, 
            PSD.boq_type, 
            PSD.boq_name, 
            PSD.cost_family_codename, 
            PSD.boq_no, 
            PSD.items, 
            PSD.short_specification, 
            PSD.units, 
            PSD.quantityi, 
            PSD.sales_ratei, 
            PSD.sales_amount_basic_i, 
            PSD.gsti, 
            PSD.gst_ratei, 
            PSD.net_amounti
        FROM 
        `tabTask` AS T
        INNER JOIN 
        `tabProject Setup Details` AS PSD
        ON 
        PSD.parent = T.name
        WHERE T.custom_project_code = %(project)s
    """
    results = frappe.db.sql(sql_query, {'project': project}, as_dict=True)
    frappe.log_error("res",results)
    return results


@frappe.whitelist()
def abstract_number(project=None, name=None):
    frappe.log_error("abstract", project)
    # doc = frappe.get_doc('Project Setup', name)
    sql_query = """
        SELECT
          PSDC.boq_no,  
          PSDC.boq_type,
          PSDC.boq_name,
          PSDC.short_specification,
          SUM(PSDC.quantitys) AS qty,
          PSDC.unit,
          SUM(PSDC.sales_rate_basic) AS rate,
          PSDC.amount AS sales_amount,
          SUM(PSDC.budget_amount) AS cost_amount
        FROM 
          `tabProject Setup Direct Cost Details` AS PSDC
        INNER JOIN
           `tabProject Setup` AS PS
        ON PS.name = PSDC.parent   
        WHERE 
          PS.project_code = %(project)s AND PS.name = %(name)s
        GROUP BY
          PSDC.boq_no
    """
    results = frappe.db.sql(sql_query, {'project': project,'name':name}, as_dict=True)
    frappe.log_error("res", results)
    return results

    # for result in results:
    #     existing_child = None
    #     for child in doc.get("direct_cost_abstract_detail"):
    #         if child.boq_no == result.get('boq_no'):
    #             frappe.log_error("boq",child.boq_no)
    #             existing_child = child
    #             break

    #     if existing_child:
    #         frappe.log_error("exit", existing_child)
    #         existing_child.boq_no = result.get('boq_no')
    #         existing_child.boq_type = result.get('boq_type')
    #         existing_child.boq_name = result.get('boq_name')
    #         existing_child.boq_short_item = result.get('short_specification')
    #         existing_child.unit = result.get('unit')
    #         existing_child.qty = result.get('qty')
    #         existing_child.rate = result.get('rate')
    #         existing_child.sales_amount = result.get('sales_amount')
    #         existing_child.budget_amount = result.get('cost_amount')
    #         existing_child.margin = result.get('sales_amount') - result.get('cost_amount')
    #         existing_child.margin_ = existing_child.margin / result.get('sales_amount')
    #     else:
    #         child = doc.append("direct_cost_abstract_detail", {})
    #         child.boq_no = result.get('boq_no')
    #         child.boq_type = result.get('boq_type')
    #         child.boq_name = result.get('boq_name')
    #         child.boq_short_item = result.get('short_specification')
    #         child.unit = result.get('unit')
    #         child.qty = result.get('qty')
    #         child.rate = result.get('rate')
    #         child.sales_amount = result.get('sales_amount')
    #         child.budget_amount = result.get('cost_amount')
    #         child.margin = result.get('sales_amount') - result.get('cost_amount')
    #         child.margin_ = child.margin / result.get('sales_amount')

    

















@frappe.whitelist()
def cost_package_type(costtype=None):
    frappe.log_error("type",costtype)
    sql_query = """
        SELECT
            WTAD.working_type,
            WT.working_type_ace
        FROM
            `tabWorking Type ACE Detail` AS WTAD
        INNER JOIN
            `tabWorking Type ACE` AS WT
        ON
            WT.name = WTAD.parent
        WHERE
             WTAD.working_type = %(costtype)s
    """
    result = frappe.db.sql(sql_query, {'costtype': costtype}, as_dict=True)
    frappe.log_error("res", result)
    return result










@frappe.whitelist()
def get_boqName(project):
    task = frappe.get_all("Task", filters={"custom_project_code": project})
    if task:
        task_name = task[0]["name"]
    return task_name

@frappe.whitelist()
def Set_SetupNameBoq(docname=None,BOQName=None):
   document = frappe.get_doc('Task',{'name': BOQName})
   document.custom_project_setup_name = docname
   document.save()
   frappe.db.commit()
   return document
    

# @frappe.whitelist()
# def create_ProjectACE(project=None, docname=None, contract=None):
#     doc = frappe.new_doc('Project ACE')
#     doc.project_code = project
#     doc.project_setup_name = docname
#     doc.contract_value = contract
#     doc.insert()
#     frappe.db.commit()
  

@frappe.whitelist()
def Update_childtableACE(docname=None):
    frappe.log_error("Lists", docname)
    document = frappe.get_doc('Project Setup', {'name': docname})

    sql_query = """
     SELECT 
    PS.cost_amounti AS cost,
    PSD.budgeting_to, 
    PSD.cost_package_type, 
    PSD.working_type,
    SUM(PSD.budget_amount) AS total_budget_amount
    FROM 
        `tabProject Setup` AS PS
    INNER JOIN 
        `tabProject Setup Direct Cost Details` AS PSD ON PSD.parent = PS.name
    WHERE
        PS.name = %(docname)s 
    GROUP BY 
        PSD.budgeting_to, PSD.cost_package_type;


    """
    results = frappe.db.sql(sql_query, {'docname': docname}, as_dict=True)
    return results


@frappe.whitelist()
def get_name_cost_package(costtype=None):
    return frappe.db.get_list('Cost Package',
        filters={
            'cost_type': costtype
        },
        fields=['working_type', 'working_category', 'works_name_main']
    )


@frappe.whitelist()
def get_name_cost_packagework(costtype=None,workingtype=None):
    return frappe.db.get_list('Cost Package',
        filters={
            'cost_type': costtype,
            'working_type':workingtype
        },
        fields=['working_type', 'working_category', 'works_name_main']
    )

@frappe.whitelist()
def get_name_cost_packagecat(costtype=None,workingtype=None,category=None):
    return frappe.db.get_list('Cost Package',
        filters={
            'cost_type': costtype,
            'working_type':workingtype,
            'working_category':category
        },
        fields=['working_type', 'working_category', 'works_name_main']
    )

@frappe.whitelist()
def get_name_cost_packagename(costtype=None,workingtype=None,category=None,workname=None):
    return frappe.db.get_list('Cost Package',
        filters={
            'cost_type': costtype,
            'working_type':workingtype,
            'working_category':category,
            'works_name_main':workname
        },
        fields=['name']
    )



@frappe.whitelist()
def get_name_cost_groupcatgoryi(category=None):
    return frappe.db.get_list('Cost Group',
        filters={
            'work_sub_category': category
        },
        fields=['work_sub_category', 'work_sub_category_ii', 'work_sub_category_iii']
    )



@frappe.whitelist()
def get_name_cost_groupcatgoryii(category=None, categoryii=None):
    frappe.log_error("category", category)
    frappe.log_error("ii", categoryii)
    
    result = frappe.db.get_list('Cost Group',
                                filters={
                                    'work_sub_category': category,
                                    'work_sub_category_ii': categoryii
                                },
                                fields=['work_sub_category_iii']
                                )
    frappe.log_error("res", result)
    return result

@frappe.whitelist()
def get_name_cost_groupcatgoryiii(category=None, categoryii=None, categoryiii=None):
    unit = frappe.db.get_list('Cost Group',
                              filters={
                                  'work_sub_category': category,
                                  'work_sub_category_ii': categoryii,
                                  'work_sub_category_iii': categoryiii
                              },
                              fields=['unit']
                              )
    frappe.log_error("unit", unit)
    return unit

@frappe.whitelist()
def get_name_cost_groupname(category=None, categoryii=None, categoryiii=None,unit=None):
    name = frappe.db.get_list('Cost Group',
                              filters={
                                  'work_sub_category': category,
                                  'work_sub_category_ii': categoryii,
                                  'work_sub_category_iii': categoryiii,
                                  'unit':unit
                              },
                              fields=['name']
                              )
    frappe.log_error("nameg",name)
    return name






@frappe.whitelist(allow_guest=True)
def Create_ProjectRegister(project=None, creator=None, jobcode=None, docname=None):
    try:
        exists_job = frappe.db.exists("Project Setup Register", {"request_no": docname})
        frappe.log_error(docname)
        if not exists_job:
           project_setup = frappe.new_doc('Project Setup Register')
           project_setup.request_no = docname
           project_setup.type = "Project Setup"
           project_setup.creator_name= creator
           project_setup.job_code = jobcode
           project_setup.insert()
           frappe.db.commit()
        else:
           update_project_setup = frappe.get_doc("Project Setup Register", docname)
           update_project_setup.request_no =docname
           update_project_setup.type = "Project Setup"
           update_project_setup.creator_name= creator
           update_project_setup.job_code = jobcode
           update_project_setup.save()
           frappe.db.commit()

        return True

    except Exception as e:
        frappe.log_error("Error creating project Register: {}".format(str(e)))
        frappe.throw("An error occurred while creating Project Setup Register.")



@frappe.whitelist(allow_guest=True)
def set_State(project):
    project_registers = frappe.get_doc("Project Setup Register", project)
    if project_registers:
        project_registers.status= "Request For Approval"
        project_registers.save()
        frappe.db.commit()

        
        
@frappe.whitelist(allow_guest=True)
def set_Approved(project):
    
    project_registers = frappe.get_doc("Project Setup Register",project)
    if project_registers:
        project_registers.status="Authorized"
        project_registers.save()
        frappe.db.commit()
        
@frappe.whitelist(allow_guest=True)
def set_Rejected(project):
   
    project_registers = frappe.get_doc("Project Setup Register",project)
    if project_registers:
        project_registers.status="Rejected"
        project_registers.save()
        frappe.db.commit()

@frappe.whitelist(allow_guest=True)
def set_Resent(project):
   
    project_registers = frappe.get_doc("Project Setup Register",project)
    if project_registers:
        project_registers.status="Resend"
        project_registers.save()
        frappe.db.commit()
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
#     @frappe.whitelist()
# def holiday_calculation01(holiday=None, month=None):
#     if not (holiday and month):
#         return None

#     current_year = datetime.now().year
#     days_in_month = get_days_in_month(month, current_year)

#     frappe.log_error("year", current_year)
#     frappe.log_error("Month", month)
#     frappe.log_error("Holiday", holiday)
#     frappe.log_error("days", days_in_month)

#     sql_query = """
#         SELECT 
#             COUNT(*) AS count
#         FROM 
#             `tabHoliday` AS H
#         WHERE
#             H.parent = %(holiday)s AND MONTHNAME(H.holiday_date) = %(month)s
#     """

#     result = frappe.db.sql(sql_query, {'month': month, 'holiday': holiday}, as_dict=True)
#     if result:
#         holiday_count = result[0].get('count', 0)
#         calculated = days_in_month - holiday_count
#         frappe.log_error("calculated", calculated)
#         return calculated

#     return None






# @frappe.whitelist()
# def holiday_calculation02(holiday=None, month=None):
#     if not (holiday and month):
#         return None

#     current_year = datetime.now().year
#     days_in_month = get_days_in_month(month, current_year)

#     frappe.log_error("year", current_year)
#     frappe.log_error("Month", month)
#     frappe.log_error("Holiday", holiday)
#     frappe.log_error("days", days_in_month)

#     sql_query = """
#         SELECT 
#             COUNT(*) AS count
#         FROM 
#             `tabHoliday` AS H
#         WHERE
#             H.parent = %(holiday)s AND MONTHNAME(H.holiday_date) = %(month)s
#     """

#     result = frappe.db.sql(sql_query, {'month': month, 'holiday': holiday}, as_dict=True)
#     if result:
#         holiday_count = result[0].get('count', 0)
#         calculated = days_in_month - holiday_count
#         frappe.log_error("calculated", calculated)
#         return calculated

#     return None
   
       
#     @frappe.whitelist()
# def holiday_calculationapprover02(holiday=None, month=None):
#     if not (holiday and month):
#         return None

#     current_year = datetime.now().year
#     days_in_month = get_days_in_month(month, current_year)

#     frappe.log_error("year", current_year)
#     frappe.log_error("Month", month)
#     frappe.log_error("Holiday", holiday)
#     frappe.log_error("days", days_in_month)

#     sql_query = """
#         SELECT 
#             COUNT(*) AS count
#         FROM 
#             `tabHoliday` AS H
#         WHERE
#             H.parent = %(holiday)s AND MONTHNAME(H.holiday_date) = %(month)s
#     """

#     result = frappe.db.sql(sql_query, {'month': month, 'holiday': holiday}, as_dict=True)
#     if result:
#         holiday_count = result[0].get('count', 0)
#         calculated = days_in_month - holiday_count
#         frappe.log_error("calculated", calculated)
#         return calculated

#     return None


# @frappe.whitelist()
# def holiday_calculationapprover03(holiday=None, month=None):
    # if not (holiday and month):
    #     return None

    # current_year = datetime.now().year
    # days_in_month = get_days_in_month(month, current_year)

    # frappe.log_error("year", current_year)
    # frappe.log_error("Month", month)
    # frappe.log_error("Holiday", holiday)
    # frappe.log_error("days", days_in_month)

    # sql_query = """
    #     SELECT 
    #         COUNT(*) AS count
    #     FROM 
    #         `tabHoliday` AS H
    #     WHERE
    #         H.parent = %(holiday)s AND MONTHNAME(H.holiday_date) = %(month)s
    # """

    # result = frappe.db.sql(sql_query, {'month': month, 'holiday': holiday}, as_dict=True)
    # if result:
    #     holiday_count = result[0].get('count', 0)
    #     calculated = days_in_month - holiday_count
    #     frappe.log_error("calculated", calculated)
    #     return calculated

    # return None
   
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
        # @frappe.whitelist()





# def get_name_cost_package(costtype=None):
#     values = frappe.db.get_all('Cost Package',
#                                 filters={
#                                     'cost_type': costtype
#                                 },
#                                 fields=['working_type', 'working_category', 'works_name_main'])

#     resList = []
#     for value in values:
#         if value:
#             resList.append({
#                 'working_type': value.get('working_type'),
#                 'working_category': value.get('working_category'),
#                 'works_name_main': value.get('works_name_main')
#             })

#     return resList
# @frappe.whitelist()
# def get_name_cost_package(costtype=None):
#     values = frappe.db.get_all('Cost Package',
#                                 filters={
#                                     'cost_type': costtype
#                                 },
#                                 fields=['working_type', 'working_category', 'works_name_main'])

#     working_types = [value.get('working_type') for value in values if value.get('working_type')]
    
#     return working_types


# @frappe.whitelist(allow_guest=True)
# def create_register(docname=None, creator=None, jobcode=None):
#     try:
#         exists_job = frappe.db.exists({"doctype": "Project Management Register", "project_setup_request_no2": docname})
#         frappe.log_error(exists_job)
        
#         if not exists_job:
#             plan_register = frappe.new_doc('Project Management Register')
#             plan_register.project_startup_request_no = docname
#             plan_register.type = "Project Setup"
#             plan_register.creator_name= creator
#             plan_register.job_code = jobcode
#             plan_register.insert()
#             frappe.db.commit()
#         else:
#             update_plan = frappe.get_doc('Project Management Register', {'name': docname})
#             update_plan.project_startup_request_no = docname
#             update_plan.type = "Plan Startup"
#             update_plan.creator_name= creator
#             update_plan.job_code = jobcode
#             update_plan.save()
#             frappe.db.commit()

#         return True

#     except Exception as e:
#         frappe.log_error("Error creating project Register: {}".format(str(e)))
#         frappe.throw("An error occurred while creating Project Management Register.")











  # sql_query = """
    # SELECT PSD.budgeting_to, PSD.cost_package_type, SUM(PSD.budget_amount) AS total_budget_amount
    # FROM `tabProject Setup` AS PS
    # INNER JOIN `tabProject Setup Direct Cost Details` AS PSD ON PSD.parent = PS.name
    # LEFT JOIN `tabProject ACE` AS PA ON PS.name = PA.project_setup_name
    # WHERE PA.project_setup_name = %(docname)s
    # GROUP BY PSD.budgeting_to, PSD.cost_package_type
    # """

    # results = frappe.db.sql(sql_query, {'docname': docname}, as_dict=True)
    # frappe.log_error('Listsre', results)

    # for result in results:
    #     cost_package_type = result.get('cost_package_type')
    #     if cost_package_type == "Supply":
    #         child = doc.append('working_type_supply', {})
    #         child.working_type = result.get('budgeting_to')
    #         child.value = result.get('total_budget_amount')
    #     elif cost_package_type == "Execution":
    #         child = doc.append('working_type_execution', {})
    #         child.working_type = result.get('budgeting_to')
    #         child.value = result.get('total_budget_amount')
    #     elif cost_package_type == "Supply/Inspection/Testing/Commisioning":
    #         child = doc.append('working_type_sitc', {})
    #         child.working_type = result.get('budgeting_to')
    #         child.value = result.get('total_budget_amount')
    #     elif cost_package_type == "Service":
    #         child = doc.append('working_type_service', {})
    #         child.working_type = result.get('budgeting_to')
    #         child.value = result.get('total_budget_amount')

    # doc.insert()
    # frappe.db.commit()





































#   frappe.log_error("res", results)

#     for result in results:
#         cost_package_type = result.get('cost_package_type')
#         working_type = result.get('working_type')
#         frappe.log_error("working", working_type)
#         if cost_package_type == "Execution":
#             existing_child = None
#             for child in document.get("working_type_execution"):
#                 if child.working_type_exe == result.get('budgeting_to'):
#                     existing_child = child
#                     break

#             if existing_child:
#                 existing_child.value_exe = result.get('total_budget_amount')
#                 existing_child.weightage_exe = result.get('weightage')
#             else:
#                 child = document.append("working_type_execution", {})
#                 child.working_type_exe = result.get('budgeting_to')
#                 child.value_exe = result.get('total_budget_amount')
#                 child.weightage_exe = result.get('weightage')

#         elif cost_package_type == "Supply":
#             existing_child = None
#             for child in document.get("working_type_supply"):
#                 if child.working_type == result.get('budgeting_to'):
#                     existing_child = child
#                     break

#             if existing_child:
#                 existing_child.value = result.get('total_budget_amount')
#                 existing_child.weightage = result.get('weightage')
#             else:
#                 child = document.append("working_type_supply", {})
#                 child.working_type = result.get('budgeting_to')
#                 child.value = result.get('total_budget_amount')
#                 child.weightage = result.get('weightage')

#         elif cost_package_type == "Supply/Inspection/Testing/Commisioning":
#             existing_child = None
#             for child in document.get("working_type_sitc"):
#                 if child.working_type_sitc == result.get('budgeting_to'):
#                     existing_child = child
#                     break

#             if existing_child:
#                 existing_child.value_sitc = result.get('total_budget_amount')
#                 existing_child.weightage_sitc = result.get('weightage')
#             else:
#                 child = document.append("working_type_sitc", {})
#                 child.working_type_sitc = result.get('budgeting_to')
#                 child.value_sitc = result.get('total_budget_amount')
#                 child.weightage_sitc = result.get('weightage')

#         elif cost_package_type == "Service":
#             existing_child = None
#             for child in document.get("working_type_service"):
#                 if child.working_type_ser == result.get('budgeting_to'):
#                     existing_child = child
#                     break

#             if existing_child:
#                 existing_child.value_ser = result.get('total_budget_amount')
#                 existing_child.weightage_ser = result.get('weightage')
#             else:
#                 child = document.append("working_type_service", {})
#                 child.working_type_ser = result.get('budgeting_to')
#                 child.value_ser = result.get('total_budget_amount')
#                 child.weightage_ser = result.get('weightage')

#     document.save()
#     frappe.db.commit()










































#  LEFT JOIN `tabProject ACE` AS PA ON PS.name = PA.project_setup_name
#         WHERE PA.project_setup_name = %(docname)s
# @frappe.whitelist()
# def create_ProjectACE(project=None, docname=None):
#     doc = frappe.new_doc('Project ACE')
#     doc.project_code = project
#     doc.project_setup_name = docname

#     sql_query = """
#         SELECT PSD.budgeting_to, SUM(PSD.budget_amount) AS total_budget_amount
#         FROM `tabProject Setup` AS PS
#         INNER JOIN `tabProject Setup Direct Cost Details` AS PSD
#         ON PSD.parent = PS.name
#         LEFT JOIN `tabProject ACE` AS PA ON PS.name = PA.project_setup_name
      
#         GROUP BY PSD.budgeting_to;
#     """

#     results = frappe.db.sql(sql_query, as_dict=True)


#     for result in results:
       
#             child = doc.append('working_type_execution', {})
         
#             child.value = result['total_budget_amount']

#     doc.insert()
#     frappe.db.commit()




   













# child.working_type = work
    # Execution = ["Execution -Material", "Execution -Workmen", "Execution -P&M"]
    #  for work in Execution:

#  {'docname': docname},

#   WHERE PA.project_setup_name = %(docname)s



















































# @frappe.whitelist()
# def update_project_setup(project, search):
#     task = frappe.get_all("Task", filters={"project_code": project}, fields=["name"])

#     if task:
#         task_name = task[0]["name"]
#         task_doc = frappe.get_doc("Task", task_name)
#         boq_details = task_doc.get("boq_details")
#         search_value = boq_details[0].boq_no if boq_details else None
#         if search_value:
#             return boq_details
#         else:
#             return "No boq_details found for the first task of project code: {}".format(project)
#     else:
#         return "No tasks found for project code: {}".format(project)


















# @frappe.whitelist()
# def create_ProjectACE(project=None, docname=None):
#     doc = frappe.new_doc('Project ACE')
#     doc.project_code = project
#     doc.project_setup_name = docname

#     sql_query = """
#         SELECT PSD.budgeting_to, SUM(PSD.budget_amount) AS total_budget_amount
#         FROM `tabProject Setup` AS PS
#         INNER JOIN `tabProject Setup Direct Cost Details` AS PSD
#         ON PSD.parent = PS.name
#         LEFT JOIN `tabProject ACE` AS PA ON PS.name = PA.project_setup_name
#         WHERE PA.project_setup_name = %(docname)s
#         GROUP BY PSD.budgeting_to;
#     """

#     results = frappe.db.sql(sql_query, {'docname': docname}, as_dict=True)
#     Execution = ["Execution -Material", "Execution -Workmen", "Execution -P&M"]
#     for result in results:
        
#         child = doc.append('working_type_execution', {})
#         child.working_type = 
        

#     doc.insert()
#     frappe.db.commit()