import frappe

def execute(filters=None):
	columns, data = get_columns(), get_data(filters)
	return columns, data

def get_columns():
	return [
		{
			"fieldname": "job_code",
			"fieldtype": "Data",
			"label": "Job No"
		},
		{
			"fieldname": "month",
			"fieldtype": "Link",
			"options": "Months",
			"label": "Month"
		},
		{
			"fieldname": "planned",
			"fieldtype": "Float",
			"label": "Planned"
		},
		{
			"fieldname": "achieved",
			"fieldtype": "Float",
			"label": "Achieved"
		},
		{
			"fieldname": "cum_planned",
			"fieldtype": "Float",
			"label": "CUM Planned"
		},
		{
			"fieldname": "cum_achieved",
			"fieldtype": "Float",
			"label": "CUM Achieved"
		},
	]

def get_data(filters):
	conditions = ""

	if filters.get("job_code"):
		conditions += f" AND parent.job_code LIKE '{filters.get('job_code')}'"

	query = f"""
		SELECT
			parent.job_code,
			SDC.month,
			SDC.planned,
			SDC.achieved,
			SDC.cum_planned,
			SDC.cum_achieved
		FROM
			`tabS8 Schedule Direct Cost Detail` AS SDC
		INNER JOIN
			`tabS8 Schedule Direct Cost` AS parent
		ON
			SDC.parent = parent.name
		WHERE
			1 = 1
			{conditions}
	"""

	data = frappe.db.sql(query, as_dict=True)
	return data
