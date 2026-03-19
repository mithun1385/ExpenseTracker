
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], function (Controller, MessageBox) {
    "use strict";

    return Controller.extend("expensetracker.controller.View1", {
        onInit() {
        },
        onCollapseExpandPress() {
            const oSideNavigation = this.byId("sideNavigation"),
                bExpanded = oSideNavigation.getExpanded();

            oSideNavigation.setExpanded(!bExpanded);
        },
        Submit: function () {

            var oView = this.getView();
            var oModel = oView.getModel();

            var oAmountInput = this.byId("amount");
            var oCategoryInput = this.byId("Category");
            var oDatePicker = this.byId("_IDGenDatePicker");

            var amount = oAmountInput.getValue();
            var category = oCategoryInput.getValue();
            var oDate = oDatePicker.getDateValue();


            if (!amount || isNaN(amount)) {
                sap.m.MessageBox.error("Please enter a valid amount");
                return;
            }

            if (!category) {
                sap.m.MessageBox.error("Please enter category");
                return;
            }

            if (!oDate) {
                sap.m.MessageBox.error("Please select a valid date");
                return;
            }


            var formattedDate = oDate.toISOString().split("T")[0];


            var oBinding = oModel.bindList("/expense");

            var oContext = oBinding.create({
                amount: parseFloat(amount),
                category: category.trim(),
                date: formattedDate
            });


            oContext.created().then(() => {

                sap.m.MessageBox.success("Expense added successfully");

                setTimeout(function () {
                    oAmountInput.setValue("");
                    oCategoryInput.setValue("");
                    oDatePicker.setDateValue(null);

                }, 0);


            }).catch((err) => {
                var errorMsg = "Failed to insert";

                if (err && err.message) {
                    errorMsg = err.message;
                }

                sap.m.MessageBox.error(errorMsg);
                console.error("Create Error:", err);

            });
        },
        onExpenseTracker() {
            this.hiddeAllpanels();
            var oPanel = this.byId("panel2");
            oPanel.setVisible(true);

        },
        onExpensetrackerinformation() {

            this.hiddeAllpanels();
            var oPanel = this.byId("panel3");
            oPanel.setVisible(true);
        },
        onTotalExpense() {
            this.hiddeAllpanels();
            var oPanel = this.byId("panel4");
            oPanel.setVisible(true);

        },
        onCategoryWiseTotal() {
            this.hiddeAllpanels();
            var oPanel = this.byId("panel5");
            oPanel.setVisible(true);
        },


        hiddeAllpanels() {
            this.byId('panel2').setVisible(false);
            this.byId('panel3').setVisible(false);
            this.byId('panel4').setVisible(false);
            this.byId('panel5').setVisible(false);
        }

    });
});