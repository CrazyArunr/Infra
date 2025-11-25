import frappe
from frappe.model.document import Document
# from frappe.model.mapper import get_mapped_doc

class ReviseBudgetSales(Document):
    pass


@frappe.whitelist(allow_guest=True)
def getacedata_direct(project=None):
    sql_query = """
     SELECT
         PSSD.boq_type,
         PSSD.boq_name,
         PSSD.cost_family_codename,
         PSSD.boq_no, 
         PSSD.items,
         PSSD.short_specification,
         PSSD.units,
         PSSD.quantityi,
         PSSD.sales_ratei,
         PSSD.sales_amount_basic_i,
         PSSD.gsti,
         PSSD.gst_ratei,
         PSSD.net_amounti
        FROM 
          `tabProject Setup Details` AS PSSD
        INNER JOIN
           `tabTask` AS T
        ON T.name = PSSD.parent 
        WHERE 
          T.custom_code= %(project)s
        ORDER BY
        PSSD.idx  
    """
    results = frappe.db.sql(sql_query, {'project': project}, as_dict=True)
    frappe.log_error("res", results)
    return results


@frappe.whitelist(allow_guest=True)
def getacedata_revise(project=None):
    sql_query = """
   SELECT
    PSDC.boq_no,  
    PSDC.boq_type,
    PSDC.boq_name,
    PSDC.short_specification,
    PSDC.cost_family_codename,
    PSDC.cost_package_codes,
    PSDC.cost_group_codes,
    PSDC.quantitys,
    PSDC.budgeting_to,
    PSDC.sales_rate_basic,
    PSDC.budget_units
FROM 
    `tabProject Setup Direct Cost Details` AS PSDC
INNER JOIN
    `tabProject ACE` AS PA
ON PA.name = PSDC.parent 
WHERE 
    PA.name = %(project)s
ORDER BY
   PSDC.idx

    """
    results = frappe.db.sql(sql_query, {'project': project}, as_dict=True)
    frappe.log_error("res", results)
    return results


@frappe.whitelist(allow_guest=True)
def getacedata_reviseindirect(project=None):
    sql_query = """
   SELECT
    IC.cost_family_code,  
    IC.cost_package,
    IC.cost_group,
    IC.unit,
    IC.budget,
    IC.cost
    
FROM 
    `tabIndirect Cost` AS IC
INNER JOIN
    `tabProject ACE` AS PA
ON PA.name = IC.parent 
WHERE 
    PA.name = %(project)s
ORDER BY
   IC.idx

    """
    results = frappe.db.sql(sql_query, {'project': project}, as_dict=True)
    frappe.log_error("res", results)
    return results


@frappe.whitelist()
def set_revisedbudget(amount=None, name=None,date=None):
    document = frappe.get_doc("Revised Budget", name)
    value = document.revised_contract_value_basic
    margin = document.project_ace_basic
    marginper = value - margin
    val = amount - value
    document.revise_budget = amount
    document.present_jcr_margin_basic = val
    document.present_jcr_basic = val / value
    document.last_jcr_margin = marginper
    document.last_jcr = marginper / value
    document.last_jcr_basic_taxes = marginper * 1.18
    document.last_jcr_date= date
    document.save()
    frappe.db.commit()
    return document



@frappe.whitelist(allow_guest=True)
def totalrow(name=None):
    row = frappe.get_doc('Revise Budget Sales', {'name': name})
    sql_query = """
        SELECT
            SUM(RBSD.ace_amount) AS amount,
            SUM(RBSD.total) AS total
        FROM 
          `tabRevise Budget Sales Detail` AS RBSD
        INNER JOIN
           `tabRevise Budget Sales` AS RBS
        ON RBS.name =  RBSD.parent   
        WHERE 
          RBS.name = %(name)s
        
    """
    results = frappe.db.sql(sql_query, {'name':name}, as_dict=True)
    if results:
        row.ace_total = results[0].get('amount')
        row.original_estimate_for_revised_total = results[0].get('total')
        row.save()
        frappe.db.commit()



























@frappe.whitelist(allow_guest=True)
def Create_ProjectRegister(docname=None, creator=None, jobcode=None,date=None):
    try:
        exists_job = frappe.db.exists({"doctype": "Revise Budget Sales Register", "request_no": docname})
        frappe.log_error(exists_job)
        
        if not exists_job:
            plan_register = frappe.new_doc('Revise Budget Sales Register')
            plan_register.request_no = docname
            plan_register.type = "Revise Sales Budget"
            plan_register.creator_name= creator
            plan_register.job_code = jobcode
            plan_register.request_date = date 
            plan_register.insert()
            frappe.db.commit()
        else:
            update_plan = frappe.get_doc('Revise Budget Sales Register', {'name': docname})
            update_plan.request_no = docname
            update_plan.type = "Revise Sales Budget"
            update_plan.creator_name= creator
            update_plan.job_code = jobcode
            update_plan.request_date = date 
            update_plan.save()
            frappe.db.commit()

        return True

    except Exception as e:
        frappe.log_error("Error creating project Register: {}".format(str(e)))
        frappe.throw("An error occurred while creating Revise Budget Sales Register.")






@frappe.whitelist(allow_guest=True)
def set_State(docname):
    frappe.log_error(docname)
    project_registers = frappe.get_doc("Revise Budget Sales Register",docname)
    if project_registers:
        project_registers.status="Request For Approval"
        project_registers.save()
        frappe.db.commit()
        
        
@frappe.whitelist(allow_guest=True)
def set_Approved(docname):
    
    project_registers = frappe.get_doc("Revise Budget Sales Register",docname)
    if project_registers:
        project_registers.status="Authorized"
        project_registers.save()
        frappe.db.commit()
        
@frappe.whitelist(allow_guest=True)
def set_Rejected(docname):
   
    project_registers = frappe.get_doc("Revise Budget Sales Register",docname)
    if project_registers:
        project_registers.status="Rejected"
        project_registers.save()
        frappe.db.commit()

@frappe.whitelist(allow_guest=True)
def set_Resent(docname):
   
    project_registers = frappe.get_doc("Revise Budget Sales Register",docname)
    if project_registers:
        project_registers.status="Resend"
        project_registers.save()
        frappe.db.commit()

























# import json
# @frappe.whitelist()
# def set_revisedbudget(revised_details=None, name=None):
#     revised_details = json.loads(revised_details)

#     document = frappe.get_doc("Revised Budget", name)
    
#     for detail in revised_details:
#         child = document.append("revise_budget_detail", {})
#         child.revise_budget_quantity = detail.get('original_estimate_for_revised_quantity')
#         child.revise_budget_rate = detail.get('original_estimate_for_revised_rate')
    
#     document.save()
#     frappe.db.commit()
    
#     return document     
   
        

