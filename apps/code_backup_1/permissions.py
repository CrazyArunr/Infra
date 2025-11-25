import frappe
# --------------------------Job Master Management--------------------------------------------
@frappe.whitelist()
def job_function_filter(user):
    return filter_function_job(user, "Job Profile")

def filter_function_job(user=None, doctype=None):
      
    if not user:
        user = frappe.session.user
        frappe.log_error("user",user)
    user_roles = frappe.get_roles(user)
    frappe.log_error("userroles",user_roles)
   
    if "System Manager" in user_roles:
        return ""

   
    # config_name = frappe.get_value("Listview Configuration", {"document": doctype}, "name")
    # if not config_name:
    #     frappe.throw(f"No Listview Configuration found for doctype: {doctype}")

    
    query = """
        SELECT
            LCD.state
        FROM
            `tabListview Configuration` AS LC
        INNER JOIN
            `tabListview Configuration Detail` AS LCD
        ON
            LCD.parent = LC.name
        WHERE
            LC.document = %(document)s
            AND LCD.role IN %(user_roles)s
    """

   
    result = frappe.db.sql(
        query,
        {"document": doctype, "user_roles": tuple(user_roles)},
        as_dict=True
    )

   
    if not result:
        return ""
    workflow_states = []
    workflows = ""
    for row in result:
        if row["state"] not in workflow_states:
            workflow_states.append(row["state"])
            workflows += f"'{row['state']}',"
    if workflows:
        workflows = workflows[:-1]
        conditions = f"`tab{doctype}`.custom_workflow_state in ({workflows})"
        return conditions



@frappe.whitelist()
def jobmis_function_filter(user):
    return filter_function(user, "Job MIS")

@frappe.whitelist()
def jobwarehouse_function_filter(user):
    return filter_function(user, "Job Warehouse")

@frappe.whitelist()
def business_group_function_filter(user):
    return filter_function(user, "Business Group")

@frappe.whitelist()
def business_unit_function_filter(user):
    return filter_function(user, "Business Unit")


# ______________________________________________________________________________



@frappe.whitelist()
def costfamily_function_filter(user):
    return filter_function(user, "Cost Family")

@frappe.whitelist()
def costfamily_division_function_filter(user):
    return filter_function(user, "Cost Family Division")

@frappe.whitelist()
def cost_package_function_filter(user):
    return filter_function(user, "Cost Package")

@frappe.whitelist()
def cost_group_function_filter(user):
    return filter_function(user, "Cost Group")
# ---------------------------------------------------------------------------------------------------------------------------

@frappe.whitelist()
def materialcode_function_filter(user):
    return filter_function(user, "Material Code Creation")

@frappe.whitelist()
def servicecode_function_filter(user):
    return filter_function(user, "Service Code Creation")
# ----------------------------------------------------------------------------------------------------------------------------------------

@frappe.whitelist()
def project_function_filter(user):
    return filter_function(user, "Project")


@frappe.whitelist()
def budget_allocation_function_filter(user):
    return filter_function(user, "Budget Allocation")

@frappe.whitelist()
def task_function_filter(user):
    return filter_function(user, "Task")


@frappe.whitelist()
def project_setup_function_filter(user):
    return filter_function(user, "Project Setup")

@frappe.whitelist()
def project_ace_function_filter(user):
    return filter_function(user, "Project ACE")
# _________________________________________________________________________________________________________________________________________________________

@frappe.whitelist()
def supplier_function_filter(user):
    return filter_function(user, "Supplier")
# __________________________________________________________________________________

@frappe.whitelist()
def request_function_filter(user):
    return filter_function(user, "Material Request")

@frappe.whitelist()
def rfq_function_filter(user):
    return filter_function(user, "Request for Quotation")

@frappe.whitelist()
def sq_function_filter(user):
    return filter_function(user, "Supplier Quotation")

@frappe.whitelist()
def order_function_filter(user):
    return filter_function(user, "Purchase Order")

# --------------------------------------------------------------------------------------

@frappe.whitelist()
def revisebudget_sales_function_filter(user):
    return filter_function(user, "Revise Budget Sales")

