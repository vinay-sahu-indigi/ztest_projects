sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("project1.controller.View1", {
        onInit() {
        },
        
        onNavigateToView2: function () {
        this.getOwnerComponent()
        .getRouter()
        .navTo("View2");
    },
});

    

});