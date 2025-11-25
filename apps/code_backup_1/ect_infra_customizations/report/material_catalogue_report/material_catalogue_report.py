# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe


def execute(filters=None):
    columns, data = get_columns(), get_data(filters)
    return columns, data

def get_columns():
    columns = [
        {
            "fieldname": "material",
            "fieldtype": "Data",
            "label": "Material Code",
            "width": 200
        },
        {
            "fieldname": "material_name",
            "fieldtype": "Data",
            "label": "Material Description",
             "width": 200
        },
        {
            "fieldname": "unit_short_form",
            "fieldtype": "Data",
            "label": "UOM Des",
             "width": 200
        },
        {
            "fieldname": "name",
            "fieldtype": "Link",
            "options":"Material Group Category",
            "label": "Material Group Code",
             "width": 200
        },
        {
            "fieldname": "category_description",
            "fieldtype": "Data",
            "label": "Material Group Description",
             "width": 200
        },
        {
            "fieldname": "group_code",
            "fieldtype": "Data",
            "label": "Material Category Code",
             "width": 200
        },
        {
            "fieldname": "group_description",
            "fieldtype": "Data",
            "label": "Material Category Description",
             "width": 200
        },
        {
            "fieldname": "material_class_code",
            "fieldtype": "Data",
            "label": "Material Class Code",
            "width": 200
        },
        {
            "fieldname": "material_class_name",
            "fieldtype": "Data",
            "label": "Material Class Description",
             "width": 200
        },
        {
            "fieldname": "material_status",
            "fieldtype": "Select",
            "label": "Material Status",
            "options":["Active","Inactive"],
             "width": 200
        },
        # {
        #     "fieldname": "last_purchase_rate",
        #     "fieldtype": "Float",
        #     "label": "Last PO Net Rate"
        # },
        # {
        #     "fieldname": "no_of_vendors",
        #     "fieldtype": "Data",
        #     "label": "No Of Vendors"
        # },
        # {
        #     "fieldname": "creation",
        #     "fieldtype": "Data",
        #     "label": "Created ON"
        # },
        {
			"fieldname": "from_price",
			"fieldtype": "Currency",
			"label": "From Price",
            "width": 150
				
		},
		{
			"fieldname": "last_price",
			"fieldtype": "Currency",
			"label": "To Price",
            "width": 150
				
		}
    ]
    return columns

def get_data(filters):
    conditions = ""
    if filters.get("material_status"):
        conditions += f" AND MCC.material_status like '{filters.get('material_status')}'"     
    if filters.get("group_code"):
        conditions += f" AND MGC.group_code like '{filters.get('group_code')}'"
    if filters.get("name"):
        conditions += f" AND MGC.name like '{filters.get('name')}'"  
    if filters.get("material_class_code"):
        conditions += f" AND MGC.material_class_code like '{filters.get('material_class_code')}'" 
    if filters.get("from_price"):
        conditions += f" AND MCC.from_price <= '{filters.get('from_price')}'" 
    if filters.get("last_price"):
        conditions += f" AND MCC.last_price >= '{filters.get('last_price')}'"        

    query = f"""
      SELECT
    MCC.name AS material,
    MCC.material_name,
    MCC.unit_short_form,
    MGC.name,
    MGC.category_description,
    MGC.group_code,
    MGC.group_description,
    MGC.material_class_name,
    MGC.material_class_code,
    MCC.material_status,
    MCC.from_price,
    MCC.last_price
   
FROM
   `tabMaterial Code Creation` AS MCC 
INNER JOIN
    `tabMaterial Group Category` AS MGC ON MGC.name = MCC.material_category
WHERE 
   1=1{conditions}
GROUP BY
    MCC.name 
ORDER BY
    MCC.name DESC
 
 
    """

    data = frappe.db.sql(query, as_dict=True)
    return data

  

    
#      SELECT
#     I.item_code,
#     I.item_name,
#     MCC.unit_short_form,
#     MGC.name,
#     MGC.category_description,
#     MGC.group_code,
#     MGC.group_description,
#     MGC.material_class_name,
#     MGC.material_class_code,
#     MCC.material_status,
#     I.last_purchase_rate,
#     POI.creation,
#     MCC.from_price,
#     MCC.last_price
# FROM
#     `tabItem` AS I
# INNER JOIN
#     `tabMaterial Code Creation` AS MCC ON MCC.name = I.item_code
# INNER JOIN
#     `tabMaterial Group Category` AS MGC ON MGC.name = MCC.material_category
# INNER JOIN
#     `tabPurchase Order Item` AS POI ON POI.item_code = I.item_code 

# WHERE 
#     1 {conditions}

# ORDER BY
#     I.name DESC;