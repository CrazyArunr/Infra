import frappe

def execute(filters=None):
    columns = get_columns()
    data = get_data(filters)
    return columns, data

def get_columns():
    columns = [
        {
            "fieldname": "month",
            "fieldtype": "Data",
            "label": "Month",
        },
        {
            "fieldname": "total_grand_total",
            "fieldtype": "Data",
            "label": "Invoicing",
        },
        {
            "fieldname": "retention",
            "fieldtype": "Data",
            "label": "Retention",
        },
        {
            "fieldname": "release_of_retention",
            "fieldtype": "Data",
            "label": "Release Of Retention",
        },
        {
            "fieldname": "receipt_payment_terms",
            "fieldtype": "Data",
            "label": "Receipt As Per Payments",
        },
        {
            "fieldname": "direct_cost",
            "fieldtype": "Data",
            "label": "Direct Cost",
        },
        {
            "fieldname": "indirect_cost",
            "fieldtype": "Data",
            "label": "Indirect Cost",
        },
        {
            "fieldname": "vendor_credit",
            "fieldtype": "Data",
            "label": "Vendor Credit",
        },
        {
            "fieldname": "cash_outflow",
            "fieldtype": "Data",
            "label": "Cash Outflow",
        },
        {
            "fieldname": "net_cashflow_plan",
            "fieldtype": "Data",
            "label": "Net Cashflow Planned",
        },
        {
            "fieldname": "net_cashflow_achieved",
            "fieldtype": "Data",
            "label": "Net Cashflow Achieved",
        },
        {
            "fieldname": "cash_inflow",
            "fieldtype": "Data",
            "label": "Cash Inflow",
        }
    ]

    return columns

def get_data(filters):
    query = """
        SELECT 
            DATE_FORMAT(PR.creation, '%%b-%%y') AS month,
            SUM(PR.grand_total) AS total_grand_total,
            SUM(PE.paid_amount) AS total_paid_amount,
            SUM(PR.outstanding_amount) AS outstanding_amount
        FROM
            `tabPayment Entry` AS PE
        INNER JOIN
            `tabPayment Entry Reference` AS PER
            ON PER.parent = PE.name
        INNER JOIN
            `tabSales Invoice` AS PR
            ON PR.name = PER.reference_name 
        WHERE
            PE.payment_type = "Receive"
        GROUP BY
            DATE_FORMAT(PR.creation, '%b-%y')
    """

    data = frappe.db.sql(query, as_dict=True)
    return data
