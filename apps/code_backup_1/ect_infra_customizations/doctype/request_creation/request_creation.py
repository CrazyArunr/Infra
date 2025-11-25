# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe
import json
from frappe.model.document import Document

class RequestCreation(Document):
	pass

@frappe.whitelist()
def get_project_name(project_code):
    project_code_name=frappe.db.get_value('Job Register',project_code,['job_code'])
    project_setup_values=frappe.db.get_value('Project Setup',{'project_code':project_code},['project_name','company'],as_dict=1)
    if not project_setup_values:
        return {'function':'Failed','value':f'Project Code <b>{ project_code_name}</b> is  <b>Not Mapped </b> in <b>Any Project Setup </b>'}
    elif not project_setup_values['project_name']:
        return {'function':'Failed','value':f'Project Name is not mapped in <b>Project Setup</b> for Project Code <b>{ project_code_name}</b>'}
    elif not project_setup_values['company']:
        return {'function':'Failed','value':f'Company is not mapped in <b>Project Setup</b> for Project Code <b>{ project_code_name}</b>'}
    else:
        return {'function':'Success','value':project_setup_values}
    
@frappe.whitelist()
def get_description(item_child):
    item_child=json.loads(item_child)
    value = {
        'cost_family_code_description': '',
        'cost_group_code_description': '',
        'cost_package_code_description': '',
    }
    if "cost_family_code" in item_child.keys():
        cost_family_code=item_child['cost_family_code']
        if frappe.db.exists('Cost Family Division',{"name":cost_family_code}):
            cost_family_name=frappe.db.get_value('Cost Family Division',cost_family_code,'final_output')
            if cost_family_name:
                value['cost_family_code_description']=cost_family_name
    if "cost_group_code" in item_child.keys():
        cost_group_code=item_child['cost_group_code']
        if frappe.db.exists('Cost Group',{"name":cost_group_code}):
            cost_group_name=frappe.db.get_value('Cost Group',cost_group_code,'final_output')
            if cost_group_name:
                value['cost_group_code_description']=cost_group_name
    if "cost_package_code" in item_child.keys():
        cost_package_code=item_child['cost_package_code']
        if frappe.db.exists('Cost Package',{"name":cost_package_code}):
            cost_package_name=frappe.db.get_value('Cost Package',cost_package_code,'cost_package_code_generate')
            if cost_package_name:
                value['cost_package_code_description']=cost_package_name
    return {'function':'Success','value':value}
    
@frappe.whitelist()
def get_direct_indirect_cost_details(project_code,project_type,cost_type):
    if frappe.db.exists("Job Register",{"name":project_code}):
        if frappe.db.exists("Job Register",{"name":project_code,"status":"Authorized"}):
            job_code=frappe.db.get_value("Job Register",project_code,"job_code")
            if frappe.db.exists("Revise Budget Sales",{"code":job_code}):
                if frappe.db.exists("Revise Budget Sales",{"code":job_code,"docstatus":1}):
                    if frappe.db.exists("Revise Budget Sales",{"code":job_code,"workflow_state":"Authorized","docstatus":1}):
                        revise_budget_sales_id=frappe.db.get_value("Revise Budget Sales",{"code":job_code},['name'])
                        revise_budget_sales_doc=frappe.get_doc("Revise Budget Sales",revise_budget_sales_id)
                        return {'function':'Success','value':revise_budget_sales_doc,'cost_type':cost_type}
                    else:
                        return {'function':'Failed','value':f'Revise Budget Sales <b>Not Yet Authorized</b> for Project Code <b>{job_code}</b>'}
                else:
                    return {'function':'Failed','value':f'Revise Budget Sales <b>Not Yet Submitted</b> for Project Code <b>{job_code}</b>'}
            else:
                return {'function':'Failed','value':f'Revise Budget Sales <b>Not Yet Created</b> for Project Code <b>{job_code}</b>'}
        else:
            job_code=frappe.db.get_value("Job Register",project_code,"job_code")
            return {'function':'Failed','value':f'Job Register <b>Not Yet Authorized</b> for  <b>Project Code {job_code} </b>'}
    else:
        return {'function':'Failed','value':f'Job Register <b>Not Yet Created</b> for  <b>Project Code</b>'}

