// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt
/* eslint-disable */

frappe.query_reports["Schedule Of Plant  Machinery Requirement"] = {
    "filters": [
        {
            "fieldname": "job_no",
            "fieldtype": "Link",
            "options": "Job Register",
            "label": "Job No",
            "reqd": 1,
            "get_query": function () {
                return {
                    filters: [
                        ["status", "=", "Authorized"],
                        ["status_mis", "=", "Authorized"],
                        ["status_warehouse", "=", "Authorized"]
                    ]
                };
            },
            on_change: function (query_report) {
                const job_no = frappe.query_report.get_filter_value('job_no');

                if (job_no) {
                    console.log("Job No:", job_no);

                    // Get from Job Register
                    frappe.call({
                        method: "frappe.client.get_value",
                        args: {
                            doctype: "Job Register",
                            filters: { name: job_no },
                            fieldname: [
                                "job_short_description",
                                "contract_value",
                                "contract_value_exgst",
                                "job_code"
                            ]
                        },
                        callback: function (r) {
                            if (r.message) {
                                frappe.query_report.set_filter_value("job_description", r.message.job_short_description);
                                frappe.query_report.set_filter_value("contract_value", r.message.contract_value);
                                frappe.query_report.set_filter_value("contract_value_exgst", r.message.contract_value_exgst);
                                frappe.query_report.set_filter_value("job_code", r.message.job_code);

                                // Now fetch Revised Budget using job_code
                                frappe.call({
                                    method: "frappe.client.get_value",
                                    args: {
                                        doctype: "Revised Budget",
                                        filters: { code: r.message.job_code },
                                        fieldname: [
                                            "revise_budget_margin_",
                                            "revise_budget_margin",
                                            "project_ace_basici",
                                            "revice_contract_value_basic_tax"
                                        ]
                                    },
                                    callback: function (res) {
                                        if (res.message) {
                                            console.log("Revised Budget:", res.message);
                                            frappe.query_report.set_filter_value("revise_budget_margin_", res.message.revise_budget_margin_);
                                            frappe.query_report.set_filter_value("revise_budget_margin", res.message.revise_budget_margin);
                                            frappe.query_report.set_filter_value("project_ace_basici", res.message.project_ace_basici);
                                            frappe.query_report.set_filter_value("revice_contract_value_basic_tax", res.message.revice_contract_value_basic_tax);
                                        }
                                    }
                                });
                            } else {
                                frappe.query_report.set_filter_value("job_description", "");
                            }
                        }
                    });

                    // Get from Job Profile
                    frappe.call({
                        method: "frappe.client.get_value",
                        args: {
                            doctype: "Job Profile",
                            filters: { name: job_no },
                            fieldname: [
                                "contract_no",
                                "contract_start_date",
                                "contract_end_date",
                                "company_name"
                            ]
                        },
                        callback: function (r) {
                            if (r.message) {
                                frappe.query_report.set_filter_value("contract_no", r.message.contract_no);
                                frappe.query_report.set_filter_value("contract_start_date", r.message.contract_start_date);
                                frappe.query_report.set_filter_value("contract_end_date", r.message.contract_end_date);
                                frappe.query_report.set_filter_value("company_name", r.message.company_name);
                            }
                        }
                    });

                } else {
                    frappe.query_report.set_filter_value("job_description", "");
                    frappe.query_report.set_filter_value("contract_value", "");
                    frappe.query_report.set_filter_value("contract_value_exgst", "");
                    frappe.query_report.set_filter_value("job_code", "");
                    frappe.query_report.set_filter_value("revise_budget_margin_", "");
                    frappe.query_report.set_filter_value("revise_budget_margin", "");
                    frappe.query_report.set_filter_value("revice_contract_value_basic_tax", "");
                    frappe.query_report.set_filter_value("contract_no", "");
                    frappe.query_report.set_filter_value("contract_start_date", "");
                    frappe.query_report.set_filter_value("contract_end_date", "");
                    frappe.query_report.set_filter_value("company_name", "");
                    frappe.query_report.set_filter_value("project_ace_basici", "");
                  
                }
            }
        },
        {
            "fieldname": "job_code",
            "fieldtype": "Data",
            "label": "Job Code",
            "hidden": 1
        },
        {
            "fieldname": "job_description",
            "fieldtype": "Data",
            "label": "Job Description",
            "read_only": 1
        },
        {
            "fieldname": "company_name",
            "fieldtype": "Data",
            "label": "Company",
            "read_only": 1
        },
        {
            "fieldname": "contract_no",
            "fieldtype": "Data",
            "label": "Contract No",
            "read_only": 1
        },
        {
            "fieldname": "contract_start_date",
            "fieldtype": "Date",
            "label": "Contract Start Date",
            "read_only": 1
        },
        {
            "fieldname": "contract_end_date",
            "fieldtype": "Date",
            "label": "Contract End Date",
            "read_only": 1
        },
        {
            "fieldname": "contract_value",
            "fieldtype": "Currency",
            "label": "Contract Value",
            "read_only": 1
        },
        {
            "fieldname": "contract_value_exgst",
            "fieldtype": "Currency",
            "label": "Contract Value (Ex GST)",
            "read_only": 1
        },
        {
            "fieldname": "project_ace_basici",
            "fieldtype": "Currency",
            "label": "Project ACE Basic",
            "read_only": 1
        },
        {
			"fieldname": "revise_budget_margin_",
            "fieldtype": "Currency",
            "label": "Revise Budget Margin %",
            "read_only": 1
        },
        {
			"fieldname": "revise_budget_margin",
            "fieldtype": "Currency",
            "label": "Revise Budget Margin Value",
            "read_only": 1
        },
		{
			"fieldname": "revice_contract_value_basic_tax",
			"fieldtype": "Currency",
			"label": "Revise Contract Value (Basic+Tax)",
			"read_only": 1
		},
        {
            "fieldname": "month",
            "fieldtype": "Link",
            "label": "Month",
            "options": "Months",
            "width": 200
        }
    ]
};


// Uncomment the following lines if you want to add a button to create a new document
//  and remove the first column from the datatable

    //  onload: function(report) {
    // report.page.add_inner_button(__('ADD'), function () {
    //     frappe.new_doc("S3 Schedule Of Plant  Machinery Requirement", {});
    // });
    //  },
    // after_datatable_render: table_instance => {
    // frappe.query_report.datatable.removeColumn(0)},