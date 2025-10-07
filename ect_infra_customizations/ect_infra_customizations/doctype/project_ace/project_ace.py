# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document
from frappe.model.mapper import get_mapped_doc

class ProjectACE(Document):
	pass
# @frappe.whitelist(allow_guest=True)
# def create_revisedBudget(source_name):
  
#     doclist = get_mapped_doc(
#         "Project ACE",
#         source_name, 
#         {
#             "Project ACE": {
#                 "doctype": "Revise Budget Sales"
#             },
        
          
#             "Project Setup Direct Cost Details":{
# 				"doctype": "Revise Budget Sales Detail",
#                 "field_map": {
#                     "boq_no": "boq_no",
#                     "boq_name": "boq_name",
#                     "short_specification": "boq_short_item",
#                     "boq_type":"boq_type",
#                     "unit": "unit",
#                     "cost_family_codename":"cost_family_code",
#                     "quantity": "ace_quantity",
#                     "cost_package_codes":"cost_package_code",
#                     "cost_group_codes":"cost_group_code",
#                     "budget_amount":"ace_amount",
#                     "budgeting_to":"working_type",
                    
                  
#                      }
#                 }
#             },
#         )
#     frappe.log_error("doc",doclist)
#     return doclist


@frappe.whitelist()
def value_filter():
    value = frappe.db.get_all('Project ACE', pluck='project_code')
    frappe.log_error('listv', value)
    resList = []
    for each in value:
        if each:
            resList.append(each)
    return resList   


@frappe.whitelist()
def cost_family(costfamily=None, project=None):
  
    sql_query = """
        SELECT
           SUM(PSDCD.budget_amount) AS budget

        FROM
            `tabProject Setup Direct Cost Details` AS PSDCD
        INNER JOIN
            `tabProject ACE` AS PA
        ON
           PSDCD.parent = PA.name
        WHERE
            PSDCD.cost_family_codename = %(costfamily)s AND PA.name = %(project)s
        Group BY
          PSDCD.cost_family_codename    
    """
    result = frappe.db.sql(sql_query, {'costfamily': costfamily, 'project': project}, as_dict=True)
    frappe.log_error("res", result)
    return result

@frappe.whitelist()
def cost_package(costpackage=None, project=None):
    sql_query = """
        SELECT
            SUM(PSDCD.budget_amount) AS budget
        FROM
            `tabProject Setup Direct Cost Details` AS PSDCD
        INNER JOIN
            `tabProject ACE` AS PA ON PSDCD.parent = PA.name
        WHERE
            PSDCD.cost_package_codes = %(costpackage)s AND PA.name = %(project)s
        GROUP BY
            PSDCD.cost_package_codes

    """
    result = frappe.db.sql(sql_query, {'costpackage': costpackage, 'project': project}, as_dict=True)
    frappe.log_error("res", result)
    return result

@frappe.whitelist()
def cost_group(costgroup=None, project=None):
    sql_query = """
        SELECT
            SUM(PSDCD.budget_amount) AS budget
        FROM
            `tabProject Setup Direct Cost Details` AS PSDCD
        INNER JOIN
            `tabProject ACE` AS PA ON PSDCD.parent = PA.name
        WHERE
            PSDCD.cost_group_codes = %(costgroup)s AND PA.name = %(project)s
        GROUP BY
            PSDCD.cost_group_codes

    """
    result = frappe.db.sql(sql_query, {'costgroup': costgroup, 'project': project}, as_dict=True)
    frappe.log_error("res", result)
    return result

@frappe.whitelist()
def cost_familyindirect(costfamily=None, project=None):
  
    sql_query = """
        SELECT
           SUM(IC.budget) AS budget
        FROM
            `tabIndirect Cost` AS IC
        INNER JOIN
            `tabProject ACE` AS PA
        ON
           IC.parent = PA.name
        WHERE
            IC.cost_family_code = %(costfamily)s AND PA.name = %(project)s
        Group BY
          IC.cost_family_code    
    """
    result = frappe.db.sql(sql_query, {'costfamily': costfamily, 'project': project}, as_dict=True)
    frappe.log_error("res", result)
    return result


@frappe.whitelist()
def cost_packageindirect(costpackage=None, project=None):
  
    sql_query = """
        SELECT
           SUM(IC.budget) AS budget
        FROM
            `tabIndirect Cost` AS IC
        INNER JOIN
            `tabProject ACE` AS PA
        ON
           IC.parent = PA.name
        WHERE
            IC.cost_package = %(costpackage)s AND PA.name = %(project)s
        Group BY
          IC.cost_package    
    """
    result = frappe.db.sql(sql_query, {'costpackage': costpackage, 'project': project}, as_dict=True)
    frappe.log_error("res", result)
    return result

