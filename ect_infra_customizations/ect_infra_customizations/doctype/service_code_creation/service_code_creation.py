# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class ServiceCodeCreation(Document):
      pass
  



  


@frappe.whitelist()
def calNumber(classi=None, classii=None, classiii=None, unit=None):
    if frappe.db.exists("Service Code Creation", {"class_01": classi, "class_02": classii, "class_03": classiii, "unit": unit}):
        return frappe.db.get_value("Service Code Creation", {"class_01": classi, "class_02": classii, "class_03": classiii, "unit": unit}, "number")
    else:
        res = frappe.db.sql(
            """SELECT
                    MAX(number) as num
                FROM
                    `tabService Code Creation`
            """, as_dict=1)
        frappe.log_error("Res", res)
        
        if not res[0]["num"]:
            return "001"
        else:
            frappe.log_error("NUmb to be incre", res[0]["num"])
            resNum = int(res[0]["num"]) + 1
            return str(resNum).zfill(3)

 
# @frappe.whitelist()
# def setNumber(number):
#     frappe.log_error("num", number)
#     existing_names = frappe.get_list('Service Code Creation',
#                                      fields=['name'],
#                                      order_by='creation DESC')

#     name_dict = {}
#     for name in existing_names:
#         frappe.log_error("name",name)
#         name_dict[name.get('name')] = True
#     alphabets = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
#     for alphabet in alphabets: 
#         frappe.log_error("alpha",alphabet)
#         frappe.log_error("crt")
#         if str(number) + alphabet not in name_dict:
#             name = str(number) + alphabet
#             return name
#     else:
#         frappe.log_error("Default")
#         name = str(number) + 'A'
#         return name

@frappe.whitelist()
def setNumber(number):
    frappe.log_error("Received number:", number)
    
    existing_names = frappe.get_list('Service Code Creation',
                                     fields=['alphabet'],
                                     order_by='creation DESC')

    name_dict = {name['alphabet']: True for name in existing_names}

    alphabets = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    
  
    frappe.log_error("Existing names:", list(name_dict.keys()))

    for alphabet in alphabets:
        potential_name = str(number) + alphabet
        frappe.log_error("Checking potential name:", potential_name)
        
        if potential_name not in name_dict:
            frappe.log_error("Unique name found:", potential_name)
            return potential_name
    
   
    frappe.log_error("Default name used")
    return str(number) + 'A'

 
 
 
 
 
 
 
 
   
@frappe.whitelist()
def class02 (class02):
    class02 =frappe.db.get_value('Service Code Class 02 Des',class02, ['class02'])
    frappe.log_error("Value", class02)
    return class02  
    

 
 
 
 
 
   
# @frappe.whitelist(allow_guest=True)
# def get_previousdata(classi=None, classii=None, classiii=None, unit=None):
#     sql_query = """
#         SELECT
#         SCC.class_01,
#         SCC.class_02,
#         SCC.class_03,
#         SCC.unit,
#         SCC.number
#         FROM
#          `tabService Code Creation` AS SCC
#         WHERE 
#           class_01 = %(classi)s AND class_02 = %(classii)s AND class_03 = %(classiii)s AND unit = %(unit)s
        
#         """
#     results = frappe.db.sql(sql_query, {'classi': classi, 'classii': classii, 'classiii': classiii, 'unit': unit}, as_dict=True)
#     frappe.log_error("res", results)

#     if len(results) == 0:
#         frappe.log_error("No results found.")
#         return '001'
#     else:
#         last_number = results[0]['number']
#         frappe.log_error("num",last_number)
#         if last_number:
#             frappe.log_error("Returning last number.")
#             return last_number
#         if not last_number:
#             frappe.log_error("Incrementing last number.")
#             return str(int(last_number) + 1).zfill(3)







 # if not results:
    #     val = int('001') + 1
    #     return str(val).zfill(3)
    # else:
    #     return '001'

@frappe.whitelist(allow_guest=True)
def create_item(name=None, hsn=None, final_output=None,uom=None):
    try:
        exists_job = frappe.db.exists({"doctype": "Item", "custom_service_code": name})
        frappe.log_error(exists_job)

        if not exists_job:
            
            item = frappe.new_doc("Item")
            item.custom_service_code =name
            item.item_group = "Service Group"
            item.is_stock_item = "0"
            item.item_code = name
            item.gst_hsn_code = hsn
            item.custom_tittle= final_output
            item.description= final_output
            item.stock_uom= uom
            item.insert(ignore_mandatory=True)
            frappe.db.commit()
        else:
           
            item_update = frappe.get_doc("Item", {"custom_service_code":name })
            item_update.custom_service_code =name
            item_update.item_group = "Service Group"
            item_update.is_stock_item = "0"
            item_update.item_code = name
            item_update.gst_hsn_code = hsn
            item_update.custom_tittle= final_output
            item_update.description= final_output
            item_update.stock_uom= uom
            item_update.save()
            frappe.db.commit()

      

        return True

    except Exception as e:
        frappe.log_error("Error creating Item: {}".format(str(e)))
        frappe.throw("An error occurred while creating Item. Please check the log for details.")


    