@frappe.whitelist()
def get_plan_startup_details(project_code,project_type,cost_type):
    if frappe.db.exists("Job Register",{"name":project_code}):
        if frappe.db.exists("Job Register",{"name":project_code,"status":"Authorized"}):
            job_code=frappe.db.get_value("Job Register",project_code,"job_code")
            if frappe.db.exists("Budget Allocation",{"code":job_code}):
                if frappe.db.exists("Budget Allocation",{"code":job_code,"docstatus":1}):
                    if frappe.db.exists("Budget Allocation",{"code":job_code,"workflow_state":"Authorized","docstatus":1}):
                        budget_allocation_id=frappe.db.get_value("Budget Allocation",{"code":job_code},['name'])
                        budget_allocation_doc=frappe.get_doc("Budget Allocation",budget_allocation_id)
                        return {'function':'Success','value':budget_allocation_doc,'cost_type':cost_type}
                    else:
                        return {'function':'Failed','value':f'Budget Allocation <b>Not Yet Authorized</b> for Project Code <b>{job_code}</b>'}
                else:
                    return {'function':'Failed','value':f'Budget Allocation <b>Not Yet Submitted</b> for Project Code <b>{job_code}</b>'}
            else:
                return {'function':'Failed','value':f'Budget Allocation <b>Not Yet Created</b> for Project Code <b>{job_code}</b>'}
        else:
            job_code=frappe.db.get_value("Job Register",project_code,"job_code")
            return {'function':'Failed','value':f'Job Register <b>Not Yet Authorized</b> for  <b>Project Code {job_code} </b>'}
    else:
        return {'function':'Failed','value':f'Job Register <b>Not Yet Created</b> for  <b>Project Code</b>'}
  
  
@frappe.whitelist()
def get_boq_no_details(project_code,project_type,cost_type,working_type):
    project_setup_id=frappe.db.get_value("Project Setup",{"project_code":project_code},['name'])
    if project_setup_id:
        project_setup_doc=frappe.get_doc("Project Setup",project_setup_id)
        if project_setup_doc.docstatus == 1:
            if project_setup_doc.workflow_state == "Authorized":
                if project_setup_doc.project_details:
                    boq_nos=""
                    count=0
                    for boq in  project_setup_doc.project_details:
                        if boq.budgeting_to==working_type:
                            if str(boq.boq_no) not in boq_nos:
                                if count==0:
                                    boq_nos+=str(boq.boq_no)
                                    count+=1
                                else:
                                    boq_nos=boq_nos+","+str(boq.boq_no)
                    if boq_nos:
                        return {"function":"Success","value":boq_nos}
                    else: 
                        return {"function":"Failed","value":f"<b>BOQ No is Not Present</b> for Cost Type <b>{cost_type} and Working Type <b>{working_type}</b> in Project Setup <b>{project_setup_id}</b>"}
                else:
                    return {"function":"Failed","value":f"<b>Direct Cost</b> is  <b>Not Mapped</b> in Project Setup <b>{project_setup_id}</b>"}
            else:
                return {"function":"Failed","value":f"Project Setup <b>{project_setup_id}</b> is <b>Not yet Authorized</b>"}
        else:
            return {"function":"Failed","value":f"Project Setup <b>{project_setup_id}</b> is <b>Not yet Submitted</b>"}
    else:
        return {"function":"Failed","value":f"Project Code <b>{project_code}</b> <b>Not found</b> in Project Setup"}

@frappe.whitelist()
def get_last_purchase_rate(item):
    if frappe.db.exists('Item',item):  
        item_last_purchase_rate=frappe.db.get_value('Item',item,'last_purchase_rate')
        if item_last_purchase_rate:
            return {'function':'Success','value':item_last_purchase_rate}
        else:
            return {'function':'Success','value':0}
    else:
        return {'function':'Success','value':0}
    
@frappe.whitelist()
def get_hsn_sac_code(item):
    if frappe.db.exists('Item',item):  
        hsn_sac_code=frappe.db.get_value('Item',item,'gst_hsn_code')
        if hsn_sac_code:
            return {'function':'Success','value':hsn_sac_code}
        else:
            return {'function':'Failed','value':f"<b>HSN/SAC Code</b> is <b>Not Present</b> for Item <b>{item}</b>"}
    else:
        return {'function':'Failed','value':f"Item <b>{item}</b> does not Exists"}