@frappe.whitelist()
def cost_groupindirect(costgroup=None, project=None):
  
    sql_query = """
        SELECT
           SUM(IC.budget) AS budget
        FROM
            `tabIndirect Cost` AS IC
        INNER JOIN
            `tabProject ACE` AS PA
        ON
           IC.parent = PA.name
        WHERE
            IC.cost_group = %(costgroup)s AND PA.name = %(project)s
        Group BY
          IC.cost_group    
    """
    result = frappe.db.sql(sql_query, {'costgroup': costgroup, 'project': project}, as_dict=True)
    frappe.log_error("res", result)
    return result



@frappe.whitelist(allow_guest=True)
def project_setup_directcost_detail(project_setup):
    sql_query = """
        SELECT
           PSDCD.item,
           PSDCD.boq_type,
           PSDCD.boq_name,
           PSDCD.cost_family_codename,
           PSDCD.boq_no,
           PSDCD.items,
           PSDCD.short_specification,
           PSDCD.unit,
           PSDCD.quantity,
           PSDCD.sales_rate,
           PSDCD.amount,
           PSDCD.gst,
           PSDCD.gst_rate,
           PSDCD.net_amount,
           PSDCD.cost_package_type,
           PSDCD.cost_package_codes,
           PSDCD.quantitys,
           PSDCD.sales_rate_basic,
           PSDCD.comment,
           PSDCD.cost_group_codes,
           PSDCD.budget_units,
           PSDCD.budgeting_to,
           PSDCD.budget_amount
        FROM
           `tabProject Setup Direct Cost Details` AS PSDCD
        INNER JOIN
            `tabProject Setup` AS PS
        ON
        PSDCD.parent = PS.name
        WHERE
          PS.name = %(project_setup)s
        ORDER BY
           PSDCD.idx  
    """
    try:
        result = frappe.db.sql(sql_query, {'project_setup': project_setup}, as_dict=True)
        return result
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Error in direct_cost")
        return {"error": str(e)}

@frappe.whitelist(allow_guest=True)
def working_type_supply(project_setup):
    sql_query = """
        SELECT
          WTS.value,
          WTS.weightage,
          WTS.working_type
        FROM
          `tabWorking Type Supply` AS WTS
        INNER JOIN
          `tabProject Setup` AS PS
        ON
          PS.name = WTS.parent  
        WHERE
          PS.name = %(project_setup)s
        ORDER BY
          WTS.idx 
    """
    try:
        result = frappe.db.sql(sql_query, {'project_setup': project_setup}, as_dict=True)
        return result
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Error in working type supply")
        return {"error": str(e)}

@frappe.whitelist(allow_guest=True)
def working_type_service(project_setup):
    sql_query = """
        SELECT
          WTS.value_ser,
          WTS.weightage_ser,
          WTS.working_type_ser
        FROM
          `tabWorking Type Service` AS WTS
        INNER JOIN
          `tabProject Setup` AS PS
        ON
          PS.name = WTS.parent  
        WHERE
          PS.name = %(project_setup)s
        ORDER BY
          WTS.idx 
    """
    try:
        result = frappe.db.sql(sql_query, {'project_setup': project_setup}, as_dict=True)
        return result
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Error in working type supply")
        return {"error": str(e)}

@frappe.whitelist(allow_guest=True)
def working_type_execution(project_setup):
    sql_query = """
        SELECT
          WTE.working_type_exe,
          WTE.weightage_exe,
          WTE.value_exe
        FROM
          `tabWorking Type Execution` AS WTE
        INNER JOIN
          `tabProject Setup` AS PS
        ON
          PS.name = WTE.parent  
        WHERE
          PS.name = %(project_setup)s
        ORDER BY
          WTE.idx 
    """
    try:
        result = frappe.db.sql(sql_query, {'project_setup': project_setup}, as_dict=True)
        return result
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Error in working type supply")
        return {"error": str(e)}

