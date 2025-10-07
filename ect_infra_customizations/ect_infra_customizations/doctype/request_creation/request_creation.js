// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('Request Creation', {
	refresh: function(frm) {
		// $.ajax({
        //     success:function(){
        //         $('button[class="btn btn-primary btn-sm primary-action"] span[data-label="Update"]').click()
        //     }
        // })
		frm.previous_idx = 0
		frm.set_df_property('child_table_section_section','hidden',1)
		$("[class='btn btn-xs btn-secondary grid-add-row']").remove()
		// $("[data-fieldname='items']").click(function (event) {
		// 	$("[class='btn btn-xs btn-danger grid-remove-rows']").remove()
		// 	$("[class='btn btn-xs btn-danger grid-remove-all-rows']").remove()
		// })
		$("[data-fieldname='plan_startup_details']").click(function (event) {
			$("[class='btn btn-xs btn-danger grid-remove-rows']").remove()
			var child_table=frm.doc.plan_startup_details
			var budget="PLAN STARTUP"
			rc_budget_calculations(frm,child_table,budget)	
		})
		$("[data-fieldname='direct_cost_details']").click(function (event) {
			$("[class='btn btn-xs btn-danger grid-remove-rows']").remove()
			var child_table=frm.doc.direct_cost_details
			var budget="DIRECT"
			rc_budget_calculations(frm,child_table,budget)
		})
		$("[data-fieldname='indirect_cost_details']").click(function (event) {
			$("[class='btn btn-xs btn-danger grid-remove-rows']").remove()
			var child_table=frm.doc.indirect_cost_details
			var budget="INDIRECT"
			rc_budget_calculations(frm,child_table,budget)
		})
		setTimeout(() => {
			frm.set_query("project_code",()=>{
				return{
					filters:{
						status:'Authorized',
						status_mis:'Authorized',
						status_warehouse:'Authorized'
					}
				}
			})
		}, 10);
		if(frm.doc.request_creation_type=='Asset Request'){
			frm.set_df_property('child_table_section_section','hidden',0)
			frm.set_query("request_item",()=>{
				return{
					filters:{
						is_fixed_asset:1
					}
				}
			})
		}
		if(frm.doc.request_creation_type=="Purchase Request"){
			frm.set_query("request_item",()=>{
				return{
					filters:{
						is_stock_item:1
					}
				}
			})
		}
		if(frm.doc.request_creation_type=="Service Request"){
			frm.set_query("request_item",()=>{
				return{
					filters:{
						is_stock_item:0,
						is_fixed_asset:0
					}
				}
			})
		}
		if(frm.doc.docstatus==1){
			frm.set_df_property('child_table_section_section','hidden',1)
			var request_list=["Service Request","Purchase Request"]
			if(frm.doc.request_creation_type=="Purchase Request" && !frm.doc.is_direct_purchase){
				frm.add_custom_button(("Material Request"), function(){
					var  item_child = check_line_item_select(frm)
					if (item_child==0){
						frappe.throw(__(' You are <b>Not Selecting</b> any <b>Line Items</b> '))
					}
					else{
						frappe.call({
							method: 'ect_infra_customizations.ect_infra_customizations.doctype.request_creation.request_creation.create_material_request',
							args: {
								doc: frm.doc,
							},
							async:true,
							freeeze:true,
							freeze_message:"Creating Material Request",
							callback: function (r) {
								if (r.message) {
									if(r.message.function=='Success'){
										result(frm,r)
									}
									setTimeout(() => {
										frm.save('Update')
									}, 1200);
								}
							}
						});
					}
				},__(" Create ")).addClass("btn-primary")
			}
			
			if(frm.doc.request_creation_type=="Service Request"  && !frm.doc.is_direct_purchase){
				frm.add_custom_button(("Service Request"), function(){
					var  item_child = check_line_item_select(frm)
					if (item_child==0){
						frappe.throw(__(' You are <b>Not Selecting</b> any <b>Line Items</b> '))
					}
					else{
						frappe.call({
							method: 'ect_infra_customizations.ect_infra_customizations.doctype.request_creation.request_creation.create_material_request',
							args: {
								doc: frm.doc,
							},
							async:true,
							freeeze:true,
							freeze_message:"Creating Service Request",
							callback: function (r) {
								if (r.message) {
									if(r.message.function=='Success'){
										result(frm,r)
									}
									setTimeout(() => {
										frm.save('Update')
									}, 1200);
								}
							}
						});
						/*
						let d = new frappe.ui.Dialog({
							title: 'Enter Supplier details',
							fields: [
								{
									label: 'Supplier',
									fieldname: 'supplier',
									fieldtype: 'Link',
									options:'Supplier',
									reqd:1
								},
							],
							size: 'small', // small, large, extra-large 
							primary_action_label: 'Submit',
							primary_action(values) {
								frappe.call({
									method: 'ect_infra_customizations.ect_infra_customizations.doctype.request_creation.request_creation.create_purchase_order',
									args: {
										doc: frm.doc,
										supplier:values.supplier
									},
									async:true,
									freeeze:true,
									freeze_message:"Creating Purchase Order",
									callback: function (r) {
										if (r.message) {
											if(r.message.function=='Success'){
												result(frm,r)
											}
											setTimeout(() => {
												frm.save('Update')
											}, 1200);
										}
									}
								});
								d.hide();
							}
						});
						d.show();
						*/
					}
				},__(" Create ")).addClass("btn-primary")
			}

			if(frm.doc.request_creation_type=="Asset Request"  && !frm.doc.is_direct_purchase){
				frm.add_custom_button(("Asset"), function(){
					var  item_child = check_line_item_select(frm)
					if (item_child==0){
						frappe.throw(__(' You are <b>Not Selecting</b> any <b>Line Items</b> '))
					}
					else{
						let d = new frappe.ui.Dialog({
							title: 'Enter Supplier details',
							fields: [
								{
									label: 'Target Warehouse',
									fieldname: 'target_warehouse',
									fieldtype: 'Link',
									options:'Warehouse',
									reqd:1
								},
							],
							get_query() {
								return {
									filters: {
										company: frm.doc.company
									}
								};
							},
							size: 'small', // small, large, extra-large 
							primary_action_label: 'Submit',
							primary_action(values) {
								frappe.call({
									method: 'ect_infra_customizations.ect_infra_customizations.doctype.request_creation.request_creation.create_asset',
									args: {
										doc: frm.doc,
										target_warehouse:values.target_warehouse
									},
									async:true,
									freeeze:true,
									freeze_message:"Creating Asset",
									callback: function (r) {
										if (r.message) {
											if(r.message.function=='Success'){
												result(frm,r)
											}
											setTimeout(() => {
												frm.save('Update')
											}, 1200);
										}
									}
								});
								d.hide();
							}
						});
						
						d.show();
					}
				},__(" Create ")).addClass("btn-primary")
			}
			if(frm.doc.is_direct_purchase){
				frm.add_custom_button(("Direct Purchase"), function(){
					var  item_child = check_line_item_select(frm)
					if (item_child==0){
						frappe.throw(__(' You are <b>Not Selecting</b> any <b>Line Items</b> '))
					}
					else{
						let d = new frappe.ui.Dialog({
							title: 'Enter Supplier details',
							fields: [
								{
									label: 'Supplier',
									fieldname: 'supplier',
									fieldtype: 'Link',
									options:'Supplier',
									reqd:1
								},
							],
							size: 'small', // small, large, extra-large 
							primary_action_label: 'Submit',
							primary_action(values) {
								frappe.call({
									method: 'ect_infra_customizations.ect_infra_customizations.doctype.request_creation.request_creation.create_purchase_receipt',
									args: {
										doc: frm.doc,
										supplier:values.supplier
									},
									async:true,
									freeeze:true,
									freeze_message:"Creating Purchase Receipt",
									callback: function (r) {
										if (r.message) {
											if(r.message.function=='Success'){
												result(frm,r)
											}
											setTimeout(() => {
												frm.save('Update')
											}, 1200);
										}
									}
								});
								d.hide();
							}
						});
						d.show();
					}
				},__(" Create ")).addClass("btn-primary")
			}
        }
	},
	request_creation_type:function(frm){
		frm.set_value("is_direct_purchase",0)
		frm.refresh_field("is_direct_purchase")
		frm.set_df_property('child_table_section_section','hidden',1)
		var fieldnames=["project_type","request_type","cost_type","boq_no","working_type",'request_item',"uom","last_purchase_rate","rate","quantity","budget_amount","utilized_amount","balance_amount","hsnsac_code"]
		clear_field_names(frm,fieldnames)
		clear_child_tables(frm)
		if(frm.doc.request_creation_type=="Purchase Request"){
			frm.set_query("request_item",()=>{
				return{
					filters:{
						is_stock_item:1
					}
				}
			})
		}
		if(frm.doc.request_creation_type=="Service Request"){
			frm.set_query("request_item",()=>{
				return{
					filters:{
						is_stock_item:0,
						is_fixed_asset:0
					}
				}
			})
		}
		if(frm.doc.request_creation_type=="Asset Request"){
			frm.set_df_property('child_table_section_section','hidden',0)
			frm.set_query("request_item",()=>{
				return{
					filters:{
						is_fixed_asset:1
					}
				}
			})
		}
	},
	project_code:function(frm){
		frm.set_df_property('child_table_section_section','hidden',1)
		var fieldnames=["request_creation_type","project_type","cost_type","request_type","working_type","boq_no",'request_item',"uom","last_purchase_rate","rate","quantity","budget_amount","utilized_amount","balance_amount","hsnsac_code"]
		clear_field_names(frm,fieldnames)
		clear_child_tables(frm)
		if(frm.doc.project_code){
			frappe.call({
				method: 'ect_infra_customizations.ect_infra_customizations.doctype.request_creation.request_creation.get_project_name',
				args: {
					"project_code": frm.doc.project_code,
				},
				async:false,
				callback: function (r) {
					if (r.message) {
						if(r.message.function=='Success'){
							frm.set_value("project_name",r.message.value.project_name)
							frm.set_value("company",r.message.value.company)
						}
						if(r.message.function=='Failed'){
							frm.set_value("project_code","")
							frm.set_value("project_name","")
							frm.set_value("company","")
							frappe.throw({ message: `${r.message.value}`, indicator: "red" }, 5)
						}
					}
				}
			});
		}
		frm.refresh_fields()
	},
	project_name:function(frm){
		frm.set_df_property('child_table_section_section','hidden',1)
	},
	project_type:function(frm){
		frm.set_df_property('child_table_section_section','hidden',1)
		var fieldnames=["cost_type","request_type","boq_no","working_type",'request_item',"uom","last_purchase_rate","rate","quantity","budget_amount","utilized_amount","balance_amount","hsnsac_code"]
		clear_field_names(frm,fieldnames)
		clear_child_tables(frm)
	},
	cost_type:function(frm){
		frm.set_df_property('child_table_section_section','hidden',1)
		var fieldnames=["boq_no","working_type","request_type",'request_item',"uom","last_purchase_rate","rate","quantity","budget_amount","utilized_amount","balance_amount","hsnsac_code"]
		clear_field_names(frm,fieldnames)
		clear_child_tables(frm)
		if(frm.doc.project_code && frm.doc.project_type=="PLAN STARTUP" && frm.doc.cost_type){
			frm.set_df_property('child_table_section_section','hidden',0)
			frappe.call({
				method: 'ect_infra_customizations.ect_infra_customizations.doctype.request_creation.request_creation.get_plan_startup_details',
				args: {
					"project_code": frm.doc.project_code,
					"project_type": frm.doc.project_type,
					"cost_type": frm.doc.cost_type,
				},
				async:false,
				callback: function (r) {
					if(r.message){
						if(r.message.function=='Success'){
							if(frm.doc.cost_type=='IDC'){
								var indirect_cost=r.message.value.indirect_cost_detail
								if(indirect_cost.length>0){
									for(let idc of indirect_cost){
										var indirect_cost_child=cur_frm.add_child("plan_startup_details");
										indirect_cost_child.cost_family_name=idc.cost_family_name
										indirect_cost_child.component=idc.component
										indirect_cost_child.reason=idc.reason
										indirect_cost_child.sanctioned_amount=idc.sanctioned_amount
										indirect_cost_child.request_amountrs=idc.request_amountrs
										indirect_cost_child.balance_amount=idc.balance_amount
										indirect_cost_child.utilized_amount=idc.utilized_amount
										indirect_cost_child.approved_amount=idc.approved_amount
										indirect_cost_child.comment=idc.comment
									}
									frm.refresh_field("plan_startup_details")
								}
								else{
									frappe.show_alert({ message: `<b>There is No Indirect Cost</b> is  <b>Mapped </b> `, indicator: "red" }, 5)
								}
							}
							if(frm.doc.cost_type=='DC'){
								var direct_cost=r.message.value.direct_cost_detail
								if(direct_cost.length>0){
									for(let idc of direct_cost){
										var direct_cost_child=cur_frm.add_child("plan_startup_details");
										direct_cost_child.cost_family_name=idc.cost_family_name
										direct_cost_child.component=idc.component
										direct_cost_child.reason=idc.reason
										direct_cost_child.sanctioned_amount=idc.sanctioned_amount
										direct_cost_child.request_amountrs=idc.request_amountrs
										direct_cost_child.balance_amount=idc.balance_amount
										direct_cost_child.utilized_amount=idc.utilized_amount
										direct_cost_child.approved_amount=idc.approved_amount
										direct_cost_child.comment=idc.comment
									}
									frm.refresh_field("plan_startup_details")
								}
								else{
									frappe.show_alert({ message: `<b>There is No Indirect Cost</b> is  <b>Mapped </b> `, indicator: "red" }, 5)
								}
							}
						}
						if(r.message.function=='Failed'){
							frappe.show_alert({ message: `${r.message.value}`, indicator: "red" }, 5)
						}
					}
				}
			})
		}
		if(frm.doc.cost_type=="IDC" && frm.doc.project_type=="PROJECT ACE"){
			frm.set_df_property('child_table_section_section','hidden',0)
			frappe.call({
				method: 'ect_infra_customizations.ect_infra_customizations.doctype.request_creation.request_creation.get_direct_indirect_cost_details',
				args: {
					"project_code": frm.doc.project_code,
					"project_type": frm.doc.project_type,
					"cost_type": frm.doc.cost_type,
				},
				async:false,
				callback: function (r) {
					console.log("idc",r.message);
					if(r.message){
						if(r.message.function=='Success'){
							if(r.message.cost_type=='IDC'){
								var indirect_cost=r.message.value.indirect_cost
								if(indirect_cost){
									for(let idc of indirect_cost){
										var indirect_cost_child=cur_frm.add_child("indirect_cost_details");
										indirect_cost_child.approved_amount=idc.approved_amount
										indirect_cost_child.balance_amount=idc.balance_amount
										indirect_cost_child.budget=idc.budget
										indirect_cost_child.cost=idc.cost
										indirect_cost_child.cost_family_code=idc.cost_family_code
										indirect_cost_child.cost_group=idc.cost_group
										indirect_cost_child.cost_group_code=idc.cost_group_code
										indirect_cost_child.cost_package=idc.cost_package
										indirect_cost_child.cost_package_code=idc.cost_package_code
										indirect_cost_child.cost_type=idc.cost_type
										indirect_cost_child.unit=idc.unit
										indirect_cost_child.units=idc.units
										indirect_cost_child.revise_amount=idc.revise_amount
										indirect_cost_child.utilized_amount=idc.utilized_amount
										indirect_cost_child.utilized_quantity=idc.utilized_quantity
										indirect_cost_child.work_name_main=idc.work_name_main
										indirect_cost_child.work_sub_category=idc.work_sub_category
										indirect_cost_child.work_sub_category_ii=idc.work_sub_category_ii
										indirect_cost_child.work_sub_category_iii=idc.work_sub_category_iii
										indirect_cost_child.working_category=idc.working_category
										indirect_cost_child.working_type=idc.working_type
										indirect_cost_child.description=idc.description
										indirect_cost_child.attach_file1=idc.attach_file1
										indirect_cost_child.attach_file2=idc.attach_file2
										indirect_cost_child.attach_file3=idc.attach_file3
									}
									frm.refresh_field("indirect_cost_details")
								}
								else{
									frappe.show_alert({ message: `<b>There is No Indirect Cost</b> is  <b>Mapped </b> `, indicator: "red" }, 5)
								}
							}
						}
						if(r.message.function=='Failed'){
							frappe.show_alert({ message: `${r.message.value}`, indicator: "red" }, 5)
						}
					}
				}
			})
		}

	},
	request_type:function(frm){
		frm.set_query("working_type",()=>{
			return{
				filters:{
					working_type:frm.doc.request_type,
				}
			}
		})
		frm.set_df_property('child_table_section_section','hidden',1)
		var fieldnames=["boq_no","working_type",'request_item',"uom","last_purchase_rate","rate","quantity","budget_amount","utilized_amount","balance_amount","hsnsac_code"]
		clear_field_names(frm,fieldnames)
		clear_child_tables(frm)
		// if(frm.doc.request_creation_type=="Purchase Request"){
		// 	frm.set_query("working_type",()=>{
		// 		return{
		// 			filters:{
		// 				working_type:frm.doc.request_type,
		// 				is_maintain_stock:1
		// 			}
		// 		}
		// 	})
		// }
		// if(frm.doc.request_creation_type=="Service Request"){
		// 	frm.set_query("working_type",()=>{
		// 		return{
		// 			filters:{
		// 				working_type:frm.doc.request_type,
		// 				is_maintain_stock:0
		// 			}
		// 		}
		// 	})
		// }
	},
	working_type:function(frm){
		frm.set_df_property('child_table_section_section','hidden',1)
		var fieldnames=["boq_no",'request_item',"hsnsac_code","uom","last_purchase_rate","rate","quantity","budget_amount","utilized_amount","balance_amount"]
		clear_field_names(frm,fieldnames)
		clear_child_tables(frm)
		if(frm.doc.cost_type=="DC" && frm.doc.project_type=="PROJECT ACE" && frm.doc.working_type){
			frappe.call({
				method: 'ect_infra_customizations.ect_infra_customizations.doctype.request_creation.request_creation.get_boq_no_details',
				args: {
					"project_code": frm.doc.project_code,
					"project_type": frm.doc.project_type,
					"cost_type": frm.doc.cost_type,
					"working_type": frm.doc.working_type,
				},
				async:false,
				callback: function (r) {
					if (r.message) {
						if(r.message.function=='Success'){
							if(r.message.value.includes(",")){
								var boq_list=r.message.value.split(",")
							}
							else{
								var boq_list=[r.message.value]
							}
							frm.set_df_property('boq_no', 'options',boq_list);
							frm.refresh_field('boq_no');
						}
						if(r.message.function=='Failed'){
							frm.set_value("working_type","")
							frm.refresh_field("working_type")
							frappe.throw({ message: `${r.message.value}`, indicator: "red" }, 5)
						}
					}
				}
			})
		}
	},
	boq_no:function(frm){
		frm.set_df_property('child_table_section_section','hidden',0)
		var fieldnames=['request_item',"hsnsac_code","uom","last_purchase_rate","rate","quantity","budget_amount","utilized_amount","balance_amount"]
		clear_field_names(frm,fieldnames)
		clear_child_tables(frm)
		if(frm.doc.project_code && frm.doc.project_type=="PROJECT ACE" && frm.doc.cost_type=='DC'&& frm.doc.boq_no && frm.doc.working_type){
			frappe.call({
				method: 'ect_infra_customizations.ect_infra_customizations.doctype.request_creation.request_creation.get_direct_indirect_cost_details',
				args: {
					"project_code": frm.doc.project_code,
					"project_type": frm.doc.project_type,
					"cost_type": frm.doc.cost_type,
				},
				async:false,
				callback: function (r) {
					if(r.message){
						if(r.message.function=='Success'){
							if(r.message.cost_type=='DC'){
								//For Direct Cost Details
								if(r.message.value.revise_budget_detail.length>0){
									var exists=0
									for(var dc of r.message.value.revise_budget_detail){
										if(dc.boq_no==frm.doc.boq_no && dc.working_type==frm.doc.working_type){
											var direct_cost_child=cur_frm.add_child("direct_cost_details");
											direct_cost_child.ace_amount=dc.ace_amount
											direct_cost_child.ace_quantity=dc.ace_quantity
											direct_cost_child.ace_rate=dc.ace_rate
											direct_cost_child.amendment_qty=dc.amendment_qty
											direct_cost_child.balance_amount=dc.balance_amount
											direct_cost_child.boq_name=dc.boq_name
											direct_cost_child.boq_no=dc.boq_no
											direct_cost_child.boq_short_item=dc.boq_short_item
											direct_cost_child.boq_type=dc.boq_type
											direct_cost_child.cost_family_code=dc.cost_family_code
											direct_cost_child.cost_group_code=dc.cost_group_code
											direct_cost_child.cost_package_code=dc.cost_package_code
											direct_cost_child.original_estimate_for_revised_quantity=dc.original_estimate_for_revised_quantity
											direct_cost_child.original_estimate_for_revised_rate=dc.original_estimate_for_revised_rate
											direct_cost_child.total=dc.total
											direct_cost_child.unit=dc.unit
											direct_cost_child.utilized_amount=dc.utilized_amount
											direct_cost_child.utilized_quantity=dc.utilized_quantity
											direct_cost_child.sales_rate_basic=dc.sales_rate_basic
											direct_cost_child.working_type=dc.working_type
											direct_cost_child.comment=dc.comment
											exists=1
										}
									}
									frm.refresh_field("direct_cost_details")
									if(exists==0){
										frappe.show_alert({ message: `<b>There is No Direct Cost</b> is  <b>Mapped </b> for <b>BOQ No ${frm.doc.boq_no}</b> and <b>Working Type ${frm.doc.working_type} `, indicator: "red" }, 5)
									}
								}
								else{
									frappe.show_alert({ message: `<b>There is No Direct Cost</b> is  <b>Mapped </b> for <b>BOQ No ${frm.doc.boq_no}</b> and <b>Working Type ${frm.doc.working_type} `, indicator: "red" }, 5)
								}
							}
						}
						if(r.message.function=='Failed'){
							frappe.show_alert({ message: `${r.message.value}`, indicator: "red" }, 5)
						}
					}
				}
			})
		}
	},
	request_item:function(frm){
		if(frm.doc.request_item){
			frappe.call({
				method: 'ect_infra_customizations.ect_infra_customizations.doctype.request_creation.request_creation.get_last_purchase_rate',
				args: {
					"item": frm.doc.request_item,
				},
				async:false,
				callback: function (r) {
					if(r.message){
						frm.set_value('last_purchase_rate',r.message.value)
						frm.refresh_field("last_purchase_rate")
					}
				}
			})
			frappe.call({
				method: 'ect_infra_customizations.ect_infra_customizations.doctype.request_creation.request_creation.get_hsn_sac_code',
				args: {
					"item": frm.doc.request_item,
				},
				async:false,
				callback: function (r) {
					if(r.message){
						if(r.message.function=="Failed"){
							reset_field(frm,"request_item")
							frappe.throw({ message: `${r.message.value}`, indicator: "red" }, 5)
						}
						if(r.message.function=="Success"){
							frm.set_value('hsnsac_code',r.message.value)
							frm.refresh_field("hsnsac_code")
						}
					}
				}
			})

		}
	},
	quantity:function(frm){
		if(frm.doc.rate && frm.doc.quantity){
			frm.set_value("amount",frm.doc.rate * frm.doc.quantity)
			frm.refresh_field("amount")
		}
	},
	rate:function(frm){
		if(frm.doc.rate && frm.doc.request_creation_type=='Purchase Request'){
			frappe.call({
				method: 'ect_infra_customizations.ect_infra_customizations.doctype.request_creation.request_creation.get_purchase_rate_validation',
				args: {
					"item": frm.doc.request_item,
					"rate": frm.doc.rate,
				},
				async:false,
				callback: function (r) {
					if(r.message){
						if(r.message.function=='Failed'){
							reset_field(frm, 'rate')
							frappe.throw({ message: `${r.message.value}`, indicator: "red" }, 5)
						}
					}
				}
			})
		}
		if(frm.doc.rate && frm.doc.quantity){
			frm.set_value("amount",frm.doc.rate * frm.doc.quantity)
			frm.refresh_field("amount")
		}

	},
	add:function(frm){
		if(!frm.doc.request_item){
			frappe.throw(__('<b>Please Select Request Item</b> '))
		}
		else if(!frm.doc.quantity){
			frappe.throw(__('<b>Please Select Quantity</b> '))
		}
		else if(!frm.doc.rate){
			frappe.throw(__('<b>Please Set Rate</b> '))
		}
		else if(frm.doc.request_creation_type=='Asset Request'){
			var item_child=cur_frm.add_child('items')
			item_child.item_code=frm.doc.request_item
			item_child.item_name=frm.doc.item_name
			item_child.quantity=frm.doc.quantity
			item_child.rate=frm.doc.rate
			var amount= frm.doc.quantity *frm.doc.rate
			item_child.amount=amount
			item_child.project_code=frm.doc.project_code
			item_child.project_name=frm.doc.project_name
			frm.refresh_field("items")
			frm.set_df_property('child_table_section_section','hidden',1)
			clear_child_tables(frm)
			var fieldnames=["request_creation_type","request_type","project_type","cost_type","boq_no","working_type",'request_item',"uom","last_purchase_rate","rate","quantity","budget_amount","utilized_amount","balance_amount"]
			clear_field_names(frm,fieldnames)
			frm.save()
		}
		else{
			var  plan_startup=0
			var  direct_cost=0
			var  indirect_cost=0
			if(frm.doc.plan_startup_details.length>0){
				for(var item of frm.doc.plan_startup_details){
					if(item.__checked==1){
						plan_startup=plan_startup+1
					}
				}
			}
			if(frm.doc.direct_cost_details.length>0){
				for(var item of frm.doc.direct_cost_details){
					if(item.__checked==1){
						direct_cost=direct_cost+1
					}
				}
			}
			if(frm.doc.indirect_cost_details.length>0){
				for(var item of frm.doc.indirect_cost_details){
					if(item.__checked==1){
						indirect_cost=indirect_cost+1
					}
				}
			}

			if(plan_startup==0 && direct_cost==0 && indirect_cost==0 ){
				frappe.throw(__(' You are <b>Not Selecting</b> any <b>Cost Details</b> '))
			}
			else if(frm.doc.amount > frm.doc.balance_amount){
				frappe.throw(__('<b>Budget is Exceeding !</b> Balance Amount is <b>Less</b> '))
			}
			else{
				var item_obj={
					"project_code":frm.doc.project_code,
					"project_name":frm.doc.project_name,
					"request_creation_type":frm.doc.request_creation_type,
					"project_type":frm.doc.project_type,
					"cost_type":frm.doc.cost_type,
					"amount":frm.doc.amount,
					"quantity":frm.doc.quantity
				}
				if(frm.doc.request_creation_type){
					item_obj["request_creation_type"]=frm.doc.request_creation_type
				}
				if(frm.doc.working_type){
					item_obj["working_type"]=frm.doc.working_type
				}
				if(frm.doc.boq_no){
					item_obj["boq_no"]=frm.doc.boq_no
				}
				if(frm.doc.plan_startup_details.length>0){
					for(var item of frm.doc.plan_startup_details){
						if(item.__checked==1){
							var item_child=cur_frm.add_child('items')
							item_obj["cost_family_code"]=item.cost_family_name
							item_child.cost_family_code=item.cost_family_name
							set_items_table(frm,item_child)
						}
					}
				}
				if(frm.doc.direct_cost_details.length>0){
					for(var item of frm.doc.direct_cost_details){
						if(item.__checked==1){
							var item_child=cur_frm.add_child('items')
							item_child.cost_family_code=item.cost_family_code
							item_obj["cost_family_code"]=item.cost_family_code
							item_child.cost_package_code=item.cost_package_code
							// item_obj["cost_package_code"]=item.cost_package_code
							item_child.cost_group_code=item.cost_group_code
							item_obj["cost_group_code"]=item.cost_group_code
							set_items_table(frm,item_child)
						}
					}
				}
				if(frm.doc.indirect_cost_details.length>0){
					for(var item of frm.doc.indirect_cost_details){
						if(item.__checked==1){
							var item_child=cur_frm.add_child('items')
							item_child.cost_family_code=item.cost_family_code
							item_obj["cost_family_code"]=item.cost_family_code
							item_child.cost_package_code=item.cost_package
							// item_obj["cost_package_code"]=item.cost_package
							item_child.cost_group_code=item.cost_group
							item_obj["cost_group_code"]=item.cost_group
							set_items_table(frm,item_child)
						}
					}
				}
				if(item_obj){
					console.log("item_obj",item_obj);
					frappe.call({
						method: 'ect_infra_customizations.ect_infra_customizations.doctype.request_creation.request_creation.budget_calculations',
						args: {
							"item": item_obj,
							"function":"Add"
						},
						freeze:true,
						freeze_message:"Updating Budgets",
						async:true,
						callback: function (r) {
							frm.refresh_field("items")
							frm.set_df_property('child_table_section_section','hidden',1)
							clear_child_tables(frm)
							var fieldnames=["request_type","project_type","cost_type","boq_no","working_type",'request_item',"hsnsac_code","uom","last_purchase_rate","rate","quantity","amount","budget_amount","utilized_amount","balance_amount"]
							clear_field_names(frm,fieldnames)
							// frm.previous_idx = 0
							frm.save()
							// setTimeout(() => {
							// 	frm.reload_doc()
							// }, 200);
							
						}
					})

				}
			}
		}
    },
	before_save:function(frm){
		frm.previous_idx = 0
	},
});
frappe.ui.form.on('Request Creation Item', {
	items_add(frm, cdt, cdn) {
		var d=locals[cdt][cdn]
		d.schedule_date=frappe.utils.today()
		frm.refresh_field("items")
	},
	before_items_remove(frm,cdt,cdn){
		var d=locals[cdt][cdn]
		var deleted_row = frappe.get_doc(cdt, cdn);
		if(deleted_row.is_material_request_created==0){
			console.log("deleted_row",deleted_row)
			frappe.call({
				method: 'ect_infra_customizations.ect_infra_customizations.doctype.request_creation.request_creation.budget_calculations',
				args: {
					"item": deleted_row,
					"function":"Remove"
				},
				freeze:true,
				freeze_message:"Updating Budgets",
				async:true,
				callback: function (r) {
				}
			})
			frm.refresh_field("items")
			frm.save()
		}
	},
});