@frappe.whitelist(allow_guest=True)
def create_register(code=None, creator=None):
    try:
        exists_job = frappe.db.exists({"doctype": "Service Management Register", "service_code": code})
        frappe.log_error(exists_job)
        
        if not exists_job:
            plan_register = frappe.new_doc('Service Management Register')
            plan_register.service_code = code
            plan_register.type = "Material Code"
            plan_register.creator= creator
            plan_register.insert()
            frappe.db.commit()
        else:
            update_plan = frappe.get_doc('Service Management Register', {'service_code': code})
            update_plan.service_code = code
            update_plan.type = "Material Code"
            update_plan.creator= creator
            update_plan.save()
            frappe.db.commit()

        return True

    except Exception as e:
        frappe.log_error("Error creating project Register: {}".format(str(e)))
        frappe.throw("An error occurred while creating Service Management Register.")





@frappe.whitelist(allow_guest=True)
def set_State(code):
    frappe.log_error(code)
    project_registers = frappe.get_doc('Service Management Register', {'service_code': code})
    if project_registers:
        project_registers.status = "Request For Approval"
        project_registers.save()
        frappe.db.commit()

        
        
@frappe.whitelist(allow_guest=True)
def set_Approved(code):
    
    project_registers = frappe.get_doc('Service Management Register', {'service_code': code})
    if project_registers:
        project_registers.status="Authorized"
        project_registers.save()
        frappe.db.commit()
        
@frappe.whitelist(allow_guest=True)
def set_Rejected(code):
   
    project_registers = frappe.get_doc('Service Management Register', {'service_code': code})
    if project_registers:
        project_registers.status="Rejected"
        project_registers.save()
        frappe.db.commit()

@frappe.whitelist(allow_guest=True)
def set_Resent(code):
   
    project_registers = frappe.get_doc('Service Management Register', {'service_code': code})
    if project_registers:
        project_registers.status="Resend"
        project_registers.save()
        frappe.db.commit()
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
          
  
#  def autoname(self):
#     existing_names = frappe.get_list('Service Code Creation',
#                                      fields=['name'],
#                                      order_by='creation DESC')

#     name_dict = {}
#     for name in existing_names:
      
#         name_dict[name.get('name')] = True
#     alphabets = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
#     for alphabet in alphabets:
        
#         if str(self.number) + alphabet not in name_dict:
#             frappe.log_error("alpha",type(alphabet))
#             frappe.log_error("work",type(self.nature_of_work))
#             frappe.log_error("numb",str(self.number))
#             frappe.log_error("group",type(self.service_group))
#             self.name = self.service_group + self.nature_of_work + str(self.number) + alphabet
#             break
#     else:
#         frappe.log_error("Default")
#         self.name = self.service_group + self.nature_of_work + str(self.number) + 'A'
#     if not self.name:
#         frappe.throw('Failed to generate unique name')
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        #   def autoname(self):
        # # Get the last created document
        # last_doc = frappe.db.get_value('Service Code Creation', None, 'name', order_by='creation DESC')

        # # Extract the numeric part and the letter part of the last document's name
        # if last_doc:
        #     last_number = int(last_doc[:-1])
        #     last_letter = last_doc[-1]
        # else:
        #     last_number = 0
        #     last_letter = 'A'

        # # Increment the number and update the letter if needed
        # if last_letter == 'Z':
        #     new_number = str(last_number + 1).zfill(3)
        #     new_letter = 'A'
        # else:
        #     new_number = str(last_number).zfill(3)
        #     new_letter = chr(ord(last_letter) + 1)

        # # Set the name using the incremented number and letter
        # self.name = new_number + new_letter

   
    
# def autoname(self):
        
#         existing_names = frappe.get_list('Service Code Creation',
#                                          fields=['name'],
#                                          order_by='creation DESC')

       
#         name_dict = {}
#         for name in existing_names:
#             name_dict[name.get('name')] = True
#         alphabets = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
#         for alphabet in alphabets:
          
#             if self.cost_family_code + alphabet not in name_dict:
#                 self.name = self.cost_family_code + alphabet
#                 break
#         else:
#             self.name = self.cost_family_code + 'A'
#         if not self.name:
#             frappe.throw('Failed to generate unique name')