@frappe.whitelist(allow_guest=True)
def working_type_sitc(project_setup):
    sql_query = """
        SELECT
          WTS.working_type_sitc,
          WTS.value_sitc,
          WTS.weightage_sitc
        FROM
          `tabWorking Type SITC` AS WTS
        INNER JOIN
          `tabProject Setup` AS PS
        ON
          PS.name = WTS.parent  
        WHERE
          PS.name = %(project_setup)s
        ORDER BY
          WTS.idx 
    """
    try:
        result = frappe.db.sql(sql_query, {'project_setup': project_setup}, as_dict=True)
        return result
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Error in working type supply")
        return {"error": str(e)}

@frappe.whitelist(allow_guest=True)
def direct_cost_total(project_setup):
    sql_query = """
        SELECT
        PSDCT.boq_no,
        PSDCT.sales_amount,
        PSDCT.cost_amount,
        PSDCT.margin_amount,
        PSDCT.margin
        FROM
          `tabProject Setup Direct Cost Detail Total` AS PSDCT
        INNER JOIN
          `tabProject Setup` AS PS
        ON
          PS.name = PSDCT.parent  
        WHERE
          PS.name = %(project_setup)s
        ORDER BY
          PSDCT.idx 
    """
    try:
        result = frappe.db.sql(sql_query, {'project_setup': project_setup}, as_dict=True)
        return result
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Error in working type supply")
        return {"error": str(e)}


@frappe.whitelist(allow_guest=True)
def direct_cost_abstract_detail(project_setup):
    sql_query = """
        SELECT
           PSAD.boq_no,
           PSAD.boq_type,
           PSAD.boq_name,
           PSAD.boq_short_item,
           PSAD.unit,
           PSAD.qty,
           PSAD.rate,
           PSAD.sales_amount,
           PSAD.budget_amount,
           PSAD.margin,
           PSAD.margin_,
           PSAD.remarks,
           PSAD.command,
           PSAD.attach_file1,
           PSAD.attach_file2,
           PSAD.attach_file3,
           PSAD.description
        FROM
           `tabProject Setup Abstract Detail` AS PSAD
        INNER JOIN
            `tabProject Setup` AS PS
        ON
        PSAD.parent = PS.name
        WHERE
          PS.name = %(project_setup)s
        ORDER BY
           PSAD.idx  
    """
    try:
        result = frappe.db.sql(sql_query, {'project_setup': project_setup}, as_dict=True)
        return result
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Error in direct_cost")
        return {"error": str(e)}

@frappe.whitelist(allow_guest=True)
def indirect_cost_detail(project_setup):
    sql_query = """
        SELECT
          IC.cost_family_code,
          IC.cost_package,
          IC.cost_group,
          IC.unit,
          IC.budget,
          IC.revise_amount,
          IC.utilized_amount,
          IC.balance_amount,
          IC.utilized_quantity,
          IC.cost,
          IC.approved_amount,
          IC.remarks,
          IC.comment
         
        FROM
           `tabIndirect Cost` AS IC
        INNER JOIN
            `tabProject Setup` AS PS
        ON
       IC.parent = PS.name
        WHERE
          PS.name = %(project_setup)s
        ORDER BY
          IC.idx  
    """
    try:
        result = frappe.db.sql(sql_query, {'project_setup': project_setup}, as_dict=True)
        return result
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Error in direct_cost")
        return {"error": str(e)}

@frappe.whitelist(allow_guest=True)
def payment_detail(project_setup):
    sql_query = """
        SELECT
          P.asset_name,
          P.asset_type,
          P.asset_plan,
          P.durations,
          P.charges,
          P.budget_form,
          P.no_of_asset,
          P.unit_of_asset,
          P.cost_of_asset,
          P.remarks,
          P.attach_file1,
          P.attach_file2,
          P.attach_file3,
          P.description
        FROM
           `tabPayment` AS P
        INNER JOIN
            `tabProject Setup` AS PS
        ON
          P.parent = PS.name
        WHERE
          PS.name = %(project_setup)s
        ORDER BY
          P.idx  
    """
    try:
        result = frappe.db.sql(sql_query, {'project_setup': project_setup}, as_dict=True)
        return result
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Error in payment_detail")
        return {"error": str(e)}

@frappe.whitelist(allow_guest=True)
def staffing_detail(project_setup):
    sql_query = """
        SELECT
          S.cadre,
          S.ps_no,
          S.staff_name,
          S.department,
          S.function,
          S.role,
          S.sub_role,
          S.to_be_assigned,
          S.date_of_birth,
          S.experience,
          S.strength,
          S.from_date,
          S.to_date,
          S.duration,
          S.comment,
          S.attach_file1,
          S.attach_file2,
          S.attach_file3,
          S.description
        FROM
           `tabStaffing` AS S
        INNER JOIN
            `tabProject Setup` AS PS
        ON
          S.parent = PS.name
        WHERE
          PS.name = %(project_setup)s
        ORDER BY
          S.idx  
    """
    try:
        result = frappe.db.sql(sql_query, {'project_setup': project_setup}, as_dict=True)
        return result
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Error in staffing_detail")
        return {"error": str(e)}