function check_line_item_select(frm){
	var count = 0
	if(frm.doc.items.length>0){
		for(var item of frm.doc.items){
			if(item.__checked==1){
				count=count+1
			}
		}
	}
	return count
}

function rc_budget_calculations(frm,child_table,budget){
	if(child_table.length>0){
		var budget_amounts=0
		var utilized_amounts=0
		var balance_amounts=0
		for(var item of child_table){
			if(item.__checked==1){
				if(!frm.previous_idx){
					frm.previous_idx = item.idx
				}else{
					if(item.idx!=frm.previous_idx){
						if(budget=="PLAN STARTUP"){
							cur_frm.fields_dict.plan_startup_details.grid.data[frm.previous_idx-1].__checked = 0
						}
						if(budget=="DIRECT"){
							cur_frm.fields_dict.direct_cost_details.grid.data[frm.previous_idx-1].__checked = 0
							frm.refresh_field("direct_cost_details")
						}
						if(budget=="INDIRECT"){
							cur_frm.fields_dict.indirect_cost_details.grid.data[frm.previous_idx-1].__checked = 0
							frm.refresh_field("indirect_cost_details")
						}
						frm.previous_idx = item.idx

					}
				}
			}
		}
		for(var item of child_table){
			if(item.__checked==1){
				if(budget=="PLAN STARTUP"){
					budget_amounts+=item.sanctioned_amount
				}
				if(budget=="DIRECT"){
					budget_amounts+=item.ace_amount
				}
				if(budget=="INDIRECT"){
					if(item.revise_amount){
						budget_amounts+=item.revise_amount
					}
					else{
						budget_amounts+=item.budget
					}
				}
				utilized_amounts+=item.utilized_amount
				balance_amounts+=item.balance_amount
			}
		}
		frm.set_value("budget_amount",budget_amounts)
		frm.refresh_field("budget_amount")
		frm.set_value("utilized_amount",utilized_amounts)
		frm.refresh_field("utilized_amount")
		frm.set_value("balance_amount",balance_amounts)
		frm.refresh_field("balance_amount")
	}
}