@frappe.whitelist()
def revisebudget_function_filter(user):
    return filter_function(user, "Revised Budget")
#________________________________________________________________________________________________________________
@frappe.whitelist()
def invoicing_function_filter(user):
    return filter_function(user, "Schedule of Invoicing")   

@frappe.whitelist()
def milestone_events_function_filter(user):
    return filter_function(user, "Schedule of Milestone Events")

@frappe.whitelist()
def plant_machinery_function_filter(user):
    return filter_function(user, "Schedule Of Plant Machinery Requirement")

@frappe.whitelist()
def schedule_staff_function_filter(user):
    return filter_function(user, "S4 Schedule Of Staff")

@frappe.whitelist()
def labour_requirement_function_filter(user):
    return filter_function(user, "S5 Schedule Of Labour Requirement")

@frappe.whitelist()
def material_requirement_function_filter(user):
    return filter_function(user, "S6 Schedule Of Material Requirement")

@frappe.whitelist()
def specialized_agencics_function_filter(user):
    return filter_function(user, "Schedule of Specialized Agencies")

@frappe.whitelist()
def direct_cost_function_filter(user):
    return filter_function(user, "S8 Schedule Direct Cost")

@frappe.whitelist()
def indirect_cost_function_filter(user):
    return filter_function(user, "S9 Schedule Of Indirect Cost")

@frappe.whitelist()
def daily_function_filter(user):
    return filter_function(user, "S0 Daily")

@frappe.whitelist()
def baseline_function_filter(user):
    return filter_function(user, "S0 Baseline")
#________________________________________________________________________________________________
@frappe.whitelist()
def sales_invoice_function_filter(user):
    return filter_function(user, "Sales Invoice")

@frappe.whitelist()
def purchase_invoice_function_filter(user):
    return filter_function(user, "Purchase Invoice")
#-----------------------------------------------------------------------------------------------------------------------



@frappe.whitelist()
def materialcode_function_filter(user):
    return filter_function(user, "Material Code Creation")


