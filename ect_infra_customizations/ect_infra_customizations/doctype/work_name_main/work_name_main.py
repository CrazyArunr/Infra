# import frappe
# from frappe.model.document import Document

# class WorkNameMain(Document):
#     pass

# @frappe.whitelist()
# def generate_next_code_alphabetic(doc, method=None):
#     existing_names = frappe.get_list('Work Name Main',
#                                      fields=['code_alphabetic'],
#                                      order_by='creation DESC')
#     frappe.log_error("existing names", existing_names)
    
#     name_dict = {name.get('code_alphabetic'): True for name in existing_names}
#     alphabets = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
#     next_name = get_next_name(alphabets, name_dict)
#     frappe.log_error("next name", next_name)
#     return next_name

# def get_next_name(alphabets, name_dict):
#     current_name = 'A'
    
#     if name_dict:
#         latest_name = max(name_dict.keys(), key=lambda x: (len(x), x))
#         current_name = increment_string(latest_name, alphabets)
        
#     while current_name in name_dict:
#         current_name = increment_string(current_name, alphabets)
#         frappe.log_error("current name", current_name)
        
#     return current_name

# def increment_string(current_name, alphabets):
#     current_list = list(current_name)
#     for i in range(len(current_list) - 1, -1, -1):
#         if current_list[i] == 'Z':
#             current_list[i] = 'A'
#             if i == 0:
#                 current_list.insert(0, 'A')
#         else:
#             current_list[i] = alphabets[alphabets.index(current_list[i]) + 1]
#             break
#     return ''.join(current_list)



import frappe
from frappe.model.document import Document

class WorkNameMain(Document):
    pass

@frappe.whitelist()
def generate_next_code_alphabetic():
    # Get the latest code_alphabetic from Work Name Main
    existing_names = frappe.db.get_list('Work Name Main', 
                                        filters={}, 
                                        fields=['code_alphabetic'], 
                                        order_by='creation DESC')
    frappe.log_error("existing names", existing_names)

  
    if not existing_names:
        next_name = 'A'
    else:
        latest_name = existing_names[0].get('code_alphabetic')
        next_name = increment_string(latest_name)
    
    frappe.log_error("Next name", next_name)
    return next_name

def increment_string(current_name):
    alphabets = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    current_list = list(current_name)
    
    for i in range(len(current_list) - 1, -1, -1):
        if current_list[i] == 'Z':
            current_list[i] = 'A'
            if i == 0:
                current_list.insert(0, 'A')
        else:
            current_list[i] = alphabets[alphabets.index(current_list[i]) + 1]
            break
    
    return ''.join(current_list)
