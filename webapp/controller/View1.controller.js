sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], (Controller, MessageBox) => {
    "use strict";

    return Controller.extend("space.zfioriapp3.controller.View1", {
        onInit() {
             

                  },

            onNext: function () {

        
            var oView = this.getView();
            var name = oView.byId("name_tag1").getValue();
            var email = oView.byId("email_tag1").getValue();

            

            // Simple validation
            if (!name || !email) {
                MessageBox.error("Please fill all fields");
                return;
                                 }
            oView.byId("name_tag2").setValue(name);
            oView.byId("email_tag2").setValue(email);
            oView.byId("simpleform1").setVisible(false);
            oView.byId("simpleform2").setVisible(true);

            // oModel.setProperty("/name2", name);
            // oModel.setProperty("/email2", email);
                                    },
                    onBack: function () {

            // Show first form again
            this.byId("simpleform1").setVisible(true);
            this.byId("simpleform2").setVisible(false);
                                        },  
            onSubmit: function () {
            var oView = this.getView();
            MessageBox.success("Thank you for submitting!", {
                onClose: function () {
                    //location.reload(); // reset app
            oView.byId("simpleform1").setVisible(true);
            oView.byId("simpleform2").setVisible(false);  
            oView.byId("name_tag1").setValue("");
            oView.byId("email_tag1").setValue(""); 
            
            oView.byId("name_tag2").setValue("");
            oView.byId("email_tag2").setValue("");
           // oView.byId("gender_tag2").setValue("");
           // oView.byId("depart_tag2").setValue("");
           // oView.byId("active_tag2").setValue("");
            oView.byId("active_tag2").setSelected(false);
            oView.byId("adress_tag2").setValue("");
            oView.byId("date_tag2").setValue("");
                                     }
                                                           }
                              );
        }                                                          
    });
});