import frappe

def execute(filters=None):
    columns, data = get_columns(), get_data(filters)
    return columns, data


def get_columns():
    columns = [
        
        {
            "fieldname": "dpr_no",
            "fieldtype": "Data",
            "label": "DPR No"
        },
        {
            "fieldname": "location",
            "fieldtype": "Data",
            "label": "Location"
        },
        {
            "fieldname": "vendor_code",
            "fieldtype": "Link",
            "options": "Supplier",
            "label": "Vendor Code"
        },
        {
            "fieldname": "vendor_name",
            "fieldtype": "Data",
            "label": "Vendor Name"
        },
        {
            "fieldname": "reference_i",
            "fieldtype": "Data",
            "label": "Reference"
        },
        {
            "fieldname": "reference_ii",
            "fieldtype": "Data",
            "label": "Reference II"
        },
        {
            "fieldname": "reference_iii",
            "fieldtype": "Data",
            "label": "Reference III"
        },
        {
            "fieldname": "nos",
            "fieldtype": "Data",
            "label": "NOS"
        },
        {
            "fieldname": "length",
            "fieldtype": "Data",
            "label": "Length"
        },
        {
            "fieldname": "width",
            "fieldtype": "Data",
            "label": "Width"
        },
        {
            "fieldname": "depth",
            "fieldtype": "Data",
            "label": "Depth"
        },
        {
            "fieldname": "total_qty",
            "fieldtype": "Data",
            "label": "Total Qty"
        },
        {
            "fieldname": "conversation_as_per_schedule",
            "fieldtype": "Data",
            "label": "Conversation As Per Schedule"
        },
        {
            "fieldname": "remarks",
            "fieldtype": "Data",
            "label": "Remarks"
        },
      
    ]
    return columns

def get_data(filters):
    conditions = ""
    if filters.get("dpr_no"):
        conditions += f" AND SO.dpr_no LIKE '{filters.get('dpr_no')}'"
 
    query = f"""
    SELECT
        SO.dpr_no,
        SDM.location,
        SDM.vendor_code,
        SDM.vendor_name,
        SDM.reference_i,
        SDM.reference_ii,
        SDM.reference_iii,
        SDM.nos,
        SDM.length,
        SDM.width,
        SDM.depth,
        SDM.total_qty,
        SDM.conversation_as_per_schedule,
        SDM.remarks
    FROM
        `tabSO Daily Measurement` AS SDM
    INNER JOIN 
        `tabSO Daily` AS SO
    ON
        SO.name = SDM.parent  
    WHERE
        1=1
        {conditions}
    ORDER BY
        SDM.idx
    """

    data = frappe.db.sql(query, as_dict=True)
    return data