function result(frm,r){
	for(var item of frm.doc.items){
		if(r.message.deleted_rows.includes(item.name)){
			item.is_material_request_created=1
		}
	}
	frm.refresh_field("items")

	var count = 0
	for(var name of r.message.deleted_rows){
		var items_table = cur_frm.fields_dict.items.grid.grid_rows;
		count = count + 1
		for(var row of items_table){
			if (name == row.doc.name) {
				var index=(row.doc.idx) - count
				cur_frm.get_field('items').grid.grid_rows[index].remove()
				frm.refresh_field("items")
				break
			}
		}
	}
	frm.refresh_field("items")
	frappe.show_alert({ message: `${r.message.value}`, indicator: "green" }, 5)
}

function set_items_table(frm,item_child){
	item_child.item_code=frm.doc.request_item
	item_child.item_name=frm.doc.item_name
	item_child.hsnsac_code=frm.doc.hsnsac_code
	item_child.uom=frm.doc.uom
	item_child.quantity=frm.doc.quantity
	item_child.rate=frm.doc.rate
	var amount= frm.doc.quantity *frm.doc.rate
	item_child.amount=amount
	item_child.project_code=frm.doc.project_code
	item_child.project_type=frm.doc.project_type
	item_child.project_name=frm.doc.project_name
	item_child.cost_type=frm.doc.cost_type
	if(item_child){
		frappe.call({
			method: 'ect_infra_customizations.ect_infra_customizations.doctype.request_creation.request_creation.get_description',
			args: {
				"item_child": item_child,
			},
			async:false,
			callback: function (r) {
				if(r.message.function == "Success"){
					item_child.cost_family_code_description=r.message.value.cost_family_code_description
					item_child.cost_group_code_description=r.message.value.cost_group_code_description
					item_child.cost_package_code_description=r.message.value.cost_package_code_description
				}
			}
		})
	}
	if(frm.doc.request_type){
		item_child.request_type=frm.doc.request_type
	}
	if(frm.doc.boq_no){
		item_child.boq_no=frm.doc.boq_no
	}
	if(frm.doc.working_type){
		item_child.working_type=frm.doc.working_type
	}
}

var clear_field_names=function clear_field_names(frm,fieldnames){
	for(let field of fieldnames){
		frm.set_value(`${field}`,"")
		frm.refresh_field(`${field}`)
	}
}

var clear_child_tables=function clear_child_tables(frm){
	frm.set_value("plan_startup_details",[])
	frm.refresh_field("plan_startup_details")
	frm.set_value("direct_cost_details",[])
	frm.refresh_field("direct_cost_details")
	frm.set_value("indirect_cost_details",[])
	frm.refresh_field("indirect_cost_details")
}

var reset_field = function reset_field(frm, fieldname) {
	frm.set_value(`${fieldname}`, "")
	setTimeout(function(){
		$(`[data-fieldname=${fieldname}] input`).focus()
	}, 250)
}