// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt

frappe.ui.form.on('Cost Package', {
    
    refresh: function (frm) {
      
            frm.add_custom_button(__('Concatenated Fields'), function () {
                var field1Value = frm.doc.cost_type_code || '';
                var field2Value = frm.doc.working_type_code || '';
                var field3Value = frm.doc.working_category_code || '';
                var field4Value = frm.doc.work_name_alphabetic || '';
                var field5value = frm.doc.works_name_main || '';
                var field9Value = frm.doc.unit_short_form;
        
                var concatenatValue = field1Value + field2Value + field3Value + field4Value + ':' + field5value + ';' + field9Value;
                console.log(concatenatValue);
                frm.set_value('cost_package_code_generate', concatenatValue);
                var cost_package = field1Value + field2Value + field3Value + field4Value;
                console.log(cost_package)
                frm.set_value('cost_package_code', cost_package)
            })

        

        if (frm.doc.workflow_state == "Waiting For Approval") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_package.cost_package.set_state',
                args: {
                     "output":frm.doc.cost_package_code_generate
              
                },
                callback: function (res) {
                    if (res.message) {
                        console.log("succeed");
                    }
                }
            });
   
        }
        if (frm.doc.workflow_state == "Authorized") {
            frm.remove_custom_button('Concatenated Fields');
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_package.cost_package.set_approved',
                args: {
                
                    "output":frm.doc.cost_package_code_generate
              
                },
                callback: function (res) {
                    if (res.message) {
                        console.log("succeed123");
                    }
                }
            });
            //   frm.add_custom_button(__('Cost Group'), function () {
            //     frappe.new_doc("Cost Group", {
            //         "cost_family_request_no": frm.doc.cost_family_request_no,
                 
                  
            //     });
            // }, __('Create'));
        }
        
        if (frm.doc.workflow_state == "Rejected") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_package.cost_package.set_rejected',
                args: {
                     "output":frm.doc.cost_package_code_generate
              
                },
                callback: function (res) {
                    if (res.message) {
                        console.log("succeed12345");
                    }
                }
            });
        }
        if (frm.doc.workflow_state == "Resent") {
            console.log("workflow_state");
            frappe.call({
                method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_package.cost_package.set_Resent',
                args: {
                    "output":frm.doc.cost_package_code_generate
              
                },
                callback: function (res) {
                    if (res.message) {
                        console.log("succeed12345");
                    }
                }
            });
        }
        console.log("123");
    },
      after_save: function (frm) {
        frappe.call({
		method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_package.cost_package.cost_register',
			args: {
			
                "createdon": frm.doc.owner,
                 "output":frm.doc.cost_package_code_generate
            },
             callback: function (response) {
            if (response.message) {
                console.log("success");
                 }
             }
		})
	}
});
   
        // var input = frm.doc.unit_code || '';
        // lastTwoDigits = input.slice(-2);
        // console.log(lastTwoDigits);
        // frm.add_custom_button(__('Concatenate Fields'), function () {
          
            
        //     var field1Value = frm.doc.cost_type_code || '';
        //     var field2Value = frm.doc.working_type_code || '';
        //     var field3Value = frm.doc.working_category_code || '';
        //     var field4Value = frm.doc.work_name_alphabetic || '';
        //     var field5Value = frm.doc.value1 || '';
        //     var field6Value = frm.doc.work || '';
        //     var field7Value = frm.doc.category_ii_alphabetic || '';
        //     var field8Value = frm.doc.category_iii_alphabetic || '';
        //     var field9Value = lastTwoDigits;
        //     var concatenatedValue = field1Value + field2Value + field3Value + field4Value + field5Value + '-' + field7Value + field6Value + '-' + field8Value + field6Value + field9Value;
        //     console.log(concatenatedValue);
            
        //     frm.set_value('cost_package_no_generate', concatenatedValue);

        //     var category1 = frm.doc.works_name_main || '';
        //     var category2 = frm.doc.work_sub_category_i || '';
        //     var category3 = frm.doc.work_sub_category_ii || '';
        //     var category4 = frm.doc.work_sub_category_iii || '';
             
        //     var values1 = category1 + '-' + category2 + '-' + category3 + '-' + category4;
        //     console.log(values1);
        //     frm.set_value('cost_package_name', values1);

        //     var Finaloutput = concatenatedValue + '-' + values1;
        //     console.log(Finaloutput);
        //     frm.set_value('final_output', Finaloutput);
        // });
    

     
    


    
  



 


    // frm.add_custom_button(__('Concatenate Fields'), function () {
    //         var input = frm.doc.unit_code;
    //         var lastTwoDigits = input.slice(-2);
    //         console.log(lastTwoDigits);
            
    //         var field1Value = frm.doc.cost_type_code;
    //         var field2Value = frm.doc.working_type_code;
    //         var field3Value = frm.doc.working_category_code;
    //         var field4Value = frm.doc.work_name_alphabetic;
    //         var field5Value = frm.doc.value1;
    //         var field6Value = frm.doc.work;
    //         var field7Value = frm.doc.category_ii_alphabetic;
    //         var field8Value = frm.doc.category_iii_alphabetic;
    //         var field9Value = lastTwoDigits;
    //         var concatenatedValue = field1Value + field2Value + field3Value + field4Value + field5Value + '-' + field7Value + field6Value + '-' + field8Value + field6Value + field9Value;
    //         console.log(concatenatedValue);
            
    //         frm.set_value('cost_package_no_generate', concatenatedValue);

    //         var category1 = frm.doc.works_name_main;
    //         var category2 = frm.doc.work_sub_category_i;
    //         var category3 = frm.doc.work_sub_category_ii;
    //         var category4 = frm.doc.work_sub_category_iii;
             
    //         var values1 = category1 + '-' + category2 + '-' + category3 + '-' + category4
    //         console.log(values1);
    //         frm.set_value('cost_package_name', values1);

    //         var Finaloutput = concatenatedValue + '-' + values1;
    //         console.log(Finaloutput);
    //         frm.set_value('final_output', Finaloutput);
    //     });

    














      // frm.add_custom_button(__('Generate Serial Number'), function () {
        //     frappe.call({
        //         method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_package.cost_package.generate_serial_number',
        //         callback: function (res) {
        //             if (res.message) {
        //                 console.log(res.message);
        //                 var serial_number = res.message.value1;
        //                 console.log(serial_number);
        //                 if (serial_number) {
        //                     var set_number = parseInt(serial_number) + 1 || "101";
        //                     console.log(set_number);
        //                     frm.set_value('value1', set_number);
        //                 }
        //             }
        //         }
        //     });
        //     frappe.call({
        //         method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_package.cost_package.generate_serial_number',
        //         callback: function (res) {
        //             if (res.message) {
        //                 console.log(res.message);
        //                 var serial_value2 = res.message.work;
        //                 console.log(serial_value2);
        //                 if (serial_value2) {
        //                     var result = parseInt(serial_value2) + 1 || "001";
        //                     var formattedResult = result.toString(16).toUpperCase().padStart(3, '0');
        //                     frm.set_value('work', formattedResult);
        //                 }
        //             }
        //         }
        //     });
    
        //     frappe.call({
        //         method: 'ect_infra_customizations.ect_infra_customizations.doctype.cost_package.cost_package.generate_serial_number',
        //         callback: function (res) {
        //             if (res.message) {
        //                 console.log(res.message);
        //                 var Alphabetic = res.message.work_name_alphabetic;
        //                 console.log(Alphabetic);
        //                 if (Alphabetic) {
        //                     var AlphabeticSeries = [
        //                         'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
        //                         'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
        //                         'AA', 'AB', 'AC', 'AD', 'AE', 'AF', 'AG', 'AH', 'AI', 'AJ', 'AK', 'AL',
        //                         'AM', 'AN', 'AO', 'AP', 'AQ', 'AR', 'AS', 'AT', 'AU', 'AV', 'AW', 'AX',
        //                         'AY', 'AZ', 'BA', 'BB', 'BC', 'BD', 'BE', 'BF', 'BG', 'BH', 'BI', 'BJ', 'BK',
        //                         'BL', 'BM', 'BN', 'BO', 'BP', 'BQ', 'BR', 'BS', 'BT', 'BU', 'BV', 'BW', 'BX',
        //                         'BY', 'BZ', 'CA', 'CB', 'CC', 'CD', 'CE', 'CF', 'CG', 'CH', 'CI', 'CJ', 'CK',
        //                         'CL', 'CM', 'CN', 'CO', 'CP', 'CQ', 'CR', 'CS', 'CT', 'CU', 'CV', 'CW', 'CX',
        //                         'CY', 'CZ', 'DA', 'DB', 'DC', 'DD', 'DE', 'DF', 'DG', 'DH', 'DI', 'DJ', 'DK',
        //                         'DL', 'DM', 'DN', 'DO', 'DP', 'DQ', 'DR', 'DS', 'DT', 'DU', 'DV', 'DW', 'DX',
        //                         'DY', 'DZ', 'EA', 'EB', 'EC', 'ED', 'EE', 'EF', 'EG', 'EH', 'EI', 'EJ', 'EK',
        //                         'EL', 'EM', 'EN', 'EO', 'EP', 'EQ', 'ER', 'ES', 'ET', 'EU', 'EV', 'EW', 'EX',
        //                         'EY', 'EZ', 'FA', 'FB', 'FC', 'FD', 'FE', 'FF', 'FG', 'FH', 'FI', 'FJ', 'FK',
        //                         'FL', 'FM', 'FN', 'FO', 'FP', 'FQ', 'FR', 'FS', 'FT', 'FU', 'FV', 'FW', 'FX',
        //                         'FY', 'FZ', 'GA', 'GB', 'GC', 'GD', 'GE', 'GF', 'GG', 'GH', 'GI', 'GJ', 'GK',
        //                         'GL', 'GM', 'GN', 'GO', 'GP', 'GQ', 'GR', 'GS', 'GT', 'GU', 'GV', 'GW', 'GX',
        //                         'GY', 'GZ', 'HA', 'HB', 'HC', 'HD', 'HE', 'HF', 'HG', 'HH', 'HI', 'HJ', 'HK',
        //                         'HL', 'HM', 'HN', 'HO', 'HP', 'HQ', 'HR', 'HS', 'HT', 'HU', 'HV', 'HW', 'HX',
        //                         'HY', 'HZ', 'IA', 'IB', 'IC', 'ID', 'IE', 'IF', 'IG', 'IH', 'II', 'IJ', 'IK',
        //                         'IL', 'IM', 'IN', 'IO', 'IP', 'IQ', 'IR', 'IS', 'IT', 'IU', 'IV', 'IW', 'IX',
        //                         'IY', 'IZ', 'JA', 'JB', 'JC', 'JD', 'JE', 'JF', 'JG', 'JH', 'JI', 'JJ', 'JK',
        //                         'JL', 'JM', 'JN', 'JO', 'JP', 'JQ', 'JR', 'JS', 'JT', 'JU', 'JV', 'JW', 'JX',
        //                         'JY', 'JZ', 'KA', 'KB', 'KC', 'KD', 'KE', 'KF', 'KG', 'KH', 'KI', 'KJ', 'KK',
        //                         'KL', 'KM', 'KN', 'KO', 'KP', 'KQ', 'KR', 'KS', 'KT', 'KU', 'KV', 'KW', 'KX',
        //                         'KY', 'KZ', 'LA', 'LB', 'LC', 'LD', 'LE', 'LF', 'LG', 'LH', 'LI', 'LJ', 'LK',
        //                         'LL', 'LM', 'LN', 'LO', 'LP', 'LQ', 'LR', 'LS', 'LT', 'LU', 'LV', 'LW', 'LX',
        //                         'LY', 'LZ', 'MA', 'MB', 'MC', 'MD', 'ME', 'MF', 'MG', 'MH', 'MI', 'MJ', 'MK',
        //                         'ML', 'MM', 'MN', 'MO', 'MP', 'MQ', 'MR', 'MS', 'MT', 'MU', 'MV', 'MW', 'MX',
        //                         'MY', 'MZ', 'NA', 'NB', 'NC', 'ND', 'NE', 'NF', 'NG', 'NH', 'NI', 'NJ', 'NK',
        //                         'NL', 'NM', 'NN', 'NO', 'NP', 'NQ', 'NR', 'NS', 'NT', 'NU', 'NV', 'NW', 'NX',
        //                         'NY', 'NZ', 'OA', 'OB', 'OC', 'OD', 'OE', 'OF', 'OG', 'OH', 'OI', 'OJ', 'OK',
        //                         'OL', 'OM', 'ON', 'OO', 'OP', 'OQ', 'OR', 'OS', 'OT', 'OU', 'OV', 'OW', 'OX',
        //                         'OY', 'OZ', 'PA', 'PB', 'PC', 'PD', 'PE', 'PF', 'PG', 'PH', 'PI', 'PJ', 'PK',
        //                         'PL', 'PM', 'PN', 'PO', 'PP', 'PQ', 'PR', 'PS', 'PT', 'PU', 'PV', 'PW', 'PX',
        //                         'PY', 'PZ', 'QA', 'QB', 'QC', 'QD', 'QE', 'QF', 'QG', 'QH', 'QI', 'QJ', 'QK',
        //                         'QL', 'QM', 'QN', 'QO', 'QP', 'QQ', 'QR', 'QS', 'QT', 'QU', 'QV', 'QW', 'QX',
        //                         'QY', 'QZ', 'RA', 'RB', 'RC', 'RD', 'RE', 'RF', 'RG', 'RH', 'RI', 'RJ', 'RK',
        //                         'RL', 'RM', 'RN', 'RO', 'RP', 'RQ', 'RR', 'RS', 'RT', 'RU', 'RV', 'RW', 'RX',
        //                         'RY', 'RZ', 'SA', 'SB', 'SC', 'SD', 'SE', 'SF', 'SG', 'SH', 'SI', 'SJ', 'SK',
        //                         'SL', 'SM', 'SN', 'SO', 'SP', 'SQ', 'SR', 'SS', 'ST', 'SU', 'SV', 'SW', 'SX',
        //                         'SY', 'SZ', 'TA', 'TB', 'TC', 'TD', 'TE', 'TF', 'TG', 'TH', 'TI', 'TJ', 'TK',
        //                         'TL', 'TM', 'TN', 'TO', 'TP', 'TQ', 'TR', 'TS', 'TT', 'TU', 'TV', 'TW', 'TX',
        //                         'TY', 'TZ', 'UA', 'UB', 'UC', 'UD', 'UE', 'UF', 'UG', 'UH', 'UI', 'UJ', 'UK',
        //                         'UL', 'UM', 'UN', 'UO', 'UP', 'UQ', 'UR', 'US', 'UT', 'UU', 'UV', 'UW', 'UX',
        //                         'UY', 'UZ', 'VA', 'VB', 'VC', 'VD', 'VE', 'VF', 'VG', 'VH', 'VI', 'VJ', 'VK',
        //                         'VL', 'VM', 'VN', 'VO', 'VP', 'VQ', 'VR', 'VS', 'VT', 'VU', 'VV', 'VW', 'VX',
        //                         'VY', 'VZ', 'WA', 'WB', 'WC', 'WD', 'WE', 'WF', 'WG', 'WH', 'WI', 'WJ', 'WK',
        //                         'WL', 'WM', 'WN', 'WO', 'WP', 'WQ', 'WR', 'WS', 'WT', 'WU', 'WV', 'WW', 'WX',
        //                         'WY', 'WZ', 'XA', 'XB', 'XC', 'XD', 'XE', 'XF', 'XG', 'XH', 'XI', 'XJ', 'XK',
        //                         'XL', 'XM', 'XN', 'XO', 'XP', 'XQ', 'XR', 'XS', 'XT', 'XU', 'XV', 'XW', 'XX',
        //                         'XY', 'XZ', 'YA', 'YB', 'YC', 'YD', 'YE', 'YF', 'YG', 'YH', 'YI', 'YJ', 'YK',
        //                         'YL', 'YM', 'YN', 'YO', 'YP', 'YQ', 'YR', 'YS', 'YT', 'YU', 'YV', 'YW', 'YX',
        //                         'YY', 'YZ', 'ZA', 'ZB', 'ZC', 'ZD', 'ZE', 'ZF', 'ZG', 'ZH', 'ZI', 'ZJ', 'ZK',
        //                         'ZL', 'ZM', 'ZN', 'ZO', 'ZP', 'ZQ', 'ZR', 'ZS', 'ZT', 'ZU', 'ZV', 'ZW', 'ZX',
        //                         'ZY', 'ZZ'
        //                     ];

        //                     var nextValue = getNextValue(Alphabetic);

        //                     function getNextValue(previousValue) {
        //                         var lastChar = previousValue.slice(-1);
        //                         var nextCharCode = lastChar.charCodeAt(0) + 1;
        //                         var nextChar = String.fromCharCode(nextCharCode);

        //                         return previousValue.slice(0, -1) + nextChar;
        //                     }

        //                     frm.set_value('work_name_alphabetic', nextValue);
        //                 }
        //             }
        //         }
        //     });

        // })