@frappe.whitelist()
def get_purchase_rate_validation(item,rate):
    if frappe.db.exists('Material Code Creation',item):
        if frappe.db.exists('Material Code Creation',{'name':item,'workflow_state':"Authorized"}):
            price_dict=frappe.db.get_value("Material Code Creation",item,['from_price','last_price'],as_dict=1)
            message=""
            message_count=0
            if int(price_dict.from_price)==0:
                message+=f"From Price"
                message_count+=1
            if int(price_dict.last_price)==0:
                message+=f" and To Price"
                message_count+=1
            message+=f" is <b>Not Set</b> in <b>Material Code Creation</b> for Item <b>{item}</b>"
            if message_count==0:
                if float(rate)>=price_dict.from_price and float(rate) <=price_dict.last_price:
                    return {'function':'Success'}
                else:
                    return {'function':'Failed','value':f"<b>Rate</b> Should be in between <b>{price_dict.from_price}</b> and <b>{price_dict.last_price}</b>"}
            else:
                return {'function':'Failed','value':message}
        else:
            return {'function':'Failed','value':f"<b>Material Code Creation</b> is <b>Not Yet Authorized</b> for item <b>{item}</b"}
    else:
        return {'function':'Failed','value':f"<b>Material Code Creation</b> is <b>Not Yet Created</b> for item <b>{item}</b"}
    
@frappe.whitelist()
def create_asset(doc,target_warehouse):
    request_creation=json.loads(doc)
    function_type='Asset Request'
    result_value=common_func(request_creation,function_type,target_warehouse=target_warehouse)
    return result_value

@frappe.whitelist()
def create_material_request(doc):
    request_creation=json.loads(doc)
    function_type='Material Request'
    result_value=common_func(request_creation,function_type)
    return result_value

@frappe.whitelist()
def create_purchase_order(doc,supplier=None):
    request_creation=json.loads(doc)
    function_type='Purchase Order'
    result_value=common_func(request_creation,function_type,supplier=supplier)
    return result_value

@frappe.whitelist()
def create_purchase_receipt(doc,supplier=None):
    request_creation=json.loads(doc)
    function_type='Purchase Receipt'
    result_value=common_func(request_creation,function_type,supplier=supplier)
    return result_value
    
def reference_items(reference_items_list, item):
    item_code = item.get("item_code")
    item_name = item.get("item_name", "")  
    quantity = item.get("quantity", 0)
    rate = item.get("rate", 0)

    if not reference_items_list:
        reference_items_obj = {
            'item_code': item_code,
            'item_name': item_name,
            'qty': quantity,
            'rate': rate,
            'amount': quantity * rate
        }
        reference_items_list.append(reference_items_obj)
    else:
        reference_count = 0
        for reference in reference_items_list:
            if reference['item_code'] == item_code and reference['rate'] == rate:
                total_qty = reference['qty'] + quantity
                reference['qty'] = total_qty
                reference['amount'] = rate * total_qty
                reference_count += 1

        if reference_count == 0:
            reference_items_obj = {
                'item_code': item_code,
                'item_name': item_name,
                'qty': quantity,
                'rate': rate,
                'amount': quantity * rate
            }
            reference_items_list.append(reference_items_obj)


