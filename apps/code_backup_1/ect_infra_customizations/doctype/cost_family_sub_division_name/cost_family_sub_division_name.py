# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class CostFamilySubDivisionName(Document):
	pass
# @frappe.whitelist()
# def value_filter():
#      value = frappe.db.get_all('Cost Family Division Code',pluck='cost_family_division_name')
#      resList = []
#      for each in value:
#          if each:
#              var code = (codes)+1
#             resList.append(each)
#      else :   
#          var codes = "001"
            
#     return resList




# @frappe.whitelist()
# def value_filter(division=None):
#     resList = []
#     codes = 1
    
#     if division in resList:
       
#         codes += 1
#         resList.append(codes)
#     else:
#         resList.append(division)
    
#     return resList


# @frappe.whitelist()
# def value_filter(division=None):
#     resList = []
#     codes = 1
    
#     if division in resList:
#         codes += 1
#         resList.append(codes)
#     else:
#         resList.append(division)
    
   
#     resDict = {value: index + 1 for index, value in enumerate(resList)}
    
#     return resDict

# @frappe.whitelist()
# def value_filter(division=None):
#     resList = []
#     codes = 1
    
#     if division in resList:
#         codes += 1
#         # resList.append(codes)
#         resList.append(division)
#     else:
#         resList.append(division)
#         return resList
# @frappe.whitelist()
# def value_filter(division=None):
#     resList = {}
#     codes = 1  
    
#     if division in resList:
      
#         resList[division] = division
#         frappe.log_error(list=resList[division])
#         resList['codes'] = codes+1
       
#     else:
#            return resList
        # resList[division] = division
        # frappe.log_error(resList[division])
        # resList['codes'] = codes
    
  



# @frappe.whitelist()
# def value_filter():
#     value = frappe.db.get_all('Cost Family Division Code', pluck='cost_family_division_name')
#     resList = []
#     codes = 1

#     for each in value:
#         if each in resList:
#             codes += 1
#             code_str = "{:03d}".format(codes)  # Format codes as "001", "002", etc.
#             resList.append(code_str)
#             frm.set_value('code', code_str)
#         else:
#             code_str = "{:03d}".format(codes)  # Format codes as "001", "002", etc.
#             resList.append(each)
#             resList.append(code_str)
#             frm.set_value('code', code_str)

#     return resList




# @frappe.whitelist()
# def value_filter(division=None):
   
#     resList = []
#     codes = 1  

    
#         resList.append(each)
#         if division == each:
#             codes += 1  
#             resList.append(codes)
    
#     return resList