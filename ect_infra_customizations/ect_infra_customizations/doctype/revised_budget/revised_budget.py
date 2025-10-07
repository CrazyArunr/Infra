# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document
from frappe.model.mapper import get_mapped_doc

class RevisedBudget(Document):
	pass

# @frappe.whitelist(allow_guest=True)
# def revise_value(project_code=None):
#   sql_query = """
#          SELECT
#             RBS.revice_contract_value_basic,
#             RBS.revice_contract_value_basic_tax,
#             RBS.revise_budget_margin,
#             RBS.revise_margin_
#             FROM
#             `tabRevise Budget Sales` AS RBS
#             WHERE
#             RBS.project_code = %(project_code)s
          
#             """
#   res = frappe.db.sql(sql_query,{'project_code':project_code}, as_dict= True)
#   if res:
#      return res
#   else :
       
#         return 0






@frappe.whitelist(allow_guest=True)
def get_previous_month(project=None):
    sql_query = """
         SELECT
            RB.present_jcr_month,
            RB.present_jcr_last_date
            FROM
            `tabRevised Budget` AS RB
            WHERE
            RB.project_code = %(project)s
            ORDER BY
            RB.creation DESC
            """
    res = frappe.db.sql(sql_query,{'project':project}, as_dict= True)
    if res:
     return res
    else :
       
        return 0
    
@frappe.whitelist(allow_guest=True)
def getacedata_direct(project=None):
    sql_query = """
        SELECT
         RBS.revice_contract_value_basic,
         RBS.revice_contract_value_basic_tax,
         RBSD.boq_no,  
         RBSD.boq_type,
         RBSD.boq_name,
         RBSD.boq_short_item,
         RBSD.cost_family_code,
         RBSD.cost_package_code,
         RBSD.cost_group_code,
         RBSD.working_type,
         RBSD.unit,
         RBSD.ace_quantity,
         RBSD.ace_rate,
         RBSD.ace_amount,
         RBSD.original_estimate_for_revised_quantity,
         RBSD.original_estimate_for_revised_rate,
         RBSD.total
        
        FROM 
          `tabRevise Budget Sales Detail` AS RBSD
        INNER JOIN
           `tabRevise Budget Sales` AS RBS
        ON RBS.name = RBSD.parent
        WHERE 
          RBS.project_code = %(project)s
        ORDER BY
        RBSD.idx  
    """
    results = frappe.db.sql(sql_query, {'project': project}, as_dict=True)
    frappe.log_error("res", results)
    return results
  
  
# @frappe.whitelist(allow_guest=True)
# def get_revisevalue(project=None):
#     sql_query = """
#         SELECT
#             RBS.revice_contract_value_basic,
#             RBS.revice_contract_value_basic_tax
#         FROM 
#             `tabRevise Budget Sales` AS RBS
#         WHERE
#            RBS.project_code = %(project)s
#         """
#     results = frappe.db.sql(sql_query, {'project': project}, as_dict=True)
#     frappe.log_error("revice", results)
#     return results




@frappe.whitelist(allow_guest=True)
def get_revisevalue(project=None):
  frappe.db.get_list('Task',
    filters={
        'status': 'project'
    },
    fields=['subject', 'date'],
    order_by='date desc',
    start=10,
    page_length=20,
    as_list=True
)
    
    
    
    
    

@frappe.whitelist(allow_guest=True)
def getacedata_indirect(project=None):
    sql_query = """
      SELECT 
        IC.cost_family_code,
        IC.cost_package,
        IC.cost_group,
        IC.unit,
        IC.budget,
        IC.cost,
        IC.revise_amount
      FROM
        `tabIndirect Cost` AS IC
      INNER JOIN
        `tabRevise Budget Sales` AS RBS
      ON
        RBS.name = IC.parent
      WHERE
        RBS.project_code = %(project)s
      ORDER BY
        IC.idx 
    """

    results = frappe.db.sql(sql_query, {'project': project}, as_dict=True)
    frappe.log_error("res", results)
    return results











@frappe.whitelist(allow_guest=True)
def Create_revise_sales(source_name):
  
    doclist = get_mapped_doc(
        "Revised Budget",
        source_name, 
        {
            "Revised Budget": {
                "doctype": "Revise Budget Sales"
            },
        
            "Revise Budget Detail": {
                "doctype": "Revise Budget Sales Detail",
                  "field_map": {
                    "boq_no": "boq_no",
                    "boq_name": "boq_name",
                    "boq_short_item": "boq_short_item",
                    "unit": "unit",
                    "boq_type":"boq_type",
                    "cost_family_code":"cost_family_code",
                    "cost_package_code":"cost_package_code",
                    "cost_group_code":"cost_group_code",
                    "working_type":"working_type",
                    "ace_quantity":"ace_quantity",
                    "ace_rate":"ace_rate",
                    "ace_amount":"ace_amount",
                    "revise_budget_quantity":"original_estimate_for_revised_quantity",
                    "revise_budget__rate":"original_estimate_for_revised_rate",
                  }
              },
           
           
        },

    )
    return doclist
 

    
    
    
    
    
    
    
    
    
    
    
     
@frappe.whitelist(allow_guest=True)
def Create_ProjectRegister(docname=None, creator=None, jobcode=None,date=None):
    try:
        exists_job = frappe.db.exists({"doctype": "Revised Budget Register", "request_no": docname})
        frappe.log_error(exists_job)
        
        if not exists_job:
            plan_register = frappe.new_doc('Revised Budget Register')
            plan_register.request_no = docname
            plan_register.type = "Job Cost Report"
            plan_register.creator_name= creator
            plan_register.job_code = jobcode
            plan_register.request_date = date 
            plan_register.insert()
            frappe.db.commit()
        else:
            update_plan = frappe.get_doc('Revised Budget Register', {'name': docname})
            update_plan.request_no = docname
            update_plan.type = "Job Cost Report"
            update_plan.creator_name= creator
            update_plan.job_code = jobcode
            update_plan.request_date = date 
            update_plan.save()
            frappe.db.commit()

        return True

    except Exception as e:
        frappe.log_error("Error creating project Register: {}".format(str(e)))
        frappe.throw("An error occurred while creating Revised Budget Register.")






@frappe.whitelist(allow_guest=True)
def set_State(docname):
    frappe.log_error(docname)
    project_registers = frappe.get_doc("Revised Budget Register",docname)
    if project_registers:
        project_registers.status="Request For Approval"
        project_registers.save()
        frappe.db.commit()
        
        
@frappe.whitelist(allow_guest=True)
def set_Approved(docname):
    
    project_registers = frappe.get_doc("Revised Budget Register",docname)
    if project_registers:
        project_registers.status="Authorized"
        project_registers.save()
        frappe.db.commit()
        
@frappe.whitelist(allow_guest=True)
def set_Rejected(docname):
   
    project_registers = frappe.get_doc("Revised Budget Register",docname)
    if project_registers:
        project_registers.status="Rejected"
        project_registers.save()
        frappe.db.commit()

@frappe.whitelist(allow_guest=True)
def set_Resent(docname):
   
    project_registers = frappe.get_doc("Revised Budget Register",docname)
    if project_registers:
        project_registers.status="Resend"
        project_registers.save()
        frappe.db.commit()

   