@frappe.whitelist()
def budget_calculations(item,function):
    item=json.loads(item)
    job_code=frappe.db.get_value("Job Register",item['project_code'],'job_code')
    if not job_code:
        frappe.db.rollback()
        frappe.throw(f"<b>Job Register is Not Created for Project Code {item['project_code']}.</b>")
    if item["project_type"]=='PROJECT ACE':
            project_ace_id=frappe.db.get_value('Project ACE',{'code':job_code},['name'])
            if not project_ace_id:
                frappe.db.rollback()
                frappe.throw(f"<b>Project ACE is Not Created for Project Code {job_code}.</b>")
            else:
                if frappe.db.exists('Revise Budget Sales',{'project_code':project_ace_id}):
                    if frappe.db.exists('Revise Budget Sales',{'project_code':project_ace_id,"docstatus":1}):
                        if frappe.db.exists('Revise Budget Sales',{'project_code':project_ace_id,"docstatus":1,"workflow_state":"Authorized"}):
                            project_ace_budget_calculations(item,project_ace_id,job_code,function)
                        else:
                            frappe.db.rollback()
                            frappe.throw(f"<b>Revise Budget Sale is Not yet Authorized for Project Code {job_code} for Project ACE.</b>")
                    else:
                        frappe.db.rollback()
                        frappe.throw(f"<b>Revise Budget Sale is Not yet Submitted for Project Code {job_code} for Project ACE.</b>")
                else:
                    frappe.db.rollback()
                    frappe.throw(f"<b>Revise Budget Sale is Not yet Created for Project Code {job_code} for Project ACE.</b>")
            
    if item["project_type"]=='PLAN STARTUP':
        project_id=frappe.db.get_value("Project",{'custom_project_code':item['project_code']},['name'])
        if not project_id:
            frappe.db.rollback()
            frappe.throw(f"<b>Project is Not Created Against Budget Allocation for Project Code {job_code} for Plan Startup.</b>")
        else:
            if frappe.db.exists('Budget Allocation',{'custom_project_code':project_id}):
                if frappe.db.exists('Budget Allocation',{'custom_project_code':project_id,"docstatus":1}):
                    if frappe.db.exists('Budget Allocation',{'custom_project_code':project_id,"docstatus":1,"workflow_state":"Authorized"}):
                        plan_startup_budget_calculations(item,project_id,job_code,function)
                    else:
                        frappe.db.rollback()
                        frappe.throw(f"<b>Budget Allocations is Not yet Authorized for Project Code {job_code} for Plan Startup.</b>")
                else:
                    frappe.db.rollback()
                    frappe.throw(f"<b>Budget Allocations is Not yet Submitted for Project Code {job_code} for Plan Startup.</b>")
            else:
                frappe.db.rollback()
                frappe.throw(f"<b>Budget Allocations is Not yet Created for Project Code {job_code} for Plan Startup.</b>")
        frappe.db.commit()          

def plan_startup_budget_calculations(item,project_id,job_code,function):
    budget_allocation_id=frappe.db.get_value('Budget Allocation',{'custom_project_code':project_id},['name'])
    budget_allocation_doc=frappe.get_doc('Budget Allocation',budget_allocation_id)
    if item["cost_type"]=="DC":
        if budget_allocation_doc.direct_cost_detail:
            for direct in budget_allocation_doc.direct_cost_detail:
                if direct.cost_family_name==item["cost_family_code"]:
                    if function=="Add":
                        total_utilized_amount=direct.utilized_amount+item["amount"]
                        if total_utilized_amount > direct.sanctioned_amount:
                            frappe.throw(f"<b>Budget is Exceeding for Project Code {job_code} in Budget Allocation Direct Cost against Cost Family {item['cost_family_code']}.</b>")
                        direct.utilized_quantity=direct.utilized_quantity+item["quantity"]
                        direct.balance_amount=direct.balance_amount-item['amount']
                    if function=="Remove":
                        direct.utilized_quantity-=item["quantity"]
                        total_utilized_amount=direct.utilized_amount-item["amount"]
                        direct.balance_amount=direct.balance_amount+item['amount']
                    direct.utilized_amount=total_utilized_amount
                    
    if item["cost_type"]=="IDC":
        if budget_allocation_doc.indirect_cost_detail:
            for indirect in budget_allocation_doc.indirect_cost_detail:
                if indirect.cost_family_name==item['cost_family_code']:
                    if function=="Add":
                        total_utilized_amount=indirect.utilized_amount+item["amount"]
                        if total_utilized_amount > indirect.sanctioned_amount:
                            frappe.throw(f"<b>Budget is Exceeding for Project Code {job_code} in Budget Allocation Indirect Cost against Cost Family {item['cost_family_code']}.</b>")
                        indirect.balance_amount=indirect.balance_amount-item['amount']
                        indirect.utilized_quantity+=item["quantity"]
                    if function=="Remove":
                        indirect.utilized_quantity-=item["quantity"]
                        total_utilized_amount=indirect.utilized_amount-item["amount"]
                        indirect.balance_amount=indirect.balance_amount+item['amount']
                    indirect.utilized_amount=total_utilized_amount
    budget_allocation_doc.flags.ignore_mandatory=True
    budget_allocation_doc.flags.ignore_links=True               
    budget_allocation_doc.save(ignore_permissions=True)
    frappe.db.commit()
    