def filter_function(user=None, doctype=None):
    if not user:
        user = frappe.session.user
        frappe.log_error("user",user)
    user_roles = frappe.get_roles(user)
    frappe.log_error("userroles",user_roles)
   
    if "System Manager" in user_roles:
        return ""

   
    # config_name = frappe.get_value("Listview Configuration", {"document": doctype}, "name")
    # if not config_name:
    #     frappe.throw(f"No Listview Configuration found for doctype: {doctype}")

    
    query = """
        SELECT
            LCD.state
        FROM
            `tabListview Configuration` AS LC
        INNER JOIN
            `tabListview Configuration Detail` AS LCD
        ON
            LCD.parent = LC.name
        WHERE
            LC.document = %(document)s
            AND LCD.role IN %(user_roles)s
    """

   
    result = frappe.db.sql(
        query,
        {"document": doctype, "user_roles": tuple(user_roles)},
        as_dict=True
    )

   
    if not result:
        return ""
    workflow_states = []
    workflows = ""
    for row in result:
        if row["state"] not in workflow_states:
            workflow_states.append(row["state"])
            workflows += f"'{row['state']}',"
    if workflows:
        workflows = workflows[:-1]
        conditions = f"`tab{doctype}`.workflow_state in ({workflows})"
        return conditions




   
        
        
        
         # config = frappe.get_doc("Listview Configuration", config_name)
    # submitter_review = config.submitter_review


   
    # creator_roles = [role["role"] for role in frappe.get_all(
    #     "Listview Configuration Detail",
    #     filters={"parent": config_name, "parentfield": "creator_role"},
    #     fields=["role"]
    # )]

    # approver_roles = [role["role"] for role in frappe.get_all(
    #     "Listview Configuration Detail",
    #     filters={"parent": config_name, "parentfield": "approver_role"},
    #     fields=["role"]
    # )]
                
    # if submitter_review in user_roles:
    #     condition = f"""`tab{doctype}`.workflow_state = "Authorized" """
    #     return condition




  
    # listview_configuration = frappe.get_single("Listview Configurations")
    # new_listview_configuration = []
    # configuration = {}
    # for row in listview_configuration.listview_configuration_detail:
    #     if row.document in configuration.keys():
    #         configuration[row.document].append(row)

    # for row in listview_configuration.listview_configuration_detail:
    #     if row.document == doctype:
    #         creator = row.creator_role
    #         approver = row.approval_role
    #         submitter = row.submission_reviewer
            
    #         if "System Manager" not in user_roles:
    #             if creator in user_roles:
    #                 condition = f"""(
    #                     `tab{doctype}`.owner = '{user}' OR
    #                     `tab{doctype}`.workflow_state IN (
    #                         "Draft", "Waiting For Approval", "Approved", 
    #                         "Approved II", "Authorized", "Rejected", "Resend"
    #                     )
    #                 )"""
    #             elif submitter in user_roles:
    #                 condition = f"""`tab{doctype}`.workflow_state = "Authorized" """
    #             elif approver in user_roles:
    #                 condition = f"""(
    #                     `tab{doctype}`.owner != '{user}' AND
    #                     `tab{doctype}`.workflow_state IN (
    #                         "Waiting For Approval", "Approved", 
    #                         "Approved II", "Authorized", "Rejected", "Resend"
    #                     )
    #                 )"""
    # return condition





    # if "System Manager" in user_roles:
    #     condition = f"""`tab{doctype}`.workflow_state IN (
    #         "Draft", "Waiting For Approval", "Approved", "Approved II", "Authorized", "Rejected", "Resend"
    #     )"""
    # elif "ERP Config" in user_roles:
    #     condition = f"""`tab{doctype}`.workflow_state = "Authorized" """
    # elif "Material Code Devloper" in user_roles:
    #     condition = f"""(
    #         (`tab{doctype}`.owner = '{user}' OR
    #          `tab{doctype}`.workflow_state IN (
    #             "Draft", "Waiting For Approval", "Approved", "Approved II", "Authorized", "Rejected", "Resend"
    #          ))
    #     )"""
    # else:
    #     condition = f"""(
    #         `tab{doctype}`.owner != '{user}' AND
    #         `tab{doctype}`.workflow_state IN (
    #             "Waiting For Approval", "Approved", "Approved II", "Authorized"
    #         )
    #     )"""

    # return condition








































































































































































































































# @frappe.whitelist()
# def job_function_filter(user):
#     return filter_function(user, "Job Profile")

# def filter_function(user, doctype):
#     if not user:
#         user = frappe.session.user
#     return f"""(
#         `tab{doctype}`.owner = '{user}' and 
#         `tab{doctype}`.custom_workflow_state IN
#         CASE 
#             WHEN `tab{doctype}`.owner != '{user}' THEN ("Waiting For Approval","Approved","Approved II","Authorized")
#             ELSE ("Draft","Waiting For Approval","Approved","Approved II","Authorized")
#         END)"""
        
# @frappe.whitelist()
# def job_function_filter(user):
#     return filter_function_job(user, "Job Profile")

# @frappe.whitelist()
# def costfamily_function_filter(user):
#     return filter_function_code(user, "Cost Family")

# @frappe.whitelist()
# def costfamily_division_function_filter(user):
#     return filter_function_code(user, "Cost Family Division")

# @frappe.whitelist()
# def cost_package_function_filter(user):
#     return filter_function_code(user, "Cost Package")

# @frappe.whitelist()
# def cost_group_function_filter(user):
#     return filter_function_code(user, "Cost Group")

# @frappe.whitelist()
# def materialcode_function_filter(user):
#     return filter_function_cost(user, "Material Code Creation")

# @frappe.whitelist()
# def servicecode_function_filter(user):
#     return filter_function_service(user, "Service Code Creation")

# def filter_function_job(user=None, doctype=None):
#     if not user:
#         user = frappe.session.user

#     user_roles = frappe.get_roles(user)
#     condition = ""

