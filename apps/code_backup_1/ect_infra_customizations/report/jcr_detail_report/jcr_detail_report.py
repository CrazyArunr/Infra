import frappe

def execute(filters=None):
    columns = get_columns()
    data = get_data(filters)
    return columns, data

def get_columns():
    return [
        {"label": "Type", "fieldname": "Type", "fieldtype": "Data"},
        {"label": "Project Code", "fieldname": "code", "fieldtype": "Data"},
        {"label": "Net Amount", "fieldname": "net_amount", "fieldtype": "Currency"},
        {"label": "Percentage", "fieldname": "percentage", "fieldtype": "Percent"},
        {"label": "Name", "fieldname": "name", "fieldtype": "Data"},
        {"label": "Month", "fieldname": "month", "fieldtype": "Data"}
    ]

def get_data(filters):
    conditions = ""
    if filters.get('code'):
        conditions += f" AND RB.code = '{filters.get('code')}'"

    query = f"""
        SELECT 
            'Project ACE' AS Type,
            PA.code,
            PA.net_margin AS net_amount,
            (PA.net_margin / PA.net_magin_) * 100 AS percentage,
            '' AS name,
            MONTHNAME(PA.creation) AS month 
        FROM
            `tabProject ACE` AS PA
        UNION ALL
        SELECT 
            'JCR' AS Type,
            RB.code,
            RB.net_margin AS net_amount,
            RB.net_margin_ AS percentage,
            RB.name,
            MONTHNAME(RB.creation) AS month
        FROM
            `tabRevised Budget` AS RB
        INNER JOIN
            `tabProject ACE` AS PA
        ON
            PA.code = RB.code
        WHERE 1=1 
        
        UNION ALL
        SELECT 
            'Revised Budget' AS Type,
            RBS.code,
            RBS.revice_contract_value_basic_tax AS net_amount,
            0 AS percentage,
            RBS.name,
            MONTHNAME(RBS.creation) AS month
        FROM
            `tabRevise Budget Sales` AS RBS
        INNER JOIN
            `tabProject ACE` AS PA
        ON
            PA.code = RBS.code
        WHERE 1=1 
         
    """
    return frappe.db.sql(query, as_dict=True)




