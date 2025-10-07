import frappe

def execute(filters=None):
    columns, data = get_columns(), get_data(filters)
    return columns, data

def get_columns():
    columns = [
        {
            "fieldname": "job_no",
            "fieldtype": "Link",
            "options": "Job Register",
            "label": "Job No",
            "width": 150
        },
        {
            "fieldname": "contract_no",
            "fieldtype": "Data",
            "label": "Contract No",
            "width": 150
        },
        {
            "fieldname": "contract_start_date",
            "fieldtype": "Date",
            "label": "Contract Start Date",
            "width": 130
        },
        {
            "fieldname": "contract_end_date",
            "fieldtype": "Date",
            "label": "Contract End Date",
            "width": 130
        },
        {
            "fieldname": "contract_value",
            "fieldtype": "Currency",
            "label": "Contract Value",
            "width": 150
        },
        {
            "fieldname": "contract_value_exgst",
            "fieldtype": "Currency",
            "label": "Contract Value Excluding GST",
            "width": 180
        },
        {
            "fieldname": "month",
            "fieldtype": "Data",
            "label": "Month",
            "width": 120
        },
        {
            "fieldname": "planned",
            "fieldtype": "Int",
            "label": "Planned",
            "width": 100
        },
        {
            "fieldname": "achieved",
            "fieldtype": "Int",
            "label": "Achieved",
            "width": 100
        },
        {
            "fieldname": "cum_planned",
            "fieldtype": "Int",
            "label": "Cumulative Planned",
            "width": 140
        },
        {
            "fieldname": "cum_achieved",
            "fieldtype": "Int",
            "label": "Cumulative Achieved",
            "width": 140
        }
    ]
    return columns

def get_data(filters):
    conditions = ""
    if filters.get("job_no"):
        conditions += f" AND SI.job_no = '{filters.get('job_no')}'"
    if filters.get("month"):
        conditions += f" AND SID.month = '{filters.get('month')}'"

    query = f"""
        SELECT
            SI.job_no,
            JP.contract_no,
            JP.contract_start_date,
            JP.contract_end_date,
            JP.contract_value,
            JP.contract_value_exgst,
            SID.month,
            SID.planned,
            SID.achieved,
            SID.cum_planned,
            SID.cum_achieved
        FROM
            `tabSchedule of Invoicing Detail` AS SID
        INNER JOIN
            `tabSchedule of Invoicing` AS SI ON SID.parent = SI.name
        INNER JOIN
            `tabJob Profile` AS JP ON SI.job_code = JP.job_code
        WHERE
            SI.workflow_state = 'Authorized'
            {conditions}
        ORDER BY
            SID.idx
    """

    data = frappe.db.sql(query, as_dict=True)
    return data