#     if "System Manager" in user_roles:
#         condition = f"""`tab{doctype}`.custom_workflow_state IN (
#             "Draft", "Waiting For Approval", "Approved", "Approved II", "Authorized", "Rejected", "Resend"
#         )"""
#     elif "ERP Config" in user_roles:
#         condition = f"""`tab{doctype}`.custom_workflow_state = "Authorized" """
#     elif "Project Co-ordinator" in user_roles:
#         condition = f"""(
#             (`tab{doctype}`.owner = '{user}' OR
#              `tab{doctype}`.custom_workflow_state IN (
#                 "Draft", "Waiting For Approval", "Approved", "Approved II", "Authorized", "Rejected", "Resend"
#              ))
#         )"""
#     else:
#         condition = f"""(
#             `tab{doctype}`.owner != '{user}' AND
#             `tab{doctype}`.custom_workflow_state IN (
#                 "Waiting For Approval", "Approved", "Approved II", "Authorized"
#             )
#         )"""

#     return condition



# def filter_function_service(user=None, doctype=None):
#     if not user:
#         user = frappe.session.user

#     user_roles = frappe.get_roles(user)
#     condition = ""

#     if "System Manager" in user_roles:
#         condition = f"""`tab{doctype}`.workflow_state IN (
#             "Draft", "Waiting For Approval", "Approved", "Approved II", "Authorized", "Rejected", "Resend"
#         )"""
#     elif "ERP Config" in user_roles:
#         condition = f"""`tab{doctype}`.workflow_state = "Authorized" """
#     elif "Service Code Devloper" in user_roles:
#         condition = f"""(
#             (`tab{doctype}`.owner = '{user}' OR
#              `tab{doctype}`.workflow_state IN (
#                 "Draft", "Waiting For Approval", "Approved", "Approved II", "Authorized", "Rejected", "Resend"
#              ))
#         )"""
#     else:
#         condition = f"""(
#             `tab{doctype}`.owner != '{user}' AND
#             `tab{doctype}`.workflow_state IN (
#                 "Waiting For Approval", "Approved", "Approved II", "Authorized"
#             )
#         )"""

#     return condition
   
# def filter_function_code(user=None, doctype=None):
#     if not user:
#         user = frappe.session.user

#     user_roles = frappe.get_roles(user)
#     condition = ""

#     if "System Manager" in user_roles:
#         condition = f"""`tab{doctype}`.workflow_state IN (
#             "Draft", "Waiting For Approval", "Approved", "Approved II", "Authorized", "Rejected", "Resend"
#         )"""
#     elif "ERP Config" in user_roles:
#         condition = f"""`tab{doctype}`.workflow_state = "Authorized" """
#     elif "Code Devloper" in user_roles:
#         condition = f"""(
#             (`tab{doctype}`.owner = '{user}' OR
#              `tab{doctype}`.workflow_state IN (
#                 "Draft", "Waiting For Approval", "Approved", "Approved II", "Authorized", "Rejected", "Resend"
#              ))
#         )"""
#     else:
#         condition = f"""(
#             `tab{doctype}`.owner != '{user}' AND
#             `tab{doctype}`.workflow_state IN (
#                 "Waiting For Approval", "Approved", "Approved II", "Authorized"
#             )
#         )"""

#     return condition
            
               
               
               
               
               
               
               
               
               
               
               
               
# @frappe.whitelist()
# def materialcode_function_filter(user):
#     return filter_function_cost(user, "Material Code Creation")
        
# def filter_function_cost(user, doctype):
#     if not user:
#         user = frappe.session.user

#     user_roles = frappe.get_roles()

#     if "System Manager" not in user_roles:
#         if "ERP Config" in user_roles:
#             condition = f'`tab{doctype}`.workflow_state = "Authorized"'
#             return condition

#         if f'`tab{doctype}`.owner = "user"':  
#             return f"""(
#                 `tab{doctype}`.owner = '{user}' OR
#                 `tab{doctype}`.workflow_state IN (
#                     "Draft", "Waiting For Approval", "Approved", "Approved II", "Authorized"
#                 )
#             )"""
#         else:  
#             return f"""(
#                 `tab{doctype}`.owner != '{user}' AND
#                 `tab{doctype}`.workflow_state IN (
#                     "Waiting For Approval", "Approved", "Approved II", "Authorized"
#                 )
#             )"""               
               
               
               
               
               