@frappe.whitelist(allow_guest=True)
def labour_detail(project_setup):
    sql_query = """
        SELECT
          LPSD.projects_type,
          LPSD.projects_name,
          LPSD.category_i,
          LPSD.category_ii,
          LPSD.holiday_list,
          LPSD.month,
          LPSD.no_of_labours_per_day,
          LPSD.total_working_days_per_month
          
        FROM
           `tabLabour Project Setup Details` AS LPSD
        INNER JOIN
            `tabProject Setup` AS PS
        ON
          LPSD.parent = PS.name
        WHERE
          PS.name = %(project_setup)s
        ORDER BY
          LPSD.idx  
    """
    try:
        result = frappe.db.sql(sql_query, {'project_setup': project_setup}, as_dict=True)
        return result
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Error in staffing_detail")
        return {"error": str(e)}
 
@frappe.whitelist(allow_guest=True)
def semiskilled_detail(project_setup):
    sql_query = """
        SELECT
         SD.project_type,
         SD.project_name,
         SD.category,
         SD.category_ii,
         SD.holiday_list,
         SD.month,
         SD.no_of_labours_per_day_01,
         SD.total_working_days_per_month
          
        FROM
           `tabSemiskilled Detail` AS SD
        INNER JOIN
            `tabProject Setup` AS PS
        ON
          SD.parent = PS.name
        WHERE
          PS.name = %(project_setup)s
        ORDER BY
          SD.idx  
    """
    try:
        result = frappe.db.sql(sql_query, {'project_setup': project_setup}, as_dict=True)
        return result
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Error in staffing_detail")
        return {"error": str(e)}   
    
@frappe.whitelist(allow_guest=True)
def unskilled_datails(project_setup):
    sql_query = """
        SELECT
         SD.project_type,
         SD.project_name,
         SD.category,
         SD.category_ii,
         SD.holiday_list,
         SD.month,
         SD.no_of_labours_per_day_01,
         SD.total_working_days_per_month
          
        FROM
           `tabUnskilled Detail` AS SD
        INNER JOIN
            `tabProject Setup` AS PS
        ON
          SD.parent = PS.name
        WHERE
          PS.name = %(project_setup)s
        ORDER BY
          SD.idx  
    """
    try:
        result = frappe.db.sql(sql_query, {'project_setup': project_setup}, as_dict=True)
        return result
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Error in staffing_detail")
        return {"error": str(e)}    

@frappe.whitelist(allow_guest=True)
def create_revisedBudgetsales(source_name):
  
    doclist = get_mapped_doc(
        "Project ACE",
        source_name, 
        {
            "Project ACE": {
                "doctype": "Revised Budget",
                "field_map": {
                      
                      "contract_valuei":"contract_value",
                      "contract_value_basici":"contract_value_basic",
                      "total":"accepted_cost_basic",
                    
                }
            },
        
            "Indirect Cost": {
                "doctype": "Indirect Cost Detail Revise",
                  "field_map": {
                    "cost_family_code": "cost_family_code",
                    "cost_package": "cost_package_code",
                    "cost_group": "cost_group_code",
                    "ace_amount": "budget",
                    "cost": "ace_weightage"
                 
                }
              },
            "Project Setup Direct Cost Details":{
				"doctype": "Revise Budget Detail",
                "field_map": {
                    "boq_no": "boq_no",
                    "boq_name": "boq_name",
                    "boq_short_item": "boq_short_item",
                    "unit": "unit",
                    "quantity": "ace_quantity",
                    "boq_type":"boq_type",
                    "budgeting_to":"working_type",
                    "sales_rate":"ace_rate",
                    "cost_package_codes":"cost_package_code",
                    "cost_group_codes":"cost_group_code",
                    "cost_family_codename":"cost_family_code",
                    "short_specification": "boq_short_item",
                    

                  
                 
                }
			}
         
        },

    )
    return doclist





@frappe.whitelist()
def getcompanyname(project):
    value = frappe.get_doc('Job Register', project)
    frappe.log_error("Value", value)
    return value


