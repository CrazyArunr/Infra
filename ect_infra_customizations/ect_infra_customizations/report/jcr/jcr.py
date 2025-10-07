# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe

def execute(filters=None):
    columns = get_columns()
    data = get_data(filters)
    return columns, data

def get_columns():
    return [
        {"label": "Project Code", "fieldname": "code", "fieldtype": "Data", "width": 200},
        {"label": "Contract Value", "fieldname": "contract_value", "fieldtype": "Currency", "width": 200},
        {"label": "Contract Value Basic", "fieldname": "contract_value_basic", "fieldtype": "Currency", "width": 200},
        {"label": "Contract Value (Basic + Tax)", "fieldname": "contract_value_basic_tax", "fieldtype": "Currency", "width": 200},
        {"label": "Accepted Cost Basic", "fieldname": "accepted_cost_basic", "fieldtype": "Currency", "width": 200},
        {"label": "Accepted Cost (Basic + Tax)", "fieldname": "accepted_cost_basic_tax", "fieldtype": "Currency", "width": 200},
        {"label": "Net Margin", "fieldname": "net_margin", "fieldtype": "Currency", "width": 200},
        {"label": "Net Margin %", "fieldname": "net_margin_", "fieldtype": "Percent", "width": 200},
        {"label": "Gross Margin", "fieldname": "gross_margin", "fieldtype": "Currency", "width": 200},
        {"label": "Gross Margin %", "fieldname": "gross_margin_", "fieldtype": "Percent", "width": 200},
        {"label": "Revised Contract Value Basic", "fieldname": "revice_contract_value_basic", "fieldtype": "Currency", "width": 200},
        {"label": "Revised Contract Value (Basic + Tax)", "fieldname": "revice_contract_value_basic_tax", "fieldtype": "Currency", "width": 180},
        {"label": "Revised Budget Margin", "fieldname": "revise_budget_margin", "fieldtype": "Currency", "width": 200},
        {"label": "Revised Budget Margin %", "fieldname": "revise_budget_margin_", "fieldtype": "Percent", "width": 200},
        {"label": "Project ACE Basic", "fieldname": "project_ace_basici", "fieldtype": "Currency", "width": 200},
        {"label": "Last JCR Margin", "fieldname": "last_jcr_margin", "fieldtype": "Currency", "width": 200},
        {"label": "Last JCR %", "fieldname": "last_jcr", "fieldtype": "Data", "width": 200},
        {"label": "Last JCR (Basic + Taxes)", "fieldname": "last_jcr_basic__taxes", "fieldtype": "Currency", "width": 200},
        {"label": "Last JCR Month", "fieldname": "last_jcr_month", "fieldtype": "Data", "width": 200},
        {"label": "Last JCR Date", "fieldname": "last_jcr_date", "fieldtype": "Date", "width": 120},
        {"label": "Present JCR Month", "fieldname": "present_jcr_month", "fieldtype": "Data", "width": 120},
        {"label": "Present JCR Last Date", "fieldname": "present_jcr_last_date", "fieldtype": "Date", "width": 140},
        {"label": "Revised Budget As Per JCR", "fieldname": "revise_budget_as_per_jcri", "fieldtype": "Currency", "width": 200},
        {"label": "Present JCR Margin Basic", "fieldname": "present_jcr_margin_basicii", "fieldtype": "Currency", "width": 200},
        {"label": "Present JCR % Basic", "fieldname": "present_jcr", "fieldtype": "Data", "width": 200},
        {"label": "Project Code (Link)", "fieldname": "project_code", "fieldtype": "Link", "options": "Project ACE", "width": 200, "hidden": 1},
    ]

def get_data(filters):
    sql = """
        SELECT
            code,
            contract_value,
            contract_value_basic,
            contract_value_basic_tax,
            accepted_cost_basic,
            accepted_cost_basic_tax,
            net_margin,
            net_margin_,
            gross_margin,
            gross_margin_,
            revice_contract_value_basic,
            revice_contract_value_basic_tax,
            revise_budget_margin,
            revise_budget_margin_,
            project_ace_basici,
            last_jcr_margin,
            last_jcr,
            last_jcr_basic__taxes,
            last_jcr_month,
            last_jcr_date,
            present_jcr_month,
            present_jcr_last_date,
            revise_budget_as_per_jcri,
            present_jcr_margin_basicii,
            present_jcr,
            project_code
        FROM `tabRevised Budget`
        WHERE 1=1
    """

    if filters and filters.get("project_code"):
        sql += f" AND project_code LIKE '%{filters.get('project_code')}%'"

    results = frappe.db.sql(sql, as_dict=True)

    
    last_code = None
    for row in results:
        if row["code"] == last_code:
            row["code"] = ""
            row["project_code"] = ""
        else:
            last_code = row["code"]

    return results