def project_ace_budget_calculations(item,project_ace_id,job_code,function):
    revise_budget_sales_id=frappe.db.get_value('Revise Budget Sales',{'project_code':project_ace_id},['name'])
    revise_budget_sales_doc=frappe.get_doc('Revise Budget Sales',revise_budget_sales_id)
    if item['cost_type']=="DC":
        if revise_budget_sales_doc.revise_budget_detail:
            for direct in revise_budget_sales_doc.revise_budget_detail:
                if direct.cost_group_code==item['cost_group_code'] and direct.boq_no == item["boq_no"] and direct.working_type == item["working_type"]:
                    if function =="Add":
                        total_utilized_amount=direct.utilized_amount+item['amount']
                        # actual_amount=direct.total+direct.ace_amount
                        if direct.total<=0:
                            if total_utilized_amount > direct.ace_amount:
                                frappe.throw(f"<b>Budget is Exceeding for Project Code {job_code} in Revise Budget Sales Direct Cost against Cost Group Code {item['cost_group_code']}.</b>")
                        else:
                            if total_utilized_amount > direct.total:
                                frappe.throw(f"<b>Budget is Exceeding for Project Code {job_code} in Revise Budget Sales Direct Cost against Cost Group Code {item['cost_group_code']}.</b>")
                        direct.balance_amount=direct.balance_amount-item['amount']
                        direct.utilized_quantity+=item['quantity']
                    if function =="Remove":
                        direct.utilized_quantity-=item['quantity']
                        total_utilized_amount=direct.utilized_amount-item['amount']
                        actual_amount=direct.total+direct.ace_amount
                        direct.balance_amount=direct.balance_amount+item['amount']
                    direct.utilized_amount=total_utilized_amount
                   
    if item['cost_type']=="IDC":
        if revise_budget_sales_doc.indirect_cost:
            for indirect in revise_budget_sales_doc.indirect_cost:
                if indirect.cost_group == item['cost_group_code'] and indirect.cost_family_code == item['cost_family_code']:
                    if function =="Add":
                        total_utilized_amount=indirect.utilized_amount+item['amount']
                        if indirect.revise_amount<=0:
                            if total_utilized_amount > indirect.budget:
                                frappe.throw(f"<b>Budget is Exceeding for Project Code {job_code} in Revise Budget Sales Indirect Cost against Cost Group Code {item['cost_group_code']}.</b>")
                        else:
                            if total_utilized_amount > indirect.revise_amount:
                                frappe.throw(f"<b>Budget is Exceeding for Project Code {job_code} in Revise Budget Sales Indirect Cost against Cost Group Code {item['cost_group_code']}.</b>")
                        indirect.utilized_quantity=indirect.utilized_quantity+item['quantity']
                        indirect.balance_amount=indirect.balance_amount-item['amount']
                    if function == "Remove":
                        indirect.utilized_quantity=indirect.utilized_quantity-item['quantity']
                        total_utilized_amount=indirect.utilized_amount-item['amount']
                        indirect.balance_amount=indirect.balance_amount+item['amount']
                    indirect.utilized_amount=total_utilized_amount
    revise_budget_sales_doc.flags.ignore_mandatory=True
    revise_budget_sales_doc.flags.ignore_links=True
    revise_budget_sales_doc.save(ignore_permissions=True)
    frappe.db.commit()

def auto_create_asset(item_code):
    item_doc=frappe.get_doc('Item',item_code)
    if item_doc:
        if item_doc.auto_create_assets==0:
            item_doc.auto_create_assets=1
            item_doc.save(ignore_permissions=True)
    
