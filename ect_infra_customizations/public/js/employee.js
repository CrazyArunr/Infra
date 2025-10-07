frappe.ui.form.on("Employee", {
    refresh: function (frm) {
        if (frm.doc.__islocal == 1) {
            frm.set_df_property("employee_number", "hidden", true);
            frm.set_value("employee_number", frm.doc.name);
            frm.refresh_field("employee_number");
        } else {
            frm.set_df_property("employee_number", "hidden", false);
        }
    
    
    },

    before_save: function (frm) {
        // frm.call({
        //     method: "ect_infra_customizations.ect_infra_customizations.api.get_employee_detail",
        //     args: {
        //         type : frm.doc.custom_type,
        //     },
        //     callback: function (res) {
        //         console.log(res.message);
        //         if (res.message) {
        //             frm.set_value("employee_number", res.message)
        //             frm.refresh_field("employee_number")
        //         }
        // }
        // })
        calculateTotalWorkExperience(frm);
        setExternalWorkHistoryTotal(frm);
    }
});

function calculateTotalWorkExperience(frm) {
    var totalMonths = 0;
    if (frm.doc.external_work_history && frm.doc.external_work_history.length > 0) {
        frm.doc.external_work_history.forEach(function (row) {
            if (row.custom_total_month) {
                totalMonths += parseInt(row.custom_total_month) || 0;
            }
        });
    } else if (frm.doc.internal_work_history) {
        frm.doc.internal_work_history.forEach(function (row) {
            if (row.custom_total_months) {
                totalMonths += parseInt(row.custom_total_months) || 0;
            }
        });
    }

    console.log(`Total Months: ${totalMonths}`);

    let totalYears = Math.floor(totalMonths / 12);
    let remainingMonths = totalMonths % 12;

    console.log(`Total Years: ${totalYears}`);
    console.log(`Remaining Months: ${remainingMonths}`);
    console.log(`${totalYears} year(s) ${remainingMonths} month(s)`);

    frm.set_value("custom_total_work_experience", `${totalYears} year(s) ${remainingMonths} month(s)`);
}

function setExternalWorkHistoryTotal(frm) {
    var totalMonths = 0; 
    if (frm.doc.external_work_history) {
        frm.doc.external_work_history.forEach(function (row) {
            if (row.custom_total_month) {
                totalMonths += parseInt(row.custom_total_month) || 0;
            }
        });

        console.log(`Total Months: ${totalMonths}`);

        let totalYears = Math.floor(totalMonths / 12);
        let remainingMonths = totalMonths % 12;

        console.log(`Total Years: ${totalYears}`);
        console.log(`Remaining Months: ${remainingMonths}`);
        console.log(`${totalYears} year(s) ${remainingMonths} month(s)`);

        frm.set_value("custom_total", `${totalYears} year(s) ${remainingMonths} month(s)`);
    }
}








    
    
//   date_of_birth: function (frm) {
//     if (frm.doc.date_of_birth) {
//         var DOB = new Date(frm.doc.date_of_birth);  
//         console.log(DOB)
//         var currentDate = new Date(); 
//         console.log(currentDate)
//         var age = currentDate.getFullYear() - DOB.getFullYear(); 
//         console.log(age)
      
//         var monthDifference = currentDate.getMonth() - DOB.getMonth();
//         console.log(monthDifference)
//         var dayDifference = currentDate.getDate() - DOB.getDate();
//         console.log(dayDifference)

//         if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {S
//             age--;
//         }

//         console.log("Age in years: ", age);
      
//         frm.set_value('custom_age', age);  
//     }
// }



frappe.ui.form.on("Employee External Work History", {
    custom_to_date: function(frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var from_date = child.custom_from_date;
        var to_date = child.custom_to_date;

        if (from_date && to_date) {
            from_date = new Date(from_date);
            to_date = new Date(to_date);
            
            let result = calculateYearsAndMonths(from_date, to_date);
            console.log(`${result.years} year(s) ${result.months} month(s)`); 
            
            let totalMonths = result.years * 12 + result.months;
            frappe.model.set_value(cdt, cdn, "custom_total_month", totalMonths);
            let experience = `${result.years} year(s) ${result.months} month(s)`;
            frappe.model.set_value(cdt, cdn, "total_experience", experience);
            
           
        }
    }
});

frappe.ui.form.on("Employee Internal Work History", {
     to_date: function(frm, cdt, cdn) {
        var child = locals[cdt][cdn];
        var from_date = child.from_date;
        var to_date = child.to_date;

        if (from_date && to_date) {
            from_date = new Date(from_date);
            to_date = new Date(to_date);
            
            let result = calculateYearsAndMonths(from_date, to_date);
            console.log(`${result.years} year(s) ${result.months} month(s)`); 
            
            let totalMonths = result.years * 12 + result.months;
            frappe.model.set_value(cdt, cdn, "custom_total_months", totalMonths);
            let experience = `${result.years} year(s) ${result.months} month(s)`;
            frappe.model.set_value(cdt, cdn, "custom_experience", experience);
            
           
        }
    }

})


function calculateYearsAndMonths(fromDate, toDate) {
    if (fromDate > toDate) {
        let temp = fromDate;
        fromDate = toDate;
        toDate = temp;
    }

    let fromYear = fromDate.getFullYear();
    let fromMonth = fromDate.getMonth();
    let toYear = toDate.getFullYear();
    let toMonth = toDate.getMonth();

    let yearDiff = toYear - fromYear;
    let monthDiff = toMonth - fromMonth;

    if (monthDiff < 0) {
        yearDiff--;
        monthDiff += 12;
    }

    return {
        years: yearDiff,
        months: monthDiff
    };
}