def common_func(request_creation,function_type,target_warehouse=None,supplier=None):
    if function_type in ["Asset Request","Material Request"]:
        doctype_name="Material Request"
    else:
        doctype_name=function_type
    doc=frappe.get_doc({"doctype": doctype_name})
    if function_type in ['Purchase Order','Material Request']:
        job_register_dict = frappe.db.get_value('Job Register', request_creation['project_code'], ['business_unit', 'company_letter','job_code'], as_dict=1)
        doc.custom_company_name=job_register_dict.company_letter
        doc.custom_bussiness_unit=job_register_dict.business_unit
        doc.custom_job_code=job_register_dict.job_code
        doc.material_request_type="Purchase"
        if request_creation['request_creation_type']=="Purchase Request":
            doc.naming_series=f".{job_register_dict.company_letter}.-.{job_register_dict.business_unit}.-.YYYY.-PRC.-.{job_register_dict.job_code}.-.###"
        if request_creation['request_creation_type']=="Service Request":
            doc.naming_series=f".{job_register_dict.company_letter}.-.{job_register_dict.business_unit}.-.YYYY.-SRC.-.{job_register_dict.job_code}.-.###"
        if request_creation['request_creation_type']=="Asset Request":
            doc.naming_series=f".{job_register_dict.company_letter}.-.{job_register_dict.business_unit}.-.YYYY.-ARC.-.{job_register_dict.job_code}.-.###"
       
    doc.custom_order_type=request_creation['request_creation_type']
    if "company" in request_creation:
        doc.company = request_creation["company"]
    else:
        doc.company = ""
    doc.custom_project_code=request_creation['project_code']
    doc.custom_project_name=request_creation['project_name']
    doc.transaction_date=frappe.utils.today()
    if request_creation['request_creation_type']=='Asset Request':
        if target_warehouse:
            doc.set_warehouse=target_warehouse
    if function_type  in ['Purchase Order','Purchase Receipt']:
        if supplier:
            doc.supplier=supplier
    # if request_creation['request_creation_type']=='Service Request':
    #     if supplier:
    #         doc.supplier=supplier
    deleted_rows=[]
    reference_items_list=[]
    frappe.log_error("refer Item Two", reference_items_list)

    for item in request_creation["items"]:
        frappe.log_error("Item Data", item)
        if "__checked" in item.keys():
            if item['__checked']==1:
                reference_items(reference_items_list,item)
                frappe.log_error("refer Item", reference_items)
                # if function_type in ["Material Request","Purchase Order"]:
                #     budget_calculations(item)
                if function_type=="Asset Request":
                    auto_create_asset(item['item_code'])
                deleted_rows.append(item["name"])
                new_row=doc.append("items",{}) 
                new_row.item_code=item["item_code"]
                new_row.qty=item["quantity"]
                new_row.custom_original_qty=item["quantity"]
                new_row.custom_modified_qty=item["quantity"]
                new_row.custom_original_amount=item["quantity"] * item["rate"]
                new_row.custom_modified_amount=item["quantity"] * item["rate"]
                new_row.rate=item["rate"]
                new_row.custom_original_rate=item["rate"]
                new_row.custom_modified_rate=item["rate"]
                new_row.custom_reference_doctype="Request Creation"
                new_row.custom_reference_id=request_creation['name']
                if "project_type" in item.keys():
                    new_row.custom_project_type=item["project_type"]
                if "request_type" in item.keys():
                    new_row.custom_request_type=item["request_type"]
                if "boq_no"in item.keys():
                    new_row.custom_boq_no=item["boq_no"]
                if "working_type" in item.keys():
                    new_row.custom_working_type=item["working_type"]
                if "cost_group_code" in item.keys():
                    new_row.custom_cost_group_code=item["cost_group_code"]
                if "cost_package_code" in item.keys():
                    new_row.custom_cost_package_code=item["cost_package_code"]
                if "schedule_date" in item.keys() and function_type=="Purchase Order":
                    new_row.schedule_date=item["schedule_date"]
                    transaction_date=item["schedule_date"]
                if "cost_family_code" in item.keys():
                    new_row.custom_cost_family_code=item["cost_family_code"]
                if "project_code" in item.keys():
                    new_row.custom_project_code=item["project_code"]
                if "cost_type" in item.keys():
                    new_row.custom_cost_type=item["cost_type"]
                if "hsnsac_code" in item.keys():
                    new_row.gst_hsn_code=item["hsnsac_code"]
                new_row.schedule_date=frappe.utils.today()
    if function_type=="Purchase Order":
        doc.schedule_date=transaction_date
    if function_type=="Purchase Receipt":
        doc.custom_is_direct_purchase=1
    if reference_items_list:
        for reference in reference_items_list:
            reference_row=doc.append("custom_reference_items",{})
            reference_row.item_code=reference['item_code']
            reference_row.item_name=reference['item_name']
            reference_row.qty=reference['qty']
            reference_row.rate=reference['rate']
            reference_row.amount=reference['amount']
    doc.insert(ignore_mandatory=True)
    frappe.db.commit()
    frappe.log_error("Reference Item",doc.custom_reference_items)
    return {"function":"Success","value":f"<b>{function_type}/Service is Created</b>","deleted_rows":deleted